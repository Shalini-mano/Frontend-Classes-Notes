window.SMP = window.SMP || {};

SMP.modal = (function() {
  var editId   = null;
  var deleteId = null;

  /* ─── helpers ─── */
  function $(id) { return document.getElementById(id); }

  function clearErrors() {
    ['fNameErr', 'lNameErr', 'emailErr', 'classErr'].forEach(function(id) {
      var el = $(id); if (el) el.textContent = '';
    });
    ['fName', 'lName', 'email', 'classVal'].forEach(function(id) {
      var el = $(id); if (el) el.classList.remove('error');
    });
  }

  function clearForm() {
    ['fName', 'lName', 'email', 'phone', 'marks', 'dob', 'roll', 'address'].forEach(function(id) {
      var el = $(id); if (el) el.value = '';
    });
    var classEl   = $('classVal');   if (classEl)   classEl.value   = '';
    var subjectEl = $('subject');    if (subjectEl)  subjectEl.value = SMP.utils.SUBJECTS[0];
    var statusEl  = $('status');     if (statusEl)   statusEl.value  = 'Active';
    clearErrors();
  }

  function validate() {
    clearErrors();
    var ok = true;

    var fn = $('fName');
    if (!fn || !fn.value.trim()) {
      $('fNameErr').textContent = 'First name is required';
      fn && fn.classList.add('error');
      ok = false;
    }
    var ln = $('lName');
    if (!ln || !ln.value.trim()) {
      $('lNameErr').textContent = 'Last name is required';
      ln && ln.classList.add('error');
      ok = false;
    }
    var em = $('email');
    var emVal = em ? em.value.trim() : '';
    if (!emVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emVal)) {
      $('emailErr').textContent = 'Valid email is required';
      em && em.classList.add('error');
      ok = false;
    }
    var cv = $('classVal');
    if (!cv || !cv.value) {
      $('classErr').textContent = 'Please select a class';
      cv && cv.classList.add('error');
      ok = false;
    }
    return ok;
  }

  function readForm() {
    var m = Math.min(100, Math.max(0, +($('marks').value) || 0));
    return {
      fName:   $('fName').value.trim(),
      lName:   $('lName').value.trim(),
      email:   $('email').value.trim(),
      phone:   $('phone').value.trim(),
      class:   $('classVal').value,
      subject: $('subject').value,
      marks:   m,
      grade:   SMP.utils.grade(m),
      status:  $('status').value,
      dob:     $('dob').value,
      roll:    $('roll').value.trim(),
      address: $('address').value.trim()
    };
  }

  function dispatchUpdate() {
    document.dispatchEvent(new CustomEvent('smp:updated'));
  }

  /* ─── Add modal ─── */
  function openAddModal() {
    editId = null;
    $('modalTitle').textContent = 'Add New Student';
    $('saveBtn').textContent    = 'Save Student';
    clearForm();
    $('modalOverlay').classList.add('open');
  }

  function closeModal(e) {
    if (e && e.target !== $('modalOverlay')) return;
    $('modalOverlay').classList.remove('open');
    clearForm();
    editId = null;
  }

  function saveStudent(e) {
    if (e) e.preventDefault();
    if (!validate()) return;
    var data = readForm();

    if (editId) {
      SMP.store.update(editId, data);
      SMP.utils.toast('Student updated successfully!');
    } else {
      SMP.store.add(data);
      SMP.utils.toast('Student added successfully!');
    }

    $('modalOverlay').classList.remove('open');
    clearForm();
    editId = null;
    dispatchUpdate();
  }

  /* ─── Edit ─── */
  function openEdit(id) {
    var s = SMP.store.getById(id);
    if (!s) return;
    editId = id;
    $('modalTitle').textContent = 'Edit Student';
    $('saveBtn').textContent    = 'Update Student';
    $('fName').value    = s.fName    || '';
    $('lName').value    = s.lName    || '';
    $('email').value    = s.email    || '';
    $('phone').value    = s.phone    || '';
    $('classVal').value = s.class    || '';
    $('subject').value  = s.subject  || SMP.utils.SUBJECTS[0];
    $('marks').value    = s.marks    || 0;
    $('status').value   = s.status   || 'Active';
    $('dob').value      = s.dob      || '';
    $('roll').value     = s.roll     || '';
    $('address').value  = s.address  || '';
    clearErrors();
    $('modalOverlay').classList.add('open');
  }

  /* ─── Delete modal ─── */
  function openDelete(id) {
    deleteId = id;
    var s    = SMP.store.getById(id);
    var name = s ? s.fName + ' ' + s.lName : 'this student';
    document.getElementById('deleteStudentName').textContent = name;
    $('deleteOverlay').classList.add('open');
  }

  function closeDeleteModal(e) {
    if (e && e.target !== $('deleteOverlay')) return;
    $('deleteOverlay').classList.remove('open');
    deleteId = null;
  }

  function confirmDelete() {
    if (!deleteId) return;
    SMP.store.remove(deleteId);
    $('deleteOverlay').classList.remove('open');
    deleteId = null;
    SMP.utils.toast('Student deleted.', 'warn');
    dispatchUpdate();
  }

  return {
    openAddModal:     openAddModal,
    openEdit:         openEdit,
    openDelete:       openDelete,
    closeModal:       closeModal,
    saveStudent:      saveStudent,
    closeDeleteModal: closeDeleteModal,
    confirmDelete:    confirmDelete
  };
})();
