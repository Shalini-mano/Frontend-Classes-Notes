window.SMP = window.SMP || {};

SMP.app = (function() {
  var activePage = 'dashboard';

  var PAGE_META = {
    'dashboard':        { title: 'Dashboard',         sub: 'Overview of your institution' },
    'student-dashboard':{ title: 'My Dashboard',      sub: 'Your personal learning overview' },
    'students':         { title: 'All Students',      sub: 'Manage enrolled students' },
    'cards':            { title: 'ID Cards',          sub: 'Student identity cards' },
    'grades':           { title: 'Grade Report',      sub: 'Academic performance data' },
    'attendance':       { title: 'Attendance',        sub: 'Daily attendance tracker' },
    'placements':       { title: 'Companies',         sub: 'Where our students work' },
    'settings':         { title: 'Settings',          sub: 'Configure portal preferences' }
  };

  var pageRenderers = {
    'dashboard':         function() { SMP.dashboard.renderDashboard(); },
    'student-dashboard': function() {
      var s = SMP.auth.getSession();
      if (s) SMP.dashboard.renderStudentDashboard(s.studentId);
    },
    'students':   function() { SMP.students.renderTable(); },
    'cards':      function() { SMP.cards.renderCards(); },
    'grades':     function() { SMP.grades.renderGrades(); },
    'attendance': function() { SMP.attendance.renderAttendance(); },
    'placements': function() { SMP.placements.renderPlacements(); },
    'settings':   function() {}
  };

  /* ─── Navigation ─── */
  function navigate(page, el) {
    document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
    var target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item').forEach(function(n) { n.classList.remove('active'); });
    if (el) el.classList.add('active');

    var meta = PAGE_META[page] || { title: page, sub: '' };
    var titleEl = document.getElementById('headerTitle');
    var subEl   = document.getElementById('headerSub');
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl)   subEl.textContent   = meta.sub;

    activePage = page;
    closeSidebar();
    if (pageRenderers[page]) pageRenderers[page]();
  }

  /* ─── Sidebar ─── */
  function toggleSidebar() {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.toggle('open');
    if (overlay) overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
  }

  function closeSidebar() {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.style.display = 'none';
  }

  /* ─── Global search ─── */
  function handleGlobalSearch(val) {
    var active = document.querySelector('.page.active');
    if (!active) return;
    if (active.id === 'page-students') {
      var ts = document.getElementById('tableSearch');
      if (ts) ts.value = val;
      SMP.students.renderTable();
    } else if (active.id === 'page-cards') {
      var cs = document.getElementById('cardSearch');
      if (cs) cs.value = val;
      SMP.cards.renderCards();
    } else {
      navigate('students', document.querySelectorAll('.nav-item')[1]);
      setTimeout(function() {
        var ts2 = document.getElementById('tableSearch');
        if (ts2) ts2.value = val;
        SMP.students.renderTable();
      }, 60);
    }
  }

  /* ─── Settings ─── */
  function saveSettings() {
    var n = +(document.getElementById('settingsPerPage') || {}).value || 8;
    SMP.students.setPerPage(n);
    SMP.utils.toast('Settings saved successfully!');
  }

  /* ─── React to CRUD changes ─── */
  document.addEventListener('smp:updated', function() {
    if (activePage === 'dashboard')         SMP.dashboard.renderDashboard();
    if (activePage === 'student-dashboard') {
      var s = SMP.auth.getSession();
      if (s) SMP.dashboard.renderStudentDashboard(s.studentId);
    }
    if (activePage === 'students')   SMP.students.renderTable();
    if (activePage === 'cards')      SMP.cards.renderCards();
    if (activePage === 'grades')     SMP.grades.renderGrades();
    if (activePage === 'attendance') SMP.attendance.renderAttendance();
  });

  /* ─── Profile dropdown ─── */
  function toggleProfile(e) {
    if (e) e.stopPropagation();
    var pd = document.getElementById('profileDropdown');
    var nd = document.getElementById('notifDropdown');
    if (nd) nd.classList.remove('open');
    if (pd) pd.classList.toggle('open');
  }

  /* ─── Notification dropdown ─── */
  function toggleNotif(e) {
    if (e) e.stopPropagation();
    var nd = document.getElementById('notifDropdown');
    var pd = document.getElementById('profileDropdown');
    if (pd) pd.classList.remove('open');
    if (nd) nd.classList.toggle('open');
    if (nd && nd.classList.contains('open')) {
      var dot = document.getElementById('notifDot');
      if (dot) dot.style.display = 'none';
      var count = document.getElementById('notifCount');
      if (count) count.style.display = 'none';
    }
  }

  function markAllRead(e) {
    if (e) e.stopPropagation();
    document.querySelectorAll('.nd-item.unread').forEach(function(el) {
      el.classList.remove('unread');
    });
    var dot = document.getElementById('notifDot');
    var count = document.getElementById('notifCount');
    if (dot) dot.style.display = 'none';
    if (count) count.style.display = 'none';
    SMP.utils.toast('All notifications marked as read', 'success');
  }

  document.addEventListener('click', function() {
    var pd = document.getElementById('profileDropdown');
    var nd = document.getElementById('notifDropdown');
    if (pd) pd.classList.remove('open');
    if (nd) nd.classList.remove('open');
  });

  /* ─── Update UI from session ─── */
  function _updateUserUI(session) {
    var av = session.avatar || (session.name ? session.name.charAt(0).toUpperCase() : 'U');

    var hAvatar = document.getElementById('hAvatar');
    var hName   = document.getElementById('hName');
    var hRole   = document.getElementById('hRole');
    if (hAvatar) hAvatar.textContent = av;
    if (hName)   hName.textContent   = session.name ? session.name.split(' ')[0] : session.email;
    if (hRole)   hRole.textContent   = session.role === 'admin' ? 'Administrator' : 'Student';

    var pdAvatar = document.getElementById('pdAvatar');
    var pdName   = document.getElementById('pdName');
    var pdEmail  = document.getElementById('pdEmail');
    if (pdAvatar) pdAvatar.textContent = av;
    if (pdName)   pdName.textContent   = session.name || session.email;
    if (pdEmail)  pdEmail.textContent  = session.email;

    var sAvatar = document.getElementById('sAvatar');
    var sName   = document.getElementById('sName');
    var sRole   = document.getElementById('sRole');
    if (sAvatar) sAvatar.textContent = av;
    if (sName)   sName.textContent   = session.name || session.email;
    if (sRole)   sRole.textContent   = session.role === 'admin'
      ? 'Super Administrator'
      : ('Student · ' + (session.studentId || ''));
  }

  function _setupAdminMode() {
    document.body.classList.add('role-admin');
    SMP.dashboard.renderDashboard();
  }

  function _setupStudentMode(session) {
    document.body.classList.add('role-student');
    /* hide admin-only elements */
    document.querySelectorAll('.admin-only').forEach(function(el) { el.style.display = 'none'; });
    /* show student-only elements */
    document.querySelectorAll('.student-only').forEach(function(el) { el.style.display = ''; });
    /* navigate to student dashboard */
    var firstStudentNav = document.querySelector('.nav-section.student-only .nav-item');
    navigate('student-dashboard', firstStudentNav);
  }

  /* ─── Expose to inline HTML handlers ─── */
  window.navigate           = navigate;
  window.toggleSidebar      = toggleSidebar;
  window.closeSidebar       = closeSidebar;
  window.handleGlobalSearch = handleGlobalSearch;
  window.saveSettings       = saveSettings;
  window.confirmReset       = function() {
    SMP.utils.toast('Sample data restored successfully!', 'success');
  };

  /* ─── Init ─── */
  function init() {
    var session = SMP.auth.requireAuth();
    if (!session) return;
    _updateUserUI(session);
    SMP.store.initData();
    if (session.role === 'student') {
      _setupStudentMode(session);
    } else {
      _setupAdminMode();
    }
  }

  return {
    init: init,
    navigate: navigate,
    toggleProfile: toggleProfile,
    toggleNotif: toggleNotif,
    markAllRead: markAllRead
  };
})();

document.addEventListener('DOMContentLoaded', function() {
  SMP.app.init();
});
