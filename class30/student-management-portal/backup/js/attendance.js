window.SMP = window.SMP || {};

SMP.attendance = (function() {

  function renderAttendance() {
    var session = SMP.auth.getSession();
    if (session && session.role === 'student') {
      return _renderStudentAttendance(session.studentId);
    }
    _renderAdminAttendance();
  }

  /* ── Admin: all students ── */
  function _renderAdminAttendance() {
    var utils    = SMP.utils;
    var students = SMP.store.getAll();
    var body     = document.getElementById('attendanceBody');
    if (!body) return;

    /* Reset thead for admin view */
    var thead = document.querySelector('#page-attendance table thead tr');
    if (thead) thead.innerHTML =
      '<th>Student</th><th>Class</th><th>Present</th><th>Absent</th><th>Total Days</th><th>Attendance</th>';

    if (!students.length) {
      body.innerHTML = '<tr><td colspan="6"><div class="empty-state"><div class="icon">✅</div><p>No attendance data</p></div></td></tr>';
      return;
    }

    body.innerHTML = students.map(function(s) {
      var seed    = s.id.charCodeAt(3) + s.id.charCodeAt(4) * 13;
      var total   = 80 + Math.floor(utils.seedRandom(seed) * 20);
      var present = Math.floor(total * (0.70 + utils.seedRandom(seed + 3) * 0.28));
      var absent  = total - present;
      var pct     = Math.round((present / total) * 100);

      var barCls, statusLabel, statusColor;
      if (pct >= 85)      { barCls = '';       statusLabel = 'Excellent'; statusColor = 'var(--green)'; }
      else if (pct >= 70) { barCls = 'orange'; statusLabel = 'Good';      statusColor = 'var(--warning)'; }
      else                { barCls = 'red';    statusLabel = 'Low';       statusColor = 'var(--danger)'; }

      return '<tr>' +
        '<td><span class="avatar-sm">' + utils.initials(s.fName, s.lName) + '</span>' + s.fName + ' ' + s.lName + '</td>' +
        '<td>' + s.class + '</td>' +
        '<td style="color:var(--green);font-weight:700;">' + present + '</td>' +
        '<td style="color:var(--danger);font-weight:700;">' + absent + '</td>' +
        '<td>' + total + '</td>' +
        '<td style="min-width:180px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<div class="progress-bar" style="flex:1"><div class="progress-fill ' + barCls + '" style="width:' + pct + '%"></div></div>' +
            '<span style="font-weight:800;color:' + statusColor + ';min-width:38px;font-size:13px;">' + pct + '%</span>' +
            '<span style="font-size:10.5px;color:var(--muted);background:var(--bg);padding:2px 7px;border-radius:20px;border:1px solid var(--border);">' + statusLabel + '</span>' +
          '</div>' +
        '</td>' +
        '</tr>';
    }).join('');
  }

  /* ── Student: personal attendance + monthly breakdown ── */
  function _renderStudentAttendance(studentId) {
    var utils    = SMP.utils;
    var students = SMP.store.getAll();
    var body     = document.getElementById('attendanceBody');
    if (!body) return;

    var student = students.find(function(s) { return s.id === studentId; });
    if (!student) {
      body.innerHTML = '<tr><td colspan="6"><div class="empty-state"><div class="icon">✅</div><p>Student not found</p></div></td></tr>';
      return;
    }

    /* Update thead for monthly breakdown */
    var thead = document.querySelector('#page-attendance table thead tr');
    if (thead) thead.innerHTML =
      '<th>Student</th><th>Month</th><th>Present</th><th>Absent</th><th>Total Days</th><th>Attendance</th>';

    /* Update section header */
    var hTitle = document.querySelector('#page-attendance .section-title');
    var hSub   = document.querySelector('#page-attendance .section-sub');
    if (hTitle) hTitle.textContent = 'My Attendance';
    if (hSub)   hSub.textContent   = 'Your monthly attendance record';

    var seed    = student.id.charCodeAt(3) + student.id.charCodeAt(4) * 13;
    var total   = 80 + Math.floor(utils.seedRandom(seed) * 20);
    var present = Math.floor(total * (0.70 + utils.seedRandom(seed + 3) * 0.28));
    var absent  = total - present;
    var pct     = Math.round((present / total) * 100);
    var statusColor = pct >= 85 ? 'var(--green)' : pct >= 70 ? 'var(--warning)' : 'var(--danger)';

    /* Overall summary row spanning all columns */
    var summaryRow =
      '<tr><td colspan="6" style="padding:0;border-bottom:2px solid var(--border);">' +
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);">' +
          _attStat('✅', 'Present Days',  present,        'var(--green)') +
          _attStat('❌', 'Absent Days',   absent,         'var(--danger)') +
          _attStat('📅', 'Total Days',    total,          'var(--primary)') +
          _attStat('📊', 'Attendance %',  pct + '%',      statusColor) +
        '</div>' +
      '</td></tr>';

    /* Monthly section header */
    var monthHead =
      '<tr><td colspan="6" style="padding:10px 16px 6px;background:var(--bg);font-size:11px;font-weight:700;' +
      'color:var(--muted);text-transform:uppercase;letter-spacing:.07em;border-bottom:1px solid var(--border);">' +
        '📆 Month-by-Month Breakdown' +
      '</td></tr>';

    /* 6-month breakdown */
    var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var now    = new Date();
    var monthRows = '';
    for (var i = 5; i >= 0; i--) {
      var y = now.getFullYear(), m = now.getMonth() - i;
      if (m < 0) { m += 12; y--; }
      var d      = new Date(y, m, 1);
      var mSeed  = seed + m + y * 12;
      var mTotal = 20 + Math.floor(utils.seedRandom(mSeed) * 6);
      var mPres  = Math.floor(mTotal * (0.65 + utils.seedRandom(mSeed + 1) * 0.32));
      var mAbs   = mTotal - mPres;
      var mPct   = Math.round(mPres / mTotal * 100);
      var mBarCls     = mPct >= 85 ? '' : mPct >= 70 ? 'orange' : 'red';
      var mStatusColor = mPct >= 85 ? 'var(--green)' : mPct >= 70 ? 'var(--warning)' : 'var(--danger)';
      var mLabel  = mPct >= 85 ? 'Excellent' : mPct >= 70 ? 'Good' : 'Low';

      monthRows +=
        '<tr>' +
        '<td><span class="avatar-sm">' + utils.initials(student.fName, student.lName) + '</span>' + student.fName + ' ' + student.lName + '</td>' +
        '<td><b>' + months[d.getMonth()] + ' ' + d.getFullYear() + '</b></td>' +
        '<td style="color:var(--green);font-weight:700;">' + mPres + '</td>' +
        '<td style="color:var(--danger);font-weight:700;">' + mAbs + '</td>' +
        '<td>' + mTotal + '</td>' +
        '<td style="min-width:180px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<div class="progress-bar" style="flex:1"><div class="progress-fill ' + mBarCls + '" style="width:' + mPct + '%"></div></div>' +
            '<span style="font-weight:800;color:' + mStatusColor + ';min-width:38px;font-size:13px;">' + mPct + '%</span>' +
            '<span style="font-size:10.5px;color:var(--muted);background:var(--bg);padding:2px 7px;border-radius:20px;border:1px solid var(--border);">' + mLabel + '</span>' +
          '</div>' +
        '</td>' +
        '</tr>';
    }

    body.innerHTML = summaryRow + monthHead + monthRows;
  }

  function _attStat(icon, label, value, color) {
    return '<div style="padding:16px 20px;border-right:1px solid var(--border);background:var(--card);">' +
      '<div style="font-size:18px;margin-bottom:5px;">' + icon + '</div>' +
      '<div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">' + label + '</div>' +
      '<div style="font-size:20px;font-weight:800;color:' + color + ';margin-top:2px;">' + value + '</div>' +
    '</div>';
  }

  return { renderAttendance: renderAttendance };
})();
