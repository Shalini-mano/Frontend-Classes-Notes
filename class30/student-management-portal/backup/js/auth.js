window.SMP = window.SMP || {};

SMP.auth = (function() {
  var KEY = 'smp_session';
  var STORE_KEY = 'smp_students';
  var ADMIN = { email: 'admin@guvihcl.com', password: 'Admin@123', role: 'admin', name: 'Admin User', avatar: 'AD' };

  function getSession() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch(e) { return null; }
  }
  function setSession(u) { localStorage.setItem(KEY, JSON.stringify(u)); }
  function _getStudents() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch(e) { return []; }
  }

  function login(email, password, role) {
    email = (email || '').trim().toLowerCase();
    if (role === 'admin') {
      if (email === ADMIN.email && password === ADMIN.password) {
        var s = { role:'admin', email:ADMIN.email, name:ADMIN.name, avatar:'AD' };
        setSession(s); return { ok:true, user:s };
      }
      return { ok:false, error:'Invalid credentials. Try admin@guvihcl.com / Admin@123' };
    }
    var students = _getStudents();
    var student = students.find(function(s) {
      return (s.email && s.email.toLowerCase() === email) || s.id.toLowerCase() === email;
    });
    if (student && (password === 'Student@123' || password === student.id)) {
      var user = { role:'student', email:email, name:student.fName+' '+student.lName,
        avatar:(student.fName[0]+student.lName[0]).toUpperCase(), studentId:student.id };
      setSession(user); return { ok:true, user:user };
    }
    return { ok:false, error:'Invalid credentials. Use Student ID (e.g. STU1001) and password Student@123' };
  }

  function register(data) {
    if (!data.firstName||!data.lastName||!data.email||!data.password)
      return { ok:false, error:'All fields are required' };
    if (data.password.length < 6) return { ok:false, error:'Password must be at least 6 characters' };
    var students = _getStudents();
    if (students.find(function(s){ return s.email&&s.email.toLowerCase()===data.email.toLowerCase(); }))
      return { ok:false, error:'This email is already registered' };
    var maxId = students.reduce(function(m,s){ var n=parseInt((s.id||'0').replace(/\D/g,''),10); return n>m?n:m; }, 1000);
    var SUBS = ['Computer Science','Mathematics','Physics','Chemistry','Biology','English'];
    var m2 = Math.floor(50+Math.random()*50);
    var grade = m2>=85?'A':m2>=70?'B':m2>=55?'C':'D';
    var ns = { id:'STU'+(maxId+1), fName:data.firstName, lName:data.lastName, email:data.email,
      class:data.class||'Class 10', subject:SUBS[Math.floor(Math.random()*SUBS.length)],
      marks:m2, grade:grade, status:'Active', joined:new Date().toISOString().split('T')[0],
      phone:'+91 9000000000', roll:String(2024001+maxId), address:'New Delhi' };
    students.push(ns);
    localStorage.setItem(STORE_KEY, JSON.stringify(students));
    var user = { role:'student', email:data.email, name:data.firstName+' '+data.lastName,
      avatar:(data.firstName[0]+data.lastName[0]).toUpperCase(), studentId:ns.id };
    setSession(user); return { ok:true, user:user };
  }

  function logout() { localStorage.removeItem(KEY); window.location.href='login.html'; }

  function requireAuth() {
    var s = getSession();
    if (!s) { window.location.href='login.html'; return null; }
    return s;
  }

  return { login:login, register:register, logout:logout, requireAuth:requireAuth, getSession:getSession };
})();
