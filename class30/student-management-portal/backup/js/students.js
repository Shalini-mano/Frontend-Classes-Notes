window.SMP = window.SMP || {};

SMP.students = (function() {
  var currentPage = 1;
  var sortKey     = 'fName';
  var sortAsc     = true;
  var perPage     = 8;

  function setPerPage(n) { perPage = n; }

  function getFiltered() {
    var q  = (document.getElementById('tableSearch')  || {}).value || '';
    var fc = (document.getElementById('filterClass')  || {}).value || '';
    var fs = (document.getElementById('filterStatus') || {}).value || '';
    var fg = (document.getElementById('filterGrade')  || {}).value || '';
    q = q.toLowerCase();

    return SMP.store.getAll().filter(function(s) {
      var nameId = (s.fName + ' ' + s.lName + ' ' + s.id).toLowerCase();
      return (!q  || nameId.includes(q))  &&
             (!fc || s.class  === fc)     &&
             (!fs || s.status === fs)     &&
             (!fg || s.grade  === fg);
    });
  }

  function sortBy(key) {
    if (sortKey === key) sortAsc = !sortAsc;
    else { sortKey = key; sortAsc = true; }
    renderTable();
  }

  function renderTable() {
    var data = getFiltered();
    data.sort(function(a, b) {
      var av = String(a[sortKey] || '');
      var bv = String(b[sortKey] || '');
      return sortAsc
        ? av.localeCompare(bv, undefined, { numeric: true })
        : bv.localeCompare(av, undefined, { numeric: true });
    });

    var total = data.length;
    var pages = Math.ceil(total / perPage) || 1;
    if (currentPage > pages) currentPage = 1;

    var start = (currentPage - 1) * perPage;
    var slice = data.slice(start, start + perPage);
    var utils = SMP.utils;

    var infoEl = document.getElementById('tableInfo');
    if (infoEl) {
      infoEl.textContent = 'Showing ' + (slice.length ? start + 1 : 0) +
        '–' + (start + slice.length) + ' of ' + total + ' students';
    }

    var body = document.getElementById('studentTableBody');
    if (!body) return;

    if (!slice.length) {
      body.innerHTML = '<tr><td colspan="8"><div class="empty-state"><div class="icon">🔍</div><p>No students match the filters</p></div></td></tr>';
    } else {
      body.innerHTML = slice.map(function(s) {
        return '<tr>' +
          '<td><span class="avatar-sm">' + utils.initials(s.fName, s.lName) + '</span>' + s.fName + ' ' + s.lName + '</td>' +
          '<td style="color:var(--muted);font-size:12px;">' + s.id + '</td>' +
          '<td>' + s.class + '</td>' +
          '<td>' + s.subject + '</td>' +
          '<td><span class="badge badge-' + s.grade + '">' + s.grade + '</span></td>' +
          '<td><b>' + s.marks + '</b>/100</td>' +
          '<td><span class="badge badge-' + s.status.toLowerCase() + '">' + s.status + '</span></td>' +
          '<td><div class="action-btns">' +
            '<button class="btn btn-ghost btn-sm" onclick="SMP.modal.openEdit(\'' + s.id + '\')">✏️ Edit</button>' +
            '<button class="btn btn-danger btn-sm" onclick="SMP.modal.openDelete(\'' + s.id + '\')">🗑️</button>' +
          '</div></td>' +
          '</tr>';
      }).join('');
    }

    renderPagination(total, pages);
  }

  function renderPagination(total, pages) {
    var pg = document.getElementById('pagination');
    if (!pg) return;
    pg.innerHTML = '';

    function addBtn(label, page, active) {
      var b = document.createElement('div');
      b.className = 'page-btn' + (active ? ' active' : '');
      b.textContent = label;
      if (!active) {
        (function(p) {
          b.onclick = function() { currentPage = p; renderTable(); };
        })(page);
      }
      pg.appendChild(b);
    }

    if (currentPage > 1) addBtn('‹', currentPage - 1, false);
    for (var i = 1; i <= pages; i++) {
      if (pages <= 7 || i === 1 || i === pages || Math.abs(i - currentPage) <= 1) {
        addBtn(i, i, i === currentPage);
      } else if (Math.abs(i - currentPage) === 2) {
        addBtn('…', i, false);
      }
    }
    if (currentPage < pages) addBtn('›', currentPage + 1, false);
  }

  return { renderTable: renderTable, sortBy: sortBy, setPerPage: setPerPage, getFiltered: getFiltered };
})();
