window.SMP = window.SMP || {};

SMP.dashboard = (function() {
  var instances = {};

  /* ── GUVI HCL palette ── */
  var P = {
    purple:   '#6729FF', purpleEnd: '#8A5CFF',
    purpleA:  'rgba(103,41,255,.75)', purpleAl: 'rgba(103,41,255,.12)',
    green:    '#0AD652', greenAl:   'rgba(10,214,82,.12)',
    blue:     '#3B82F6', blueAl:    'rgba(59,130,246,.12)',
    orange:   '#F59E0B', orangeAl:  'rgba(245,158,11,.12)',
    red:      '#EF4444', redAl:     'rgba(239,68,68,.12)',
    violet:   '#A78BFA', violet2:   '#7C3AED',
    teal:     '#14B8A6'
  };

  var STATUS_COLORS  = [P.green, P.red, P.orange];
  var GRADE_COLORS   = [P.purple, P.blue, P.orange, P.red];
  var CLASS_COLORS   = [P.purple, P.green, P.blue, P.violet];

  /* ── Centre-text plugin ── */
  var centrePlugin = {
    id: 'centreText',
    afterDraw: function(chart) {
      var cfg = chart.config.options.plugins.centreText;
      if (!cfg) return;
      var ctx = chart.ctx;
      var cx  = (chart.chartArea.left + chart.chartArea.right)  / 2;
      var cy  = (chart.chartArea.top  + chart.chartArea.bottom) / 2;
      ctx.save();
      ctx.font = 'bold 26px Inter, Segoe UI, sans-serif';
      ctx.fillStyle = '#0A0F14';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cfg.value, cx, cy - 9);
      ctx.font = '600 11px Inter, Segoe UI, sans-serif';
      ctx.fillStyle = '#6B7280';
      ctx.fillText(cfg.label, cx, cy + 13);
      ctx.restore();
    }
  };

  if (window.Chart) Chart.register(centrePlugin);

  function destroyAll() {
    Object.keys(instances).forEach(function(k) {
      if (instances[k]) { instances[k].destroy(); instances[k] = null; }
    });
  }

  /* ════════════════════════════
     MAIN ENTRY
  ════════════════════════════ */
  function renderDashboard() {
    if (!window.Chart) { setTimeout(renderDashboard, 200); return; }
    destroyAll();

    var students = SMP.store.getAll();
    var total    = students.length;
    var active   = students.filter(function(s) { return s.status === 'Active'; }).length;
    var avgMarks = total ? Math.round(students.reduce(function(a, s) { return a + (+s.marks || 0); }, 0) / total) : 0;
    var topPerf  = students.filter(function(s) { return s.grade === 'A'; }).length;

    renderBanner(total, active, topPerf);
    renderStats(total, active, avgMarks, topPerf);
    renderQuickActions();
    renderClassBar(students);
    renderStatusDonut(students, total);
    renderGradeDonut(students, total, avgMarks);
    renderEnrollmentLine(students);
    renderRecentTable(students);
    renderAnnouncements();
    renderTopPerformers(students);
    renderSubjectPerf(students);
    renderClassEnroll(students);
  }

  /* ── Hero banner ── */
  function renderBanner(total, active, topPerf) {
    var el = document.getElementById('guviBanner');
    if (!el) return;
    el.innerHTML =
      '<div class="hero-text">' +
        '<div class="hero-tag">✨ GUVI HCL — STUDENT PORTAL</div>' +
        '<h1 class="hero-title">Welcome back, Admin! 👋</h1>' +
        '<p class="hero-desc">Here\'s what\'s happening in your institution today</p>' +
        '<div class="hero-btns">' +
          '<button class="btn-white" onclick="SMP.modal.openAddModal()">+ Add Student</button>' +
          '<button class="btn-outline-white" onclick="window.navigate(\'students\',document.querySelectorAll(\'.nav-item\')[1])">View All →</button>' +
        '</div>' +
      '</div>' +
      '<div class="hero-stat-row">' +
        _hStat(total,   'Total Students') +
        _hStat(active,  'Active Today')   +
        _hStat(topPerf, 'Grade A')        +
      '</div>';
    el.querySelectorAll('.hs-val').forEach(function(valEl) {
      var target = +valEl.dataset.target, st = null;
      function step(ts) {
        if (!st) st = ts;
        var p = Math.min((ts - st) / 900, 1);
        valEl.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
        if (p < 1) requestAnimationFrame(step); else valEl.textContent = target;
      }
      requestAnimationFrame(step);
    });
  }

  function _hStat(val, lbl) {
    return '<div class="hero-stat">' +
      '<div class="hs-val" data-target="' + val + '">0</div>' +
      '<div class="hs-lbl">' + lbl + '</div>' +
    '</div>';
  }

  /* ── Stats ── */
  function renderStats(total, active, avgMarks, topPerf) {
    var t = total || 1;
    var cards = [
      { si:'si-purple', icon:'👨‍🎓', raw:total,    suf:'',  label:'Total Students',    chip:'+2 this week',                          chipCls:'chip-up' },
      { si:'si-green',  icon:'✅',   raw:active,   suf:'',  label:'Active Students',   chip:Math.round(active/t*100)+'% rate',       chipCls:'chip-up' },
      { si:'si-blue',   icon:'📊',   raw:avgMarks, suf:'%', label:'Average Score',     chip:avgMarks>=60?'Good standing':'Low',      chipCls:avgMarks>=60?'chip-up':'chip-down' },
      { si:'si-orange', icon:'🏆',   raw:topPerf,  suf:'',  label:'Grade-A Achievers', chip:Math.round(topPerf/t*100)+'% students',  chipCls:'chip-info' }
    ];
    document.getElementById('statsGrid').innerHTML = cards.map(function(c, i) {
      return '<div class="stat-card" style="animation-delay:' + (i * 70) + 'ms">' +
        '<div class="stat-card-top">' +
          '<div class="stat-icon-wrap ' + c.si + '">' + c.icon + '</div>' +
          '<span class="stat-trend-chip ' + c.chipCls + '">' + c.chip + '</span>' +
        '</div>' +
        '<div class="stat-value" data-target="' + c.raw + '" data-suf="' + c.suf + '">0' + c.suf + '</div>' +
        '<div class="stat-label">' + c.label + '</div>' +
      '</div>';
    }).join('');
    setTimeout(function() {
      document.querySelectorAll('#statsGrid .stat-value[data-target]').forEach(function(el) {
        var target = +el.dataset.target, suf = el.dataset.suf || '', st = null;
        function step(ts) {
          if (!st) st = ts;
          var p = Math.min((ts - st) / 950, 1), e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(e * target) + suf;
          if (p < 1) requestAnimationFrame(step); else el.textContent = target + suf;
        }
        requestAnimationFrame(step);
      });
    }, 150);
  }

  /* ── Bar: Class ── */
  function renderClassBar(students) {
    var counts = {};
    SMP.utils.CLASSES.forEach(function(c) { counts[c] = 0; });
    students.forEach(function(s) { if (counts[s.class] !== undefined) counts[s.class]++; });

    var canvas = document.getElementById('chartClassBar');
    if (!canvas) return;

    instances.classBar = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: SMP.utils.CLASSES,
        datasets: [{
          label: 'Students',
          data: SMP.utils.CLASSES.map(function(c) { return counts[c]; }),
          backgroundColor: CLASS_COLORS.map(function(c) { return c + 'CC'; }),
          borderColor: CLASS_COLORS,
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(10,15,20,.88)',
            padding: 12, cornerRadius: 10,
            callbacks: { label: function(ctx) { return '  ' + ctx.parsed.y + ' students'; } }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: '#9CA3AF', font: { size: 12 } },
            grid: { color: '#F3F4F6' }
          },
          x: {
            ticks: { color: '#6B7280', font: { size: 12, weight: '600' } },
            grid: { display: false }
          }
        },
        animation: { duration: 900, easing: 'easeOutQuart' }
      }
    });
  }

  /* ── Donut: Status ── */
  function renderStatusDonut(students, total) {
    var vals   = SMP.utils.STATUSES.map(function(s) {
      return students.filter(function(x) { return x.status === s; }).length;
    });
    var canvas = document.getElementById('chartStatusDonut');
    if (!canvas) return;

    instances.statusDonut = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: SMP.utils.STATUSES,
        datasets: [{
          data: vals,
          backgroundColor: STATUS_COLORS.map(function(c) { return c + 'CC'; }),
          borderColor:     STATUS_COLORS,
          borderWidth: 2,
          hoverOffset: 12,
          hoverBorderWidth: 3
        }]
      },
      options: {
        responsive: true, cutout: '72%',
        plugins: {
          legend: { display: false },
          centreText: { value: total, label: 'Students' },
          tooltip: {
            backgroundColor: 'rgba(10,15,20,.88)', padding: 12, cornerRadius: 10,
            callbacks: {
              label: function(ctx) {
                var pct = total ? Math.round(ctx.parsed / total * 100) : 0;
                return '  ' + ctx.label + ': ' + ctx.parsed + ' (' + pct + '%)';
              }
            }
          }
        },
        onClick: function(evt, els) {
          if (!els.length) return;
          var status = SMP.utils.STATUSES[els[0].index];
          window.navigate('students', document.querySelectorAll('.nav-item')[1]);
          setTimeout(function() {
            var sel = document.getElementById('filterStatus');
            if (sel) { sel.value = status; SMP.students.renderTable(); }
          }, 150);
          SMP.utils.toast('Showing: ' + status + ' students', 'info');
        },
        animation: { duration: 900, easing: 'easeOutQuart' }
      }
    });

    /* legend */
    var leg = document.getElementById('statusLegend');
    if (!leg) return;
    leg.innerHTML = SMP.utils.STATUSES.map(function(s, i) {
      var pct = total ? Math.round(vals[i] / total * 100) : 0;
      return '<div class="legend-row" onclick="SMP.dashboard.filterByStatus(\'' + s + '\')">' +
        '<div class="legend-left">' +
          '<div class="legend-dot" style="background:' + STATUS_COLORS[i] + '"></div>' +
          '<span class="legend-label">' + s + '</span>' +
        '</div>' +
        '<span><span class="legend-val">' + vals[i] + '</span>' +
        '<span class="legend-pct">(' + pct + '%)</span></span>' +
        '</div>';
    }).join('');
  }

  /* ── Donut: Grade ── */
  function renderGradeDonut(students, total, avgMarks) {
    var keys = ['A', 'B', 'C', 'D'];
    var vals = keys.map(function(k) {
      return students.filter(function(s) { return s.grade === k; }).length;
    });
    var canvas = document.getElementById('chartGradeDonut');
    if (!canvas) return;

    instances.gradeDonut = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Grade A (85+)', 'Grade B (70-84)', 'Grade C (55-69)', 'Grade D (<55)'],
        datasets: [{
          data: vals,
          backgroundColor: GRADE_COLORS.map(function(c) { return c + 'CC'; }),
          borderColor:     GRADE_COLORS,
          borderWidth: 2,
          hoverOffset: 12,
          hoverBorderWidth: 3
        }]
      },
      options: {
        responsive: true, cutout: '72%',
        plugins: {
          legend: { display: false },
          centreText: { value: avgMarks + '%', label: 'Avg Score' },
          tooltip: {
            backgroundColor: 'rgba(10,15,20,.88)', padding: 12, cornerRadius: 10,
            callbacks: {
              label: function(ctx) {
                var pct = total ? Math.round(ctx.parsed / total * 100) : 0;
                return '  ' + ctx.parsed + ' students (' + pct + '%)';
              }
            }
          }
        },
        onClick: function(evt, els) {
          if (!els.length) return;
          var grade = keys[els[0].index];
          window.navigate('students', document.querySelectorAll('.nav-item')[1]);
          setTimeout(function() {
            var sel = document.getElementById('filterGrade');
            if (sel) { sel.value = grade; SMP.students.renderTable(); }
          }, 150);
          SMP.utils.toast('Showing Grade-' + grade + ' students', 'info');
        },
        animation: { duration: 900, easing: 'easeOutQuart' }
      }
    });

    var leg = document.getElementById('gradeLegend');
    if (!leg) return;
    leg.innerHTML = keys.map(function(k, i) {
      var pct = total ? Math.round(vals[i] / total * 100) : 0;
      return '<div class="legend-row" onclick="SMP.dashboard.filterByGrade(\'' + k + '\')">' +
        '<div class="legend-left">' +
          '<div class="legend-dot" style="background:' + GRADE_COLORS[i] + '"></div>' +
          '<span class="legend-label">Grade ' + k + '</span>' +
        '</div>' +
        '<span><span class="legend-val">' + vals[i] + '</span>' +
        '<span class="legend-pct">(' + pct + '%)</span></span>' +
        '</div>';
    }).join('');
  }

  /* ── Line: Enrollment ── */
  function renderEnrollmentLine(students) {
    var now = new Date();
    var labels = [], newCounts = [], cumVals = [];

    /* cumulative base before window */
    var base = students.filter(function(s) {
      if (!s.joined) return false;
      var y = now.getFullYear(), m = now.getMonth() - 5;
      if (m < 0) { m += 12; y--; }
      return new Date(s.joined) < new Date(y, m, 1);
    }).length;

    for (var i = 5; i >= 0; i--) {
      var y = now.getFullYear(), m = now.getMonth() - i;
      if (m < 0) { m += 12; y--; }
      var d1 = new Date(y, m, 1), d2 = new Date(y, m + 1, 1);
      var cnt = students.filter(function(s) {
        if (!s.joined) return false;
        var j = new Date(s.joined);
        return j >= d1 && j < d2;
      }).length;
      labels.push(d1.toLocaleDateString('en', { month: 'short', year: '2-digit' }));
      newCounts.push(cnt);
      base += cnt;
      cumVals.push(base);
    }

    var canvas = document.getElementById('chartEnrollment');
    if (!canvas) return;

    instances.enrollment = new Chart(canvas, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'New Enrollments',
            data: newCounts,
            borderColor: P.purple,
            backgroundColor: P.purpleAl,
            borderWidth: 2.5,
            pointRadius: 5, pointBackgroundColor: P.purple, pointHoverRadius: 7,
            tension: 0.4, fill: true, yAxisID: 'y'
          },
          {
            label: 'Total (Cumulative)',
            data: cumVals,
            borderColor: P.green,
            backgroundColor: P.greenAl,
            borderWidth: 2, borderDash: [6, 3],
            pointRadius: 4, pointBackgroundColor: P.green, pointHoverRadius: 6,
            tension: 0.4, fill: false, yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'top',
            labels: { usePointStyle: true, font: { size: 12, weight: '600' }, color: '#6B7280', padding: 18 }
          },
          tooltip: {
            backgroundColor: 'rgba(10,15,20,.88)', padding: 13, cornerRadius: 10
          }
        },
        scales: {
          y: {
            type: 'linear', position: 'left', beginAtZero: true,
            ticks: { precision: 0, color: '#9CA3AF', font: { size: 11 } },
            grid: { color: '#F3F4F6' },
            title: { display: true, text: 'New', color: '#6B7280', font: { size: 11 } }
          },
          y1: {
            type: 'linear', position: 'right', beginAtZero: true,
            ticks: { precision: 0, color: '#9CA3AF', font: { size: 11 } },
            grid: { drawOnChartArea: false },
            title: { display: true, text: 'Total', color: '#6B7280', font: { size: 11 } }
          },
          x: {
            ticks: { color: '#6B7280', font: { size: 12 } },
            grid: { display: false }
          }
        },
        animation: { duration: 1000, easing: 'easeOutQuart' }
      }
    });
  }

  /* ── Recent table ── */
  function renderRecentTable(students) {
    var utils  = SMP.utils;
    var recent = students.slice().sort(function(a, b) {
      return (b.joined || '').localeCompare(a.joined || '');
    }).slice(0, 6);

    document.getElementById('recentBody').innerHTML = recent.length
      ? recent.map(function(s) {
          var pct = s.marks || 0;
          var barCls = pct >= 85 ? '' : pct >= 70 ? '' : pct >= 55 ? 'orange' : 'red';
          return '<tr>' +
            '<td><span class="avatar-sm">' + utils.initials(s.fName, s.lName) + '</span>' + s.fName + ' ' + s.lName + '</td>' +
            '<td>' + s.class + '</td>' +
            '<td>' +
              '<div class="progress-bar" style="width:90px">' +
                '<div class="progress-fill ' + barCls + '" style="width:' + pct + '%"></div>' +
              '</div>' +
            '</td>' +
            '<td>' + pct + '/100</td>' +
            '<td><span class="badge badge-' + s.grade + '">' + s.grade + '</span></td>' +
            '<td><span class="badge badge-' + s.status.toLowerCase() + '">' + s.status + '</span></td>' +
            '<td>' + (s.joined || '—') + '</td>' +
            '</tr>';
        }).join('')
      : '<tr><td colspan="7"><div class="empty-state"><div class="icon">📭</div><p>No students yet</p></div></td></tr>';
  }

  /* ── Quick Actions ── */
  function renderQuickActions() {
    var el = document.getElementById('quickGrid');
    if (!el) return;
    var actions = [
      { icon:'➕', label:'Add Student',   desc:'Enroll a new student',     cls:'qa-purple', fn:"SMP.modal.openAddModal()" },
      { icon:'⬇️', label:'Export CSV',    desc:'Download spreadsheet',     cls:'qa-green',  fn:"SMP.export.toCSV()" },
      { icon:'📄', label:'Export PDF',    desc:'Generate PDF report',      cls:'qa-blue',   fn:"SMP.export.toPDF()" },
      { icon:'🪪', label:'ID Cards',      desc:'View student ID cards',    cls:'qa-teal',   fn:"window.navigate('cards',document.querySelectorAll('.nav-item')[2])" },
      { icon:'📝', label:'Grade Report',  desc:'Academic performance',     cls:'qa-orange', fn:"window.navigate('grades',document.querySelectorAll('.nav-item')[3])" },
      { icon:'🏢', label:'Placements',    desc:'Where our students work',  cls:'qa-violet', fn:"window.navigate('placements',document.querySelectorAll('.nav-item')[5])" },
    ];
    el.innerHTML = actions.map(function(a) {
      return '<div class="quick-card ' + a.cls + '" onclick="' + a.fn + '">' +
        '<div class="qa-icon">' + a.icon + '</div>' +
        '<div class="qa-label">' + a.label + '</div>' +
        '<div class="qa-desc">' + a.desc + '</div>' +
        '<div class="qa-arrow">→</div>' +
      '</div>';
    }).join('');
  }

  /* ── Announcements ── */
  function renderAnnouncements() {
    var el = document.getElementById('announcementsList');
    if (!el) return;
    var items = [
      { color:'var(--green)',   icon:'🎉', title:'Semester Results Published',  time:'Today, 9:00 AM', desc:'Final semester results are now available for all students in the portal.' },
      { color:'var(--primary)', icon:'📚', title:'New Course: Full Stack Dev',  time:'Yesterday',      desc:'Full Stack Web Development batch now open — 200 seats available.' },
      { color:'var(--warning)', icon:'⚠️', title:'Attendance Warning',          time:'2 days ago',     desc:'Students below 75% must apply for condonation before Friday.' },
      { color:'var(--danger)',  icon:'📋', title:'Mid-Semester Exam Schedule',  time:'3 days ago',     desc:'Exams are scheduled next week — timetable posted on the notice board.' },
    ];
    el.innerHTML = items.map(function(a) {
      return '<div class="ann-item">' +
        '<div class="ann-bar" style="background:' + a.color + '"></div>' +
        '<div class="ann-icon">' + a.icon + '</div>' +
        '<div class="ann-content">' +
          '<div class="ann-title">' + a.title + '</div>' +
          '<div class="ann-desc">'  + a.desc  + '</div>' +
          '<div class="ann-time">'  + a.time  + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ── Top Performers ── */
  function renderTopPerformers(students) {
    var el = document.getElementById('topPerformersList');
    if (!el) return;
    if (!students.length) { el.innerHTML = '<div class="empty-state"><p>No data yet</p></div>'; return; }
    var MEDALS = ['🥇','🥈','🥉'];
    el.innerHTML = '';
    students.slice().sort(function(a,b){return b.marks-a.marks;}).slice(0,5).forEach(function(s,i) {
      el.innerHTML += '<div class="tp-item">' +
        '<div class="tp-rank">' + (MEDALS[i] || '<span class="tp-num">#'+(i+1)+'</span>') + '</div>' +
        '<div class="tp-avatar">' + SMP.utils.initials(s.fName,s.lName) + '</div>' +
        '<div class="tp-info">' +
          '<div class="tp-name">' + s.fName + ' ' + s.lName + '</div>' +
          '<div class="tp-class">' + s.class + ' · ' + s.subject + '</div>' +
        '</div>' +
        '<div class="tp-score">' +
          '<div class="tp-marks">' + s.marks + '<span>/100</span></div>' +
          '<span class="badge badge-' + s.grade + '">' + s.grade + '</span>' +
        '</div>' +
      '</div>';
    });
  }

  /* ── Subject Performance (admin) ── */
  function renderSubjectPerf(students) {
    var el = document.getElementById('subjectPerfPanel');
    if (!el) return;
    var subjects = SMP.utils.SUBJECTS;
    var rows = subjects.map(function(sub) {
      var grp = students.filter(function(s) { return s.subject === sub; });
      var avg = grp.length ? Math.round(grp.reduce(function(a, s) { return a + (+s.marks || 0); }, 0) / grp.length) : 0;
      return { sub: sub, avg: avg, count: grp.length };
    }).filter(function(r) { return r.count > 0; }).sort(function(a, b) { return b.avg - a.avg; });

    el.innerHTML = rows.map(function(r) {
      var bc = r.avg >= 85 ? P.green : r.avg >= 70 ? P.purple : r.avg >= 55 ? P.orange : P.red;
      return '<div class="sp-row">' +
        '<div class="sp-meta"><span class="sp-name">' + r.sub + '</span><span class="sp-avg">' + r.avg + '%</span></div>' +
        '<div class="sp-bar-wrap"><div class="sp-bar" style="width:' + r.avg + '%;background:' + bc + '"></div></div>' +
        '<span class="sp-count">' + r.count + ' students</span>' +
      '</div>';
    }).join('') || '<div style="padding:20px;text-align:center;color:var(--muted)">No data</div>';
  }

  /* ── Class Enrollment (admin) ── */
  function renderClassEnroll(students) {
    var el = document.getElementById('classEnrollPanel');
    if (!el) return;
    var colors = [P.purple, P.green, P.blue, P.violet];
    var total  = students.length || 1;
    el.innerHTML = SMP.utils.CLASSES.map(function(cls, i) {
      var cnt = students.filter(function(s) { return s.class === cls; }).length;
      var pct = Math.round(cnt / total * 100);
      return '<div class="ce-row">' +
        '<div class="ce-label">' +
          '<span class="ce-dot" style="background:' + colors[i % colors.length] + '"></span>' +
          '<span class="ce-name">' + cls + '</span>' +
        '</div>' +
        '<div class="ce-bar-wrap"><div class="ce-bar" style="width:' + pct + '%;background:' + colors[i % colors.length] + '"></div></div>' +
        '<div class="ce-nums"><span class="ce-count">' + cnt + '</span><span class="ce-pct">(' + pct + '%)</span></div>' +
      '</div>';
    }).join('');
  }

  /* ══════════════════════════════
     STUDENT DASHBOARD
  ══════════════════════════════ */
  function renderStudentDashboard(studentId) {
    if (!window.Chart) { setTimeout(function() { renderStudentDashboard(studentId); }, 200); return; }

    var students = SMP.store.getAll();
    var student = students.find(function(s) { return s.id === studentId; }) || students[0];
    if (!student) return;

    var seed = student.id.charCodeAt(3) + student.id.charCodeAt(4) * 13;
    var totalDays  = 30;
    var presentDays = Math.round(SMP.utils.seedRandom(seed) * 8 + 22);
    var attendancePct = Math.round(presentDays / totalDays * 100);

    var classStudents = students.filter(function(s) { return s.class === student.class; });
    var sorted = classStudents.slice().sort(function(a, b) { return b.marks - a.marks; });
    var rank = sorted.findIndex(function(s) { return s.id === student.id; }) + 1;

    /* ── Student banner ── */
    var bannerEl = document.getElementById('studentBanner');
    if (bannerEl) {
      bannerEl.innerHTML =
        '<div class="hero-text">' +
          '<div class="hero-tag">✨ GUVI HCL — STUDENT PORTAL</div>' +
          '<h1 class="hero-title">Welcome back, ' + student.fName + '! 👋</h1>' +
          '<p class="hero-desc">Here\'s your personal learning overview for today</p>' +
          '<div class="hero-btns">' +
            '<button class="btn-white" onclick="window.navigate(\'grades\', null)">📝 My Grades</button>' +
            '<button class="btn-outline-white" onclick="window.navigate(\'placements\', null)">🏢 Placements</button>' +
          '</div>' +
        '</div>' +
        '<div class="hero-stat-row">' +
          _hStat(student.marks, 'My Score') +
          _hStat(attendancePct, 'Attendance %') +
          _hStat(rank, 'Class Rank') +
        '</div>';
      bannerEl.querySelectorAll('.hs-val').forEach(function(valEl) {
        var target = +valEl.dataset.target, st = null;
        function step(ts) {
          if (!st) st = ts;
          var p = Math.min((ts - st) / 900, 1);
          valEl.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
          if (p < 1) requestAnimationFrame(step); else valEl.textContent = target;
        }
        requestAnimationFrame(step);
      });
    }

    /* ── Stats ── */
    var statsEl = document.getElementById('studentStatsGrid');
    if (statsEl) {
      var scards = [
        { si:'si-purple', icon:'🎯', raw: student.marks,  suf:'%', label:'My Score',    chip:'Grade ' + student.grade, chipCls: student.grade === 'A' ? 'chip-up' : 'chip-info', override: null },
        { si:'si-green',  icon:'✅', raw: attendancePct, suf:'%', label:'Attendance',   chip: attendancePct >= 75 ? 'Good' : 'Low', chipCls: attendancePct >= 75 ? 'chip-up' : 'chip-down', override: null },
        { si:'si-blue',   icon:'🏆', raw: rank,          suf:'',  label:'Class Rank',   chip:'of ' + classStudents.length, chipCls:'chip-info', override: null },
        { si:'si-orange', icon:'🪪', raw: 0,             suf:'',  label:'Student ID',   chip: student.class, chipCls:'chip-info', override: student.id }
      ];
      statsEl.innerHTML = scards.map(function(c, i) {
        return '<div class="stat-card" style="animation-delay:' + (i * 70) + 'ms">' +
          '<div class="stat-card-top">' +
            '<div class="stat-icon-wrap ' + c.si + '">' + c.icon + '</div>' +
            '<span class="stat-trend-chip ' + c.chipCls + '">' + c.chip + '</span>' +
          '</div>' +
          (c.override
            ? '<div class="stat-value" style="font-size:20px;letter-spacing:0">' + c.override + '</div>'
            : '<div class="stat-value" data-target="' + c.raw + '" data-suf="' + c.suf + '">0' + c.suf + '</div>') +
          '<div class="stat-label">' + c.label + '</div>' +
        '</div>';
      }).join('');
      setTimeout(function() {
        statsEl.querySelectorAll('.stat-value[data-target]').forEach(function(el2) {
          var target2 = +el2.dataset.target, suf2 = el2.dataset.suf || '', st2 = null;
          function step2(ts) {
            if (!st2) st2 = ts;
            var p = Math.min((ts - st2) / 950, 1), e = 1 - Math.pow(1 - p, 3);
            el2.textContent = Math.round(e * target2) + suf2;
            if (p < 1) requestAnimationFrame(step2); else el2.textContent = target2 + suf2;
          }
          requestAnimationFrame(step2);
        });
      }, 150);
    }

    /* ── Details panel ── */
    var detailsEl = document.getElementById('studentDetailsPanel');
    if (detailsEl) {
      detailsEl.innerHTML = [
        ['Student ID',   student.id],
        ['Full Name',    student.fName + ' ' + student.lName],
        ['Email',        student.email || '—'],
        ['Phone',        student.phone || '—'],
        ['Class',        student.class],
        ['Subject',      student.subject || '—'],
        ['Roll No.',     student.roll || '—'],
        ['Date of Birth',student.dob || '—'],
        ['Status',       '<span class="badge badge-' + student.status.toLowerCase() + '">' + student.status + '</span>'],
        ['Joined',       student.joined || '—']
      ].map(function(r) {
        return '<div class="sdet-row"><span class="sdet-lbl">' + r[0] + '</span><span class="sdet-val">' + r[1] + '</span></div>';
      }).join('');
    }

    /* ── Rankings panel ── */
    var rankEl = document.getElementById('studentRankPanel');
    if (rankEl) {
      var MEDALS = ['🥇','🥈','🥉'];
      rankEl.innerHTML = sorted.slice(0, 5).map(function(s, i) {
        var isMe = s.id === student.id;
        return '<div class="tp-item' + (isMe ? ' tp-me' : '') + '">' +
          '<div class="tp-rank">' + (MEDALS[i] || '<span class="tp-num">#' + (i + 1) + '</span>') + '</div>' +
          '<div class="tp-avatar">' + SMP.utils.initials(s.fName, s.lName) + '</div>' +
          '<div class="tp-info">' +
            '<div class="tp-name">' + s.fName + ' ' + s.lName + (isMe ? ' <span class="tp-you">YOU</span>' : '') + '</div>' +
            '<div class="tp-class">' + s.class + ' · ' + s.subject + '</div>' +
          '</div>' +
          '<div class="tp-score">' +
            '<div class="tp-marks">' + s.marks + '<span>/100</span></div>' +
            '<span class="badge badge-' + s.grade + '">' + s.grade + '</span>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    /* ── Performance chart ── */
    if (instances.studentPerf) { instances.studentPerf.destroy(); instances.studentPerf = null; }
    var canvas = document.getElementById('chartStudentPerf');
    if (!canvas) return;
    var classAvg = classStudents.length
      ? Math.round(classStudents.reduce(function(a, s) { return a + (+s.marks || 0); }, 0) / classStudents.length)
      : 0;
    instances.studentPerf = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['My Score', 'Class Average', 'Class Highest', 'Pass Mark'],
        datasets: [{
          data: [student.marks, classAvg, sorted[0] ? sorted[0].marks : 0, 55],
          backgroundColor: [P.purpleA, P.green + 'BB', P.orange + 'BB', '#E5E7EB'],
          borderColor:     [P.purple,  P.green,         P.orange,         '#9CA3AF'],
          borderWidth: 2,
          borderRadius: 10,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: { backgroundColor: 'rgba(10,15,20,.88)', padding: 12, cornerRadius: 10 }
        },
        scales: {
          y: { beginAtZero: true, max: 100, ticks: { color: '#9CA3AF', font: { size: 12 } }, grid: { color: '#F3F4F6' } },
          x: { ticks: { color: '#6B7280', font: { size: 12, weight: '600' } }, grid: { display: false } }
        },
        animation: { duration: 900, easing: 'easeOutQuart' }
      }
    });

    /* ── Subject Performance panel ── */
    renderStudentSubjectPanel(student, students);

    /* ── Announcements panel ── */
    renderStudentAnnPanel();

    /* ── Attendance donut ── */
    if (instances.studentAtt) { instances.studentAtt.destroy(); instances.studentAtt = null; }
    renderStudentAttDonut(presentDays, totalDays - presentDays, attendancePct);

    /* ── Monthly attendance line ── */
    if (instances.studentMonthly) { instances.studentMonthly.destroy(); instances.studentMonthly = null; }
    renderStudentMonthlyLine(student, seed);
  }

  /* ── Student: Subject Performance panel ── */
  function renderStudentSubjectPanel(student, students) {
    var el = document.getElementById('studentSubjectPanel');
    if (!el) return;
    var classStudents = students.filter(function(s) { return s.class === student.class; });
    el.innerHTML = SMP.utils.SUBJECTS.map(function(sub) {
      var isMe = sub === student.subject;
      var grp  = classStudents.filter(function(s) { return s.subject === sub; });
      var avg  = grp.length ? Math.round(grp.reduce(function(a, s) { return a + (+s.marks || 0); }, 0) / grp.length) : 0;
      var score = isMe ? (student.marks || 0) : avg;
      var bc    = score >= 85 ? P.green : score >= 70 ? P.purple : score >= 55 ? P.orange : P.red;
      return '<div class="sp-row" style="' + (isMe ? 'background:var(--primary-light);' : '') + '">' +
        '<div class="sp-meta">' +
          '<span class="sp-name">' + sub + (isMe ? ' <span class="tp-you">MY</span>' : '') + '</span>' +
          '<span class="sp-avg" style="color:' + bc + '">' + score + '%</span>' +
        '</div>' +
        '<div class="sp-bar-wrap"><div class="sp-bar" style="width:' + score + '%;background:' + bc + '"></div></div>' +
        '<span class="sp-count">' + (isMe ? 'My score' : 'Class avg') + '</span>' +
      '</div>';
    }).join('');
  }

  /* ── Student: Announcements panel ── */
  function renderStudentAnnPanel() {
    var el = document.getElementById('studentAnnPanel');
    if (!el) return;
    var items = [
      { color:'var(--green)',   icon:'🎉', title:'Semester Results Published',  time:'Today, 9:00 AM', desc:'Final semester results are now available in the portal.' },
      { color:'var(--primary)', icon:'📚', title:'New Course: Full Stack Dev',  time:'Yesterday',      desc:'Full Stack Web Development batch now open — 200 seats available.' },
      { color:'var(--warning)', icon:'⚠️', title:'Attendance Warning',          time:'2 days ago',     desc:'Students below 75% must apply for condonation before Friday.' },
      { color:'var(--danger)',  icon:'📋', title:'Mid-Semester Exam Schedule',  time:'3 days ago',     desc:'Exams are scheduled next week — timetable posted on the notice board.' },
    ];
    el.innerHTML = items.map(function(a) {
      return '<div class="ann-item">' +
        '<div class="ann-bar" style="background:' + a.color + '"></div>' +
        '<div class="ann-icon">' + a.icon + '</div>' +
        '<div class="ann-content">' +
          '<div class="ann-title">' + a.title + '</div>' +
          '<div class="ann-desc">' + a.desc + '</div>' +
          '<div class="ann-time">' + a.time + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ── Student: Attendance donut ── */
  function renderStudentAttDonut(present, absent, pct) {
    var canvas = document.getElementById('chartStudentAtt');
    if (!canvas) return;
    instances.studentAtt = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Present', 'Absent'],
        datasets: [{
          data: [present, absent],
          backgroundColor: [P.green + 'CC', P.red + 'CC'],
          borderColor: [P.green, P.red],
          borderWidth: 2, hoverOffset: 10
        }]
      },
      options: {
        responsive: true, cutout: '72%',
        plugins: {
          legend: { display: false },
          centreText: { value: pct + '%', label: 'Attendance' },
          tooltip: {
            backgroundColor: 'rgba(10,15,20,.88)', padding: 12, cornerRadius: 10,
            callbacks: { label: function(ctx) { return '  ' + ctx.label + ': ' + ctx.parsed + ' days'; } }
          }
        },
        animation: { duration: 900, easing: 'easeOutQuart' }
      }
    });
    var leg = document.getElementById('studentAttLegend');
    if (!leg) return;
    var total = present + absent;
    leg.innerHTML = [
      { label:'Present', val:present, color:P.green },
      { label:'Absent',  val:absent,  color:P.red   }
    ].map(function(r) {
      var p = total ? Math.round(r.val / total * 100) : 0;
      return '<div class="legend-row">' +
        '<div class="legend-left">' +
          '<div class="legend-dot" style="background:' + r.color + '"></div>' +
          '<span class="legend-label">' + r.label + '</span>' +
        '</div>' +
        '<span><span class="legend-val">' + r.val + ' days</span>' +
        '<span class="legend-pct"> (' + p + '%)</span></span>' +
      '</div>';
    }).join('');
  }

  /* ── Student: Monthly attendance line ── */
  function renderStudentMonthlyLine(student, seed) {
    var canvas = document.getElementById('chartStudentMonthly');
    if (!canvas) return;
    var now = new Date(), labels = [], pctData = [];
    for (var i = 5; i >= 0; i--) {
      var y = now.getFullYear(), m = now.getMonth() - i;
      if (m < 0) { m += 12; y--; }
      var d = new Date(y, m, 1);
      var mSeed  = seed + m + y * 12;
      var mTotal = 20 + Math.floor(SMP.utils.seedRandom(mSeed) * 6);
      var mPres  = Math.floor(mTotal * (0.65 + SMP.utils.seedRandom(mSeed + 1) * 0.32));
      labels.push(d.toLocaleDateString('en', { month:'short', year:'2-digit' }));
      pctData.push(Math.round(mPres / mTotal * 100));
    }
    instances.studentMonthly = new Chart(canvas, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Attendance %',
          data: pctData,
          borderColor: P.green,
          backgroundColor: P.greenAl,
          borderWidth: 2.5,
          pointRadius: 5, pointBackgroundColor: P.green, pointHoverRadius: 7,
          tension: 0.4, fill: true
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(10,15,20,.88)', padding: 12, cornerRadius: 10,
            callbacks: { label: function(ctx) { return '  ' + ctx.parsed.y + '%'; } }
          }
        },
        scales: {
          y: {
            min: 0, max: 100,
            ticks: { callback: function(v) { return v + '%'; }, color: '#9CA3AF', font: { size: 11 } },
            grid: { color: '#F3F4F6' }
          },
          x: { ticks: { color: '#6B7280', font: { size: 12 } }, grid: { display: false } }
        },
        animation: { duration: 1000, easing: 'easeOutQuart' }
      }
    });
  }

  function filterByStatus(status) {
    window.navigate('students', document.querySelectorAll('.nav-item')[1]);
    setTimeout(function() {
      var sel = document.getElementById('filterStatus');
      if (sel) { sel.value = status; SMP.students.renderTable(); }
    }, 150);
  }

  function filterByGrade(grade) {
    window.navigate('students', document.querySelectorAll('.nav-item')[1]);
    setTimeout(function() {
      var sel = document.getElementById('filterGrade');
      if (sel) { sel.value = grade; SMP.students.renderTable(); }
    }, 150);
  }

  return {
    renderDashboard: renderDashboard,
    renderStudentDashboard: renderStudentDashboard,
    filterByStatus: filterByStatus,
    filterByGrade: filterByGrade
  };
})();
