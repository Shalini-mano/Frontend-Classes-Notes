window.SMP = window.SMP || {};

SMP.chat = (function() {
  var MESSAGES = [
    { from:'support', text:'👋 Hi! Welcome to GUVI HCL Support. How can I help you today?', time:'Now' },
  ];
  var BOT = [
    'I can help with that! Please provide more details and our team will assist you shortly.',
    'Great question! You can find that in the Settings page or contact your administrator.',
    'Sure! To add a new student, click the "+ Add Student" button in the top right corner.',
    'Our placement team is available Monday to Friday, 9 AM – 6 PM IST.',
    'You can export student data as CSV or PDF using the export buttons in the Students section.',
    'For attendance issues, please navigate to the Attendance section from the left sidebar.',
    'Thank you for reaching out! A support specialist will follow up within 24 hours.',
  ];
  var botIdx = 0;
  var isOpen = false;

  function renderMessages() {
    var list = document.getElementById('chatMessages');
    if (!list) return;
    list.innerHTML = MESSAGES.map(function(m) {
      var isSelf = m.from !== 'support';
      return '<div class="chat-msg ' + (isSelf ? 'self' : 'other') + '">' +
        (!isSelf ? '<div class="chat-av-sm">GS</div>' : '') +
        '<div class="chat-bub">' +
          '<div class="chat-txt">' + m.text.replace(/</g,'&lt;') + '</div>' +
          '<div class="chat-t">' + m.time + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    list.scrollTop = list.scrollHeight;
  }

  function open() {
    var panel = document.getElementById('chatPanel');
    if (panel) { panel.classList.add('open'); isOpen = true; }
    renderMessages();
    setTimeout(function() {
      var inp = document.getElementById('chatInput'); if (inp) inp.focus();
    }, 200);
    // Clear fab badge
    var badge = document.getElementById('chatBadge');
    if (badge) badge.style.display = 'none';
  }

  function close() {
    var panel = document.getElementById('chatPanel');
    if (panel) { panel.classList.remove('open'); isOpen = false; }
  }

  function now() { return new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}); }

  function sendMessage() {
    var inp = document.getElementById('chatInput');
    if (!inp || !inp.value.trim()) return;
    var txt = inp.value.trim();
    MESSAGES.push({ from:'user', text:txt, time:now() });
    inp.value = '';
    renderMessages();
    // Typing indicator
    var list = document.getElementById('chatMessages');
    if (list) {
      var typing = document.createElement('div');
      typing.className = 'chat-msg other chat-typing-row';
      typing.innerHTML = '<div class="chat-bub"><div class="chat-typing"><span></span><span></span><span></span></div></div>';
      list.appendChild(typing);
      list.scrollTop = list.scrollHeight;
    }
    setTimeout(function() {
      var t = document.querySelector('.chat-typing-row');
      if (t) t.remove();
      MESSAGES.push({ from:'support', text:BOT[botIdx % BOT.length], time:now() });
      botIdx++;
      renderMessages();
    }, 1200 + Math.floor(Math.random() * 800));
  }

  function quickReply(text) {
    var inp = document.getElementById('chatInput');
    if (inp) { inp.value = text; sendMessage(); }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  return { open:open, close:close, sendMessage:sendMessage, quickReply:quickReply, handleKey:handleKey };
})();
