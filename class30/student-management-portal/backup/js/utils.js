window.SMP = window.SMP || {};

SMP.utils = {
  SUBJECTS: ['Mathematics', 'Science', 'English', 'History', 'Computer Science', 'Physics'],
  CLASSES:  ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
  STATUSES: ['Active', 'Inactive', 'Pending'],
  CARD_COLORS: ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'],

  grade(marks) {
    const m = +marks || 0;
    if (m >= 85) return 'A';
    if (m >= 70) return 'B';
    if (m >= 55) return 'C';
    return 'D';
  },

  initials(fName, lName) {
    return ((fName || '')[0] || '').toUpperCase() + ((lName || '')[0] || '').toUpperCase();
  },

  seedRandom(seed) {
    const x = Math.sin(seed + 1) * 10000;
    return x - Math.floor(x);
  },

  toast(msg, type) {
    type = type || 'success';
    const c = document.getElementById('toastContainer');
    if (!c) return;
    const icons = { success: '✅', error: '❌', warn: '⚠️' };
    const t = document.createElement('div');
    t.className = 'toast ' + type;
    t.innerHTML = '<span>' + (icons[type] || 'ℹ️') + '</span> ' + msg;
    c.appendChild(t);
    setTimeout(function() { t.classList.add('show'); }, 20);
    setTimeout(function() {
      t.classList.remove('show');
      setTimeout(function() { t.remove(); }, 400);
    }, 3000);
  }
};
