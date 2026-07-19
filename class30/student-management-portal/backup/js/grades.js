window.SMP = window.SMP || {};

SMP.grades = (function() {

  function renderGrades() {
    var session = SMP.auth.getSession();
    if (session && session.role === 'student') {
      return _renderStudentGrades(session.studentId);
    }
    _renderAdminGrades();
  }

  /* ── Admin: full leaderboard ── */
  function _renderAdminGrades() {
    var utils    = SMP.utils;
    var students = SMP.store.getAll();
    var body     = document.getElementById('gradesBody');
    if (!body) return;

    var hTitle = document.querySelector('#page-grades .section-title');
    var hSub   = document.querySelector('#page-grades .section-sub');
    if (hTitle) hTitle.textContent = 'Grade Report';
    if (hSub)   hSub.textContent   = 'Academic performance sorted by marks';

    if (!students.length) {
      body.innerHTML = '<tr><td colspan="7"><div class="empty-state"><div class="icon">📝</div><p>No grade data available</p></div></td></tr>';
      return;
    }

    var sorted = students.slice().sort(function(a, b) { return b.marks - a.marks; });

    body.innerHTML = sorted.map(function(s, i) {
      var pct    = s.marks || 0;
      var barCls = pct >= 85 ? '' : pct >= 70 ? '' : pct >= 55 ? 'orange' : 'red';
      var rank   = i + 1;
      var rankBadge = rank <= 3
        ? '<span style="font-size:16px;">' + ['🥇','🥈','🥉'][rank - 1] + '</span>'
        : '<span style="color:var(--muted);font-size:12px;font-weight:700;">#' + rank + '</span>';
      return '<tr>' +
        '<td><div style="display:flex;align-items:center;gap:10px;">' +
          rankBadge +
          '<span class="avatar-sm">' + utils.initials(s.fName, s.lName) + '</span>' +
          s.fName + ' ' + s.lName +
        '</div></td>' +
        '<td>' + s.class + '</td>' +
        '<td>' + s.subject + '</td>' +
        '<td><b>' + s.marks + '</b><span style="color:var(--muted);font-size:12px;">/100</span></td>' +
        '<td style="min-width:120px;">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<div class="progress-bar" style="flex:1"><div class="progress-fill ' + barCls + '" style="width:' + pct + '%"></div></div>' +
            '<span style="font-size:11px;color:var(--muted);min-width:30px;">' + pct + '%</span>' +
          '</div>' +
        '</td>' +
        '<td><span class="badge badge-' + s.grade + '">' + s.grade + '</span></td>' +
        '<td><span class="badge badge-' + s.status.toLowerCase() + '">' + s.status + '</span></td>' +
        '</tr>';
    }).join('');
  }

  /* ── Student: personal grade + class leaderboard ── */
  function _renderStudentGrades(studentId) {
    var utils    = SMP.utils;
    var students = SMP.store.getAll();
    var body     = document.getElementById('gradesBody');
    if (!body) return;

    var student = students.find(function(s) { return s.id === studentId; });
    if (!student) {
      body.innerHTML = '<tr><td colspan="7"><div class="empty-state"><div class="icon">📝</div><p>Student not found</p></div></td></tr>';
      return;
    }

    var hTitle = document.querySelector('#page-grades .section-title');
    var hSub   = document.querySelector('#page-grades .section-sub');
    if (hTitle) hTitle.textContent = 'My Grade Report';
    if (hSub)   hSub.textContent   = 'Your academic performance and class standing';

    var sorted      = students.slice().sort(function(a, b) { return b.marks - a.marks; });
    var overallRank = sorted.findIndex(function(s) { return s.id === studentId; }) + 1;

    var classStudents = students.filter(function(s) { return s.class === student.class; });
    var classSorted   = classStudents.slice().sort(function(a, b) { return b.marks - a.marks; });
    var classRank     = classSorted.findIndex(function(s) { return s.id === studentId; }) + 1;

    var pct        = student.marks || 0;
    var scoreColor = pct >= 85 ? 'var(--green)' : pct >= 70 ? 'var(--primary)' : pct >= 55 ? 'var(--warning)' : 'var(--danger)';

    /* Stats summary spanning all columns */
    var summaryRow =
      '<tr><td colspan="7" style="padding:0;border-bottom:2px solid var(--border);">' +
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);">' +
          _miniStat('🎯', 'My Score',     pct + '/100',                              scoreColor) +
          _miniStat('🏆', 'Grade',         student.grade,                             'var(--primary)') +
          _miniStat('📊', 'Class Rank',    '#' + classRank + ' of ' + classStudents.length, 'var(--green)') +
          _miniStat('🌐', 'Overall Rank',  '#' + overallRank + ' of ' + students.length,    '#3B82F6') +
        '</div>' +
      '</td></tr>';

    /* Section heading row for class leaderboard */
    var leaderHead =
      '<tr><td colspan="7" style="padding:10px 16px 6px;background:var(--bg);font-size:11px;font-weight:700;' +
      'color:var(--muted);text-transform:uppercase;letter-spacing:.07em;border-bottom:1px solid var(--border);">' +
        '🏅 ' + student.class + ' Leaderboard' +
      '</td></tr>';

    /* Class leaderboard (top 5) */
    var contextRows = classSorted.slice(0, 5).map(function(s) {
      var r     = classSorted.findIndex(function(x) { return x.id === s.id; }) + 1;
      var isMe  = s.id === studentId;
      var sp    = s.marks || 0;
      var bCls  = sp >= 85 ? '' : sp >= 70 ? '' : sp >= 55 ? 'orange' : 'red';
      var medal = r <= 3
        ? '<span style="font-size:16px;">' + ['🥇','🥈','🥉'][r - 1] + '</span>'
        : '<span style="color:var(--muted);font-size:12px;font-weight:700;">#' + r + '</span>';
      return '<tr' + (isMe ? ' style="background:var(--primary-light);"' : '') + '>' +
        '<td><div style="display:flex;align-items:center;gap:10px;">' +
          medal +
          '<span class="avatar-sm">' + utils.initials(s.fName, s.lName) + '</span>' +
          '<span>' + s.fName + ' ' + s.lName + (isMe ? ' <span class="tp-you">YOU</span>' : '') + '</span>' +
        '</div></td>' +
        '<td>' + s.class + '</td>' +
        '<td>' + s.subject + '</td>' +
        '<td><b>' + sp + '</b><span style="color:var(--muted);font-size:12px;">/100</span></td>' +
        '<td style="min-width:120px;">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<div class="progress-bar" style="flex:1"><div class="progress-fill ' + bCls + '" style="width:' + sp + '%"></div></div>' +
            '<span style="font-size:11px;color:var(--muted);min-width:30px;">' + sp + '%</span>' +
          '</div>' +
        '</td>' +
        '<td><span class="badge badge-' + s.grade + '">' + s.grade + '</span></td>' +
        '<td><span class="badge badge-' + s.status.toLowerCase() + '">' + s.status + '</span></td>' +
      '</tr>';
    }).join('');

    /* If student is outside top 5, append separator + their row */
    var inTop5 = classSorted.slice(0, 5).some(function(s) { return s.id === studentId; });
    var myExtra = '';
    if (!inTop5) {
      var pct2  = student.marks || 0;
      var bCls2 = pct2 >= 85 ? '' : pct2 >= 70 ? '' : pct2 >= 55 ? 'orange' : 'red';
      myExtra =
        '<tr><td colspan="7" style="text-align:center;padding:6px;color:var(--muted);font-size:13px;">···</td></tr>' +
        '<tr style="background:var(--primary-light);">' +
          '<td><div style="display:flex;align-items:center;gap:10px;">' +
            '<span style="color:var(--muted);font-size:12px;font-weight:700;">#' + classRank + '</span>' +
            '<span class="avatar-sm">' + utils.initials(student.fName, student.lName) + '</span>' +
            student.fName + ' ' + student.lName + ' <span class="tp-you">YOU</span>' +
          '</div></td>' +
          '<td>' + student.class + '</td>' +
          '<td>' + student.subject + '</td>' +
          '<td><b>' + pct2 + '</b><span style="color:var(--muted);font-size:12px;">/100</span></td>' +
          '<td style="min-width:120px;">' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<div class="progress-bar" style="flex:1"><div class="progress-fill ' + bCls2 + '" style="width:' + pct2 + '%"></div></div>' +
              '<span style="font-size:11px;color:var(--muted);min-width:30px;">' + pct2 + '%</span>' +
            '</div>' +
          '</td>' +
          '<td><span class="badge badge-' + student.grade + '">' + student.grade + '</span></td>' +
          '<td><span class="badge badge-' + student.status.toLowerCase() + '">' + student.status + '</span></td>' +
        '</tr>';
    }

    body.innerHTML = summaryRow + leaderHead + contextRows + myExtra;
  }

  function _miniStat(icon, label, value, color) {
    return '<div style="padding:16px 20px;border-right:1px solid var(--border);background:var(--card);">' +
      '<div style="font-size:18px;margin-bottom:5px;">' + icon + '</div>' +
      '<div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">' + label + '</div>' +
      '<div style="font-size:17px;font-weight:800;color:' + color + ';margin-top:2px;">' + value + '</div>' +
    '</div>';
  }

  return { renderGrades: renderGrades };
})();
