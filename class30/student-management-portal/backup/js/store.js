window.SMP = window.SMP || {};

SMP.store = (function() {
  var STORAGE_KEY = 'smp_students';
  var students = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }

  function generateId() {
    var nums = students
      .map(function(s) { return parseInt(s.id.replace('STU', ''), 10); })
      .filter(function(n) { return !isNaN(n); });
    var max = nums.length ? Math.max.apply(null, nums) : 1000;
    return 'STU' + String(max + 1).padStart(4, '0');
  }

  function initData() {
    if (students.length) return;
    var utils = SMP.utils;
    var firstNames = ['Aarav','Siya','Rohan','Priya','Karan','Neha','Arjun','Ananya','Vikram','Divya','Rahul','Meera','Aditya','Shreya','Rishi','Tanvi'];
    var lastNames  = ['Sharma','Patel','Singh','Kumar','Verma','Gupta','Mehta','Joshi','Nair','Iyer'];
    for (var i = 0; i < 24; i++) {
      var fn = firstNames[i % firstNames.length];
      var ln = lastNames[i % lastNames.length];
      var m  = 40 + Math.floor(utils.seedRandom(i * 7) * 60);
      var dob = '200' + ((i % 6) + 2) + '-' + String((i % 9) + 1).padStart(2, '0') + '-' + String((i % 28) + 1).padStart(2, '0');
      var daysAgo = (24 - i) * 7 * 24 * 3600 * 1000;
      students.push({
        id:      'STU' + String(1001 + i).padStart(4, '0'),
        fName:   fn,
        lName:   ln,
        email:   fn.toLowerCase() + '.' + ln.toLowerCase() + i + '@school.edu',
        phone:   '+91 ' + String(Math.floor(9000000000 + utils.seedRandom(i) * 999999999)),
        class:   utils.CLASSES[i % 4],
        subject: utils.SUBJECTS[i % 6],
        marks:   m,
        grade:   utils.grade(m),
        status:  utils.STATUSES[i % 3],
        dob:     dob,
        roll:    String(2024001 + i),
        address: ((i + 1) * 10) + ' Main Street, Block ' + String.fromCharCode(65 + i % 5) + ', Delhi',
        joined:  new Date(Date.now() - daysAgo).toISOString().slice(0, 10)
      });
    }
    persist();
  }

  function getAll() {
    return students.slice();
  }

  function getById(id) {
    return students.find(function(s) { return s.id === id; }) || null;
  }

  function add(data) {
    var student = Object.assign({}, data, {
      id:     generateId(),
      joined: new Date().toISOString().slice(0, 10)
    });
    students.push(student);
    persist();
    return student;
  }

  function update(id, data) {
    var idx = students.findIndex(function(s) { return s.id === id; });
    if (idx === -1) return null;
    students[idx] = Object.assign({}, students[idx], data);
    persist();
    return students[idx];
  }

  function remove(id) {
    var idx = students.findIndex(function(s) { return s.id === id; });
    if (idx === -1) return false;
    students.splice(idx, 1);
    persist();
    return true;
  }

  return { initData: initData, getAll: getAll, getById: getById, add: add, update: update, remove: remove };
})();
