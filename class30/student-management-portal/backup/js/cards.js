window.SMP = window.SMP || {};

SMP.cards = (function() {

  function renderCards() {
    var session = SMP.auth.getSession();
    if (session && session.role === 'student') {
      return _renderStudentCard(session.studentId);
    }
    _renderAdminCards();
  }

  /* ── Admin: all cards with edit/delete ── */
  function _renderAdminCards() {
    var utils = SMP.utils;
    var q     = ((document.getElementById('cardSearch') || {}).value || '').toLowerCase();
    var data  = SMP.store.getAll().filter(function(s) {
      return !q || (s.fName + ' ' + s.lName + ' ' + s.id).toLowerCase().includes(q);
    });
    var grid  = document.getElementById('cardsGrid');
    if (!grid) return;

    if (!data.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="icon">🪪</div><p>No students found</p></div>';
      return;
    }

    grid.innerHTML = data.map(function(s, i) {
      var color = utils.CARD_COLORS[i % utils.CARD_COLORS.length];
      return '<div class="student-card">' +
        '<div class="card-top">' +
          '<div class="card-avatar" style="background:' + color + '">' + utils.initials(s.fName, s.lName) + '</div>' +
          '<div><div class="card-name">' + s.fName + ' ' + s.lName + '</div><div class="card-id">' + s.id + '</div></div>' +
          '<span class="badge badge-' + s.status.toLowerCase() + '" style="margin-left:auto">' + s.status + '</span>' +
        '</div>' +
        '<div class="card-info">' +
          '<div class="info-item"><label>Class</label><span>' + s.class + '</span></div>' +
          '<div class="info-item"><label>Grade</label><span class="badge badge-' + s.grade + '">' + s.grade + '</span></div>' +
          '<div class="info-item"><label>Subject</label><span>' + s.subject + '</span></div>' +
          '<div class="info-item"><label>Marks</label><span>' + s.marks + '/100</span></div>' +
          '<div class="info-item"><label>Roll No.</label><span>' + (s.roll || '—') + '</span></div>' +
          '<div class="info-item"><label>DOB</label><span>' + (s.dob || '—') + '</span></div>' +
        '</div>' +
        '<div class="card-footer">' +
          '<button class="btn btn-ghost btn-sm" style="flex:1" onclick="SMP.modal.openEdit(\'' + s.id + '\')">✏️ Edit</button>' +
          '<button class="btn btn-danger btn-sm" style="flex:1" onclick="SMP.modal.openDelete(\'' + s.id + '\')">🗑️ Delete</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ── Student: own ID card prominently displayed ── */
  function _renderStudentCard(studentId) {
    var utils    = SMP.utils;
    var students = SMP.store.getAll();
    var student  = students.find(function(s) { return s.id === studentId; });
    var grid     = document.getElementById('cardsGrid');
    if (!grid) return;

    if (!student) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="icon">🪪</div><p>Student not found</p></div>';
      return;
    }

    /* Update section header */
    var hTitle = document.querySelector('#page-cards .section-title');
    var hSub   = document.querySelector('#page-cards .section-sub');
    if (hTitle) hTitle.textContent = 'My ID Card';
    if (hSub)   hSub.textContent   = 'Your official student identity card';

    /* Hide search bar for student view */
    var searchWrap = document.querySelector('#page-cards .section-actions');
    if (searchWrap) searchWrap.style.display = 'none';

    var color = '#6729FF';

    grid.innerHTML =
      '<div style="grid-column:1/-1;display:flex;justify-content:center;padding:12px 0;">' +
        '<div class="student-card" style="max-width:440px;width:100%;' +
          'border:2px solid var(--primary);box-shadow:0 0 0 6px var(--primary-light),var(--shadow-md);">' +

          /* MY CARD badge */
          '<div style="text-align:center;font-size:11px;font-weight:800;color:var(--primary);' +
            'letter-spacing:1px;padding:6px 0 2px;">★ MY STUDENT ID CARD ★</div>' +

          '<div class="card-top" style="margin-top:6px;">' +
            '<div class="card-avatar" style="background:' + color + ';width:64px;height:64px;font-size:24px;border-radius:16px;">' +
              utils.initials(student.fName, student.lName) +
            '</div>' +
            '<div>' +
              '<div class="card-name" style="font-size:18px;">' + student.fName + ' ' + student.lName + '</div>' +
              '<div class="card-id" style="font-size:13px;margin-top:3px;">' + student.id + '</div>' +
            '</div>' +
            '<span class="badge badge-' + student.status.toLowerCase() + '" style="margin-left:auto;align-self:flex-start;">' + student.status + '</span>' +
          '</div>' +

          '<div class="card-info" style="grid-template-columns:1fr 1fr;margin-top:4px;">' +
            '<div class="info-item"><label>Class</label><span>' + student.class + '</span></div>' +
            '<div class="info-item"><label>Grade</label><span class="badge badge-' + student.grade + '">' + student.grade + '</span></div>' +
            '<div class="info-item"><label>Subject</label><span>' + (student.subject || '—') + '</span></div>' +
            '<div class="info-item"><label>Marks</label><span>' + student.marks + '/100</span></div>' +
            '<div class="info-item"><label>Roll No.</label><span>' + (student.roll || '—') + '</span></div>' +
            '<div class="info-item"><label>Date of Birth</label><span>' + (student.dob || '—') + '</span></div>' +
            '<div class="info-item"><label>Phone</label><span>' + (student.phone || '—') + '</span></div>' +
            '<div class="info-item"><label>Email</label><span style="word-break:break-all;">' + (student.email || '—') + '</span></div>' +
            '<div class="info-item" style="grid-column:1/-1"><label>Address</label><span>' + (student.address || '—') + '</span></div>' +
            '<div class="info-item"><label>Joined</label><span>' + (student.joined || '—') + '</span></div>' +
            '<div class="info-item"><label>Status</label><span class="badge badge-' + student.status.toLowerCase() + '">' + student.status + '</span></div>' +
          '</div>' +

          '<div style="margin-top:16px;padding:12px 0 2px;border-top:1px solid var(--border);' +
            'text-align:center;font-size:10px;color:var(--muted);letter-spacing:.5px;">' +
            'GUVI HCL STUDENT MANAGEMENT PORTAL &nbsp;|&nbsp; OFFICIAL ID</div>' +
        '</div>' +
      '</div>';
  }

  return { renderCards: renderCards };
})();
