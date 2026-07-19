window.SMP = window.SMP || {};

SMP.export = (function() {

  var HEADERS = ['ID', 'First Name', 'Last Name', 'Email', 'Phone',
                 'Class', 'Subject', 'Marks', 'Grade', 'Status', 'Roll No.', 'DOB', 'Joined'];

  function getRows(students) {
    return students.map(function(s) {
      return [
        s.id, s.fName, s.lName, s.email, s.phone || '',
        s.class, s.subject, s.marks, s.grade, s.status,
        s.roll || '', s.dob || '', s.joined || ''
      ];
    });
  }

  /* ── CSV ── */
  function toCSV() {
    var students = SMP.store.getAll();
    if (!students.length) { SMP.utils.toast('No data to export', 'warn'); return; }

    var rows  = [HEADERS].concat(getRows(students));
    var csv   = rows.map(function(r) {
      return r.map(function(cell) {
        var s = String(cell == null ? '' : cell).replace(/"/g, '""');
        return /[,"\n]/.test(s) ? '"' + s + '"' : s;
      }).join(',');
    }).join('\r\n');

    var blob  = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
    var url   = URL.createObjectURL(blob);
    var link  = document.createElement('a');
    link.href = url;
    link.download = 'students_' + dateStamp() + '.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    SMP.utils.toast('CSV exported successfully! (' + students.length + ' rows)', 'success');
  }

  /* ── PDF ── */
  function toPDF() {
    if (!window.jspdf) { SMP.utils.toast('PDF library not loaded yet, try again.', 'warn'); return; }
    var students = SMP.store.getAll();
    if (!students.length) { SMP.utils.toast('No data to export', 'warn'); return; }

    var jsPDF = window.jspdf.jsPDF;
    var doc   = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

    /* Header bar */
    doc.setFillColor(255, 99, 36);
    doc.rect(0, 0, 297, 20, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('EduPortal — Student Management Report', 14, 13);
    doc.setFontSize(9);
    doc.setFont(undefined, 'normal');
    doc.text('Generated: ' + new Date().toLocaleDateString('en-IN', { dateStyle: 'long' }), 220, 13);

    /* Table */
    doc.autoTable({
      head: [HEADERS],
      body: getRows(students),
      startY: 26,
      styles: {
        fontSize: 8,
        cellPadding: 3,
        valign: 'middle',
        overflow: 'linebreak'
      },
      headStyles: {
        fillColor: [27, 43, 75],
        textColor: 255,
        fontStyle: 'bold',
        fontSize: 8.5
      },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { cellWidth: 20 },  /* ID */
        7: { cellWidth: 14 },  /* Marks */
        8: { cellWidth: 14 },  /* Grade */
        9: { cellWidth: 18 }   /* Status */
      },
      didParseCell: function(data) {
        if (data.section === 'body' && data.column.index === 8) {
          var g = data.cell.raw;
          var colors = { A:[30,130,246], B:[139,92,246], C:[245,158,11], D:[239,68,68] };
          if (colors[g]) data.cell.styles.textColor = colors[g];
          data.cell.styles.fontStyle = 'bold';
        }
        if (data.section === 'body' && data.column.index === 9) {
          var sc = { Active:[34,197,94], Inactive:[239,68,68], Pending:[245,158,11] };
          if (sc[data.cell.raw]) data.cell.styles.textColor = sc[data.cell.raw];
        }
      },
      margin: { left: 10, right: 10 }
    });

    /* Footer */
    var pageCount = doc.internal.getNumberOfPages();
    for (var i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text('EduPortal | Page ' + i + ' of ' + pageCount, 14, doc.internal.pageSize.height - 6);
      doc.text('Total: ' + students.length + ' students', 240, doc.internal.pageSize.height - 6);
    }

    doc.save('students_report_' + dateStamp() + '.pdf');
    SMP.utils.toast('PDF report downloaded! (' + students.length + ' students)', 'success');
  }

  function dateStamp() {
    var d = new Date();
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }

  return { toCSV: toCSV, toPDF: toPDF };
})();
