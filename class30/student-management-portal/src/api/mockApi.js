import axios from 'axios'

const BASE = 'https://jsonplaceholder.typicode.com'

const CLASSES   = ['Class 9', 'Class 10', 'Class 11', 'Class 12']
const SUBJECTS  = ['Mathematics', 'Science', 'English', 'History', 'Computer Science', 'Physics']
const STATUSES  = ['Active', 'Inactive', 'Pending']
const FIRST_NAMES = ['Aarav','Siya','Rohan','Priya','Karan','Neha','Arjun','Ananya','Vikram','Divya','Rahul','Meera','Aditya','Shreya','Rishi','Tanvi','Ishaan','Kavya','Arnav','Pooja']
const LAST_NAMES  = ['Sharma','Patel','Singh','Kumar','Verma','Gupta','Mehta','Joshi','Nair','Iyer','Reddy','Shah','Mishra','Pandey','Rao']

function seededRandom(seed) {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

function gradeFrom(marks) {
  if (marks >= 85) return 'A'
  if (marks >= 70) return 'B'
  if (marks >= 55) return 'C'
  return 'D'
}

function buildStudent(raw, index) {
  const marks   = 40 + Math.floor(seededRandom(index * 7) * 60)
  const daysAgo = (40 - index) * 7 * 24 * 3600 * 1000
  const fn = FIRST_NAMES[index % FIRST_NAMES.length]
  const ln = LAST_NAMES[index % LAST_NAMES.length]
  return {
    id:      `STU${String(1001 + index).padStart(4, '0')}`,
    fName:   fn,
    lName:   ln,
    email:   `${fn.toLowerCase()}.${ln.toLowerCase()}${index}@school.edu`,
    phone:   raw.phone ? raw.phone.split(' x')[0] : `+91 ${Math.floor(9000000000 + seededRandom(index) * 999999999)}`,
    class:   CLASSES[index % 4],
    subject: SUBJECTS[index % 6],
    marks,
    grade:   gradeFrom(marks),
    status:  STATUSES[index % 3],
    dob:     `200${(index % 6) + 2}-${String((index % 9) + 1).padStart(2,'0')}-${String((index % 28) + 1).padStart(2,'0')}`,
    roll:    String(2024001 + index),
    address: raw.address ? `${raw.address.street}, ${raw.address.city}` : `${(index + 1) * 10} Main Street, Delhi`,
    joined:  new Date(Date.now() - daysAgo).toISOString().slice(0, 10),
    avatar:  (fn[0] + ln[0]).toUpperCase(),
    present: 18 + Math.floor(seededRandom(index * 3) * 7),
    totalDays: 26,
  }
}

// In-memory store — seeded once from API, then all mutations are local
let _store = null
let _nextId = 1042

async function getStore() {
  if (_store) return _store
  try {
    const res = await axios.get(`${BASE}/users?_limit=20`)
    const extra = Array.from({ length: 20 }, (_, i) => ({ id: i + 21 }))
    const raw = [...res.data, ...extra].slice(0, 40)
    _store = raw.map((u, i) => buildStudent(u, i))
  } catch {
    _store = Array.from({ length: 30 }, (_, i) => buildStudent({ id: i + 1 }, i))
  }
  _nextId = _store.length + 1001 + 1
  return _store
}

function delay(ms = 300) {
  return new Promise(r => setTimeout(r, ms))
}

// ── Public API ───────────────────────────────────────────────────

export async function fetchStudents() {
  await delay()
  return [...(await getStore())]
}

export async function fetchStudentById(id) {
  await delay(150)
  const store = await getStore()
  return store.find(s => s.id === id) || null
}

export async function createStudent(data) {
  await delay()
  const store = await getStore()
  const fn = data.fName || 'New'
  const ln = data.lName || 'Student'
  const marks = Number(data.marks) || 70
  const student = {
    ...data,
    id:      `STU${String(_nextId++).padStart(4, '0')}`,
    marks,
    grade:   gradeFrom(marks),
    joined:  new Date().toISOString().slice(0, 10),
    avatar:  (fn[0] + ln[0]).toUpperCase(),
    present: 20,
    totalDays: 26,
  }
  store.push(student)
  return { ...student }
}

export async function updateStudent(id, data) {
  await delay()
  const store = await getStore()
  const idx = store.findIndex(s => s.id === id)
  if (idx === -1) throw new Error('Student not found')
  const marks = Number(data.marks) || store[idx].marks
  store[idx] = { ...store[idx], ...data, marks, grade: gradeFrom(marks), avatar: ((data.fName || store[idx].fName)[0] + (data.lName || store[idx].lName)[0]).toUpperCase() }
  return { ...store[idx] }
}

export async function deleteStudent(id) {
  await delay()
  const store = await getStore()
  const idx = store.findIndex(s => s.id === id)
  if (idx === -1) throw new Error('Student not found')
  store.splice(idx, 1)
  return true
}

export { gradeFrom, CLASSES, SUBJECTS, STATUSES }
