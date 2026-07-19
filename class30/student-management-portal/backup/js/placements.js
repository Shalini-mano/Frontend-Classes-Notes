window.SMP = window.SMP || {};

SMP.placements = (function() {

  /* Use Google's S2 favicon service — highly reliable for any domain */
  function logoSrc(domain) {
    return 'https://www.google.com/s2/favicons?domain=' + domain + '&sz=64';
  }

  var ROW1 = [
    { name: 'Google',     domain: 'google.com',     color: '#4285F4' },
    { name: 'Microsoft',  domain: 'microsoft.com',  color: '#00A4EF' },
    { name: 'Amazon',     domain: 'amazon.com',     color: '#FF9900' },
    { name: 'Meta',       domain: 'meta.com',       color: '#0867FC' },
    { name: 'Apple',      domain: 'apple.com',      color: '#555555' },
    { name: 'IBM',        domain: 'ibm.com',        color: '#1F70C1' },
    { name: 'Oracle',     domain: 'oracle.com',     color: '#F80000' },
    { name: 'Salesforce', domain: 'salesforce.com', color: '#00A1E0' },
    { name: 'SAP',        domain: 'sap.com',        color: '#0FAAFF' },
    { name: 'Intel',      domain: 'intel.com',      color: '#0071C5' },
    { name: 'Cisco',      domain: 'cisco.com',      color: '#1BA0D7' },
    { name: 'Adobe',      domain: 'adobe.com',      color: '#FA0F00' },
  ];

  var ROW2 = [
    { name: 'TCS',           domain: 'tcs.com',          color: '#00356B' },
    { name: 'Infosys',       domain: 'infosys.com',      color: '#007CC3' },
    { name: 'Wipro',         domain: 'wipro.com',        color: '#341C6B' },
    { name: 'HCL Tech',      domain: 'hcltech.com',      color: '#0057A8' },
    { name: 'Cognizant',     domain: 'cognizant.com',    color: '#1878C8' },
    { name: 'Tech Mahindra', domain: 'techmahindra.com', color: '#E4002B' },
    { name: 'Capgemini',     domain: 'capgemini.com',    color: '#0070AD' },
    { name: 'Mphasis',       domain: 'mphasis.com',      color: '#00348B' },
    { name: 'Hexaware',      domain: 'hexaware.com',     color: '#00B388' },
    { name: 'LTIMindtree',   domain: 'ltimindtree.com',  color: '#C82333' },
    { name: 'Persistent',    domain: 'persistent.com',   color: '#E87722' },
    { name: 'Zensar',        domain: 'zensar.com',       color: '#7B2D8B' },
  ];

  var ROW3 = [
    { name: 'Flipkart',   domain: 'flipkart.com',   color: '#F74D01' },
    { name: 'Paytm',      domain: 'paytm.com',      color: '#00B9F1' },
    { name: 'Swiggy',     domain: 'swiggy.com',     color: '#FC8019' },
    { name: 'PhonePe',    domain: 'phonepe.com',    color: '#5F259F' },
    { name: 'Razorpay',   domain: 'razorpay.com',   color: '#3395FF' },
    { name: 'Freshworks', domain: 'freshworks.com', color: '#28B463' },
    { name: 'Zoho',       domain: 'zoho.com',       color: '#E42527' },
    { name: 'upGrad',     domain: 'upgrad.com',     color: '#EB4D49' },
    { name: 'Chargebee',  domain: 'chargebee.com',  color: '#FFA900' },
    { name: 'Postman',    domain: 'postman.com',    color: '#FF6C37' },
    { name: 'BrowserStack',domain:'browserstack.com',color:'#E8882A' },
    { name: 'GUVI HCL',   domain: 'guvi.in',        color: '#6729FF' },
  ];

  function buildChips(list) {
    return list.map(function(c) {
      var initial = c.name.charAt(0).toUpperCase();
      return (
        '<div class="co-chip" style="--chip-color:' + c.color + '">' +
          '<img class="co-logo" ' +
            'src="' + logoSrc(c.domain) + '" ' +
            'alt="' + c.name + '" ' +
            'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-flex\'" />' +
          '<span class="co-initial" style="display:none;background:' + c.color + '">' + initial + '</span>' +
          '<span class="co-name">' + c.name + '</span>' +
        '</div>'
      );
    }).join('');
  }

  function fillTrack(trackId, list) {
    var track = document.getElementById(trackId);
    if (!track) return;
    var chips = buildChips(list);
    track.innerHTML = chips + chips + chips + chips;
  }

  function renderPlacements() {
    fillTrack('marqueeTrack1', ROW1);
    fillTrack('marqueeTrack2', ROW2);
    fillTrack('marqueeTrack3', ROW3);

    var session = SMP.auth.getSession();
    if (session && session.role === 'student') {
      _renderStudentProfile(session.studentId);
    } else {
      var el = document.getElementById('placementStudentProfile');
      if (el) el.innerHTML = '';
    }
  }

  function _renderStudentProfile(studentId) {
    var el = document.getElementById('placementStudentProfile');
    if (!el) return;

    var students = SMP.store.getAll();
    var student  = students.find(function(s) { return s.id === studentId; });
    if (!student) return;

    var utils = SMP.utils;

    /* Rank calculations */
    var sorted      = students.slice().sort(function(a, b) { return b.marks - a.marks; });
    var overallRank = sorted.findIndex(function(s) { return s.id === studentId; }) + 1;
    var classStudents = students.filter(function(s) { return s.class === student.class; });
    var classSorted   = classStudents.slice().sort(function(a, b) { return b.marks - a.marks; });
    var classRank     = classSorted.findIndex(function(s) { return s.id === studentId; }) + 1;

    /* Attendance */
    var seed        = student.id.charCodeAt(3) + student.id.charCodeAt(4) * 13;
    var totalDays   = 30;
    var presentDays = Math.round(utils.seedRandom(seed) * 8 + 22);
    var attPct      = Math.round(presentDays / totalDays * 100);

    /* Eligibility */
    var marks = student.marks || 0;
    var eligTier, eligColor, eligDesc;
    if (marks >= 85) {
      eligTier = '⭐ Top Tier — Eligible for Premium Recruiters';
      eligColor = 'var(--green)';
      eligDesc  = 'Your Grade A score qualifies you for Google, Microsoft, Amazon and top-tier offers.';
    } else if (marks >= 70) {
      eligTier = '✅ Good Standing — Eligible for Most Companies';
      eligColor = 'var(--primary)';
      eligDesc  = 'Your Grade B score qualifies you for TCS, Infosys, Wipro and many product companies.';
    } else if (marks >= 55) {
      eligTier = '📈 Developing — Eligible for Entry-Level Roles';
      eligColor = 'var(--warning)';
      eligDesc  = 'Improve your score above 70% to unlock more placement opportunities.';
    } else {
      eligTier = '⚠️ At Risk — Focus on Academics First';
      eligColor = 'var(--danger)';
      eligDesc  = 'A score above 55% is required to be considered for placement drives.';
    }

    var pct    = marks;
    var barCls = pct >= 85 ? '' : pct >= 70 ? '' : pct >= 55 ? 'orange' : 'red';
    var scoreColor = pct >= 85 ? 'var(--green)' : pct >= 70 ? 'var(--primary)' : pct >= 55 ? 'var(--warning)' : 'var(--danger)';
    var attColor   = attPct >= 85 ? 'var(--green)' : attPct >= 70 ? 'var(--warning)' : 'var(--danger)';

    el.innerHTML =
      /* ── Header ── */
      '<div class="section-header" style="margin-bottom:14px">' +
        '<div>' +
          '<div class="section-title">My Academic Profile</div>' +
          '<div class="section-sub">Your current standing for placement eligibility</div>' +
        '</div>' +
        '<button class="btn btn-outline btn-sm" ' +
          'onclick="window.navigate(\'grades\', document.querySelector(\'.nav-section.student-only .nav-item:nth-child(2)\'))">' +
          '📝 View Full Grade Report →' +
        '</button>' +
      '</div>' +

      /* ── Stats strip ── */
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-bottom:20px;">' +
        _profileStat('🎯', 'My Score',     pct + '/100',       scoreColor) +
        _profileStat('🏆', 'Grade',         student.grade,      'var(--primary)') +
        _profileStat('📊', 'Class Rank',    '#' + classRank + ' / ' + classStudents.length, 'var(--green)') +
        _profileStat('🌐', 'Overall Rank',  '#' + overallRank + ' / ' + students.length,     '#3B82F6') +
        _profileStat('✅', 'Attendance',    attPct + '%',       attColor) +
        _profileStat('📚', 'Subject',       student.subject || '—', 'var(--muted)') +
      '</div>' +

      /* ── Score progress bar ── */
      '<div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius-lg);' +
        'padding:20px 22px;margin-bottom:20px;box-shadow:var(--shadow-xs);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<span style="font-size:13.5px;font-weight:700;color:var(--text);">Academic Score Progress</span>' +
          '<span class="badge badge-' + student.grade + '" style="font-size:12px;">Grade ' + student.grade + '</span>' +
        '</div>' +
        '<div class="progress-bar" style="height:12px;margin-bottom:8px;">' +
          '<div class="progress-fill ' + barCls + '" style="width:' + pct + '%"></div>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--muted);">' +
          '<span>0</span>' +
          '<span style="color:var(--warning);font-weight:600;">55 — Pass</span>' +
          '<span style="color:var(--primary);font-weight:600;">70 — Grade B</span>' +
          '<span style="color:var(--green);font-weight:600;">85 — Grade A</span>' +
          '<span>100</span>' +
        '</div>' +
      '</div>' +

      /* ── Eligibility banner ── */
      '<div style="background:var(--card);border:1.5px solid ' + eligColor + ';border-radius:var(--radius-lg);' +
        'padding:18px 22px;margin-bottom:24px;box-shadow:var(--shadow-xs);">' +
        '<div style="font-size:14px;font-weight:800;color:' + eligColor + ';margin-bottom:5px;">' + eligTier + '</div>' +
        '<div style="font-size:13px;color:var(--muted);line-height:1.6;">' + eligDesc + '</div>' +
      '</div>';
  }

  function _profileStat(icon, label, value, color) {
    return '<div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius-lg);' +
      'padding:16px 18px;box-shadow:var(--shadow-xs);">' +
      '<div style="font-size:20px;margin-bottom:6px;">' + icon + '</div>' +
      '<div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.05em;">' + label + '</div>' +
      '<div style="font-size:18px;font-weight:800;color:' + color + ';margin-top:3px;">' + value + '</div>' +
    '</div>';
  }

  return { renderPlacements: renderPlacements };
})();
