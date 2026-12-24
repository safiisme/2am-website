/* 2AM chat assistant — scripted, on-topic only. No AI, no outside service except
   Web3Forms (same key as the contact form) to email enquiries to info.2amweb@gmail.com. */
(function () {
  if (window.__twoamChat) return; window.__twoamChat = true;

  var KEY = '5b3b94cc-21f1-4868-b488-72d643256924';

  var A = {
    price: "Every business is different, so we give each one a simple, clear quote — no hidden extras. Tell me a little about your business and Safi & Vero will send you a price within a day.",
    time: "One-page sites move fast. It mostly depends on how quickly we get your photos and details. We'll give you a clear timeline after our first chat.",
    included: "Every 2AM site includes a custom one-page design, your own domain and hosting, HTTPS, a phone-first layout, Google setup, maps & opening hours, WhatsApp / call / booking buttons, and your reviews. We can also handle updates later.",
    process: "It's four steps: 1) a quick chat about your business, 2) we design your page and send a preview link, 3) you tell us what to change, 4) we put it live on your own domain.",
    where: "2AM is based in Malta. We build sites for cafés, restaurants, salons, barbers, shops and other small businesses all over Malta and Gozo, and work remotely with businesses in Italy and across Europe.",
    tech: "You don't need to know anything technical. We handle the design, the build, the domain and the hosting — you just tell us about your business.",
    onepage: "Most small businesses don't need a big website. One well-designed page gives customers everything they're looking for, loads quickly and is easy to keep up to date.",
    lang: "Your site can be in English, Italian or Maltese — or more than one, for locals and tourists.",
    updates: "Yes — new menu, new prices, new photos? Just send them over and we'll update your site.",
    domain: "We get you online with your own domain (like yourbusiness.com) and take care of the hosting, so there's nothing for you to set up.",
    google: "Every site is set up so you show up on Google search and Maps.",
    hello: "Hi! I'm here to help with questions about 2AM and our websites for small businesses. What would you like to know?",
    thanks: "You're welcome! Anything else about your website?",
    off: "Sorry, I can only help with questions about 2AM and our websites for small businesses. Try one of these, or ask to talk to a person:"
  };

  // keyword → topic. Checked in order; first match wins.
  var RULES = [
    [/\b(human|person|someone|real|talk|speak to|speak with|call me|contact|email|reach|quote|start|hire|book|get started|interested|want a (web)?site)\b/i, 'lead'],
    [/(price|cost|how much|€|\beuros?\b|cheap|expensive|budget|pay|fee|charge|quanto|prezzo)/i, 'price'],
    [/(how long|time|timeline|fast|quick|when|days|weeks|deadline|ready)/i, 'time'],
    [/(include|what do (i|you) get|feature|services?|do you offer|package)/i, 'included'],
    [/(process|steps|how does it work|how it works|how do you work)/i, 'process'],
    [/(example|portfolio|your work|see work|previous|sample|show me|demo|preview)/i, 'examples'],
    [/(malta|gozo|italy|europe|where|location|based|country|remote|abroad)/i, 'where'],
    [/(technical|tech|code|coding|skills?|difficult|hard)/i, 'tech'],
    [/(one page|one-page|single page|only one|more pages|multi)/i, 'onepage'],
    [/(language|english|italian|maltese|translate)/i, 'lang'],
    [/(update|change|edit|maintain|maintenance|care|menu)/i, 'updates'],
    [/(domain|hosting|host|server|\.com|url)/i, 'domain'],
    [/(google|seo|search|maps|rank)/i, 'google'],
    [/(whatsapp|booking|reservation|appointment|button)/i, 'included'],
    [/^\s*(hi|hello|hey|ciao|bongu|good (morning|afternoon|evening)|yo)\b/i, 'hello'],
    [/(thank|thanks|grazzi|grazie|ok|okay|great|cool)\b/i, 'thanks']
  ];

  var CHIPS = [['How much does it cost?', 'price'], ['How long does it take?', 'time'], ["What's included?", 'included'], ['See examples', 'examples'], ['Talk to a person', 'lead']];

  var css = '' +
    '#tc{position:fixed;right:22px;bottom:22px;z-index:150;font-family:Inter,system-ui,sans-serif;font-size:14px}' +
    '#tc *{box-sizing:border-box}' +
    '#tc .tc-fab{display:grid;place-items:center;margin-left:auto;width:60px;height:60px;border:0;border-radius:50%;cursor:pointer;color:#fff;background:linear-gradient(135deg,#3b2ba8,#6d56ff);box-shadow:0 10px 30px rgba(90,66,230,.55);transition:transform .2s}' +
    '#tc .tc-fab:hover{transform:scale(1.06)}#tc .tc-fab svg{width:27px;height:27px}' +
    '#tc .tc-p{position:absolute;right:0;bottom:74px;width:350px;max-height:min(560px,calc(100vh - 120px));display:flex;flex-direction:column;background:rgba(14,11,38,.97);border:1px solid rgba(180,166,255,.25);border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,.55);overflow:hidden;transform-origin:bottom right;transition:opacity .2s,transform .2s}' +
    '#tc .tc-p[hidden]{display:flex;opacity:0;transform:scale(.92);pointer-events:none;visibility:hidden}' +
    '#tc .tc-h{display:flex;align-items:center;gap:10px;padding:14px 16px;background:linear-gradient(135deg,#3b2ba8,#5a42e6)}' +
    '#tc .tc-av{width:36px;height:36px;border-radius:50%;background:url(assets/2am-logo.jpg) center/cover;border:1px solid rgba(255,255,255,.4);flex:none}' +
    '#tc .tc-t{color:#fff;font-weight:600;font-size:15px}#tc .tc-s{color:#d8d2ff;font-size:12px}' +
    '#tc .tc-s:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#4ade80;margin-right:6px}' +
    '#tc .tc-x{margin-left:auto;background:none;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;opacity:.8;padding:4px 6px}' +
    '#tc .tc-b{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;line-height:1.45}' +
    '#tc .tc-m{max-width:84%;padding:10px 13px;border-radius:16px;white-space:pre-line;animation:tcIn .25s ease}' +
    '#tc .bot{background:rgba(255,255,255,.08);color:#ece9ff;border-bottom-left-radius:5px}' +
    '#tc .me{background:#5a42e6;color:#fff;align-self:flex-end;border-bottom-right-radius:5px}' +
    '#tc .tc-q{display:flex;flex-wrap:wrap;gap:7px}' +
    '#tc .tc-q button{border:1px solid rgba(180,166,255,.4);background:none;color:#cfc6ff;border-radius:999px;padding:6px 11px;font:inherit;font-size:12.5px;cursor:pointer}' +
    '#tc .tc-q button:hover{background:rgba(180,166,255,.12)}' +
    '#tc form{display:flex;flex-direction:row;align-items:stretch;flex-wrap:nowrap;gap:8px;margin:0;padding:12px;border-top:1px solid rgba(180,166,255,.15)}' +
    '#tc input{flex:1;width:auto;min-width:0;margin:0;background:rgba(255,255,255,.05);border:1px solid transparent;border-radius:12px;padding:10px 12px;color:#ece9ff;font:inherit;font-size:16px;outline:none}' +
    '#tc input:focus{border-color:rgba(180,166,255,.45)}#tc input::placeholder{color:#8f86b0}' +
    '#tc .tc-send{flex:none;width:42px;height:42px;padding:0;margin:0;border:0;border-radius:12px;background:#5a42e6;color:#fff;cursor:pointer;display:grid;place-items:center}' +
    '#tc .tc-dots span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#cfc6ff;animation:tcDot 1s infinite}' +
    '#tc .tc-dots span:nth-child(2){animation-delay:.15s}#tc .tc-dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes tcIn{from{opacity:0;transform:translateY(6px)}}@keyframes tcDot{50%{opacity:.25}}' +
    '@media (max-width:520px){#tc{right:14px;bottom:14px}#tc .tc-p{position:fixed;left:10px;right:10px;bottom:84px;width:auto}}';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var root = document.createElement('div'); root.id = 'tc';
  root.innerHTML =
    '<div class="tc-p" role="dialog" aria-label="2AM chat assistant" hidden>' +
      '<div class="tc-h"><div class="tc-av"></div><div><div class="tc-t">2AM Assistant</div><div class="tc-s">Usually replies instantly</div></div>' +
      '<button class="tc-x" type="button" aria-label="Close chat">×</button></div>' +
      '<div class="tc-b" aria-live="polite"></div>' +
      '<form autocomplete="on"><input type="text" placeholder="Type your message…" aria-label="Your message" maxlength="500">' +
      '<button class="tc-send" type="submit" aria-label="Send"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5 21 12 3 3.5v6.6L15 12 3 13.9z"/></svg></button></form>' +
    '</div>' +
    '<button class="tc-fab" type="button" aria-label="Open chat"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 2.9 6.2-.2 1.4-.8 2.7-1.7 3.7 2 0 3.8-.7 5.1-1.7 1.2.4 2.4.6 3.7.6 5.5 0 10-3.9 10-8.8S17.5 3 12 3z"/></svg></button>';
  document.body.appendChild(root);

  var panel = root.querySelector('.tc-p'), body = root.querySelector('.tc-b'), form = root.querySelector('form'),
      input = root.querySelector('input'), fab = root.querySelector('.tc-fab');
  var started = false, lead = null; // lead = {step, name, business, email}

  function scroll() { body.scrollTop = body.scrollHeight; }
  function msg(text, who) { var d = document.createElement('div'); d.className = 'tc-m ' + who; d.textContent = text; body.appendChild(d); scroll(); return d; }
  function chips(list) {
    var q = document.createElement('div'); q.className = 'tc-q';
    list.forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c[0];
      b.onclick = function () { q.remove(); msg(c[0], 'me'); reply(c[1]); };
      q.appendChild(b);
    });
    body.appendChild(q); scroll();
  }
  function bot(text, then) {
    var t = document.createElement('div'); t.className = 'tc-m bot tc-dots'; t.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(t); scroll();
    setTimeout(function () { t.remove(); msg(text, 'bot'); if (then) then(); }, 550);
  }
  function more() { chips(CHIPS); }

  function reply(topic) {
    if (topic === 'lead') return startLead();
    if (topic === 'examples') {
      return bot("Here are some sites we've designed — I'll scroll you there.", function () {
        var w = document.getElementById('work'); if (w) { close(); w.scrollIntoView({ behavior: 'smooth' }); }
      });
    }
    if (topic === 'price') return bot(A.price, function () { chips([['Get a quote', 'lead'], ["What's included?", 'included'], ['How long does it take?', 'time']]); });
    if (A[topic]) return bot(A[topic], more);
    bot(A.off, more);
  }

  function startLead() {
    lead = { step: 'name' };
    bot("Great — I'll pass your details to Safi & Vero and they'll get back to you within a day.\n\nFirst, what's your name?");
    input.placeholder = 'Your name'; input.type = 'text';
  }

  function leadStep(text) {
    if (/^(cancel|stop|no thanks|back)$/i.test(text)) { lead = null; input.placeholder = 'Type your message…'; input.type = 'text'; return bot("No problem. Anything else you'd like to know?", more); }
    if (lead.step === 'name') {
      lead.name = text.slice(0, 80); lead.step = 'business';
      input.placeholder = 'Business name and type';
      return bot('Nice to meet you, ' + lead.name.split(' ')[0] + "! What's your business called, and what kind of business is it?");
    }
    if (lead.step === 'business') {
      lead.business = text.slice(0, 200); lead.step = 'email';
      input.placeholder = 'you@example.com'; input.type = 'email';
      return bot("Thanks! What's the best email to reach you?");
    }
    if (lead.step === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) return bot("That email doesn't look quite right — could you check it?");
      lead.email = text; lead.step = 'message';
      input.placeholder = 'Anything else? (or type "no")'; input.type = 'text';
      return bot("Last one: anything you'd like us to know? For example, what you want the site to do. Type \"no\" to skip.");
    }
    if (lead.step === 'message') {
      var note = /^(no|nope|nothing|skip|-)$/i.test(text) ? '-' : text.slice(0, 500);
      var data = lead; lead = null; input.placeholder = 'Type your message…'; input.disabled = true;
      var t = document.createElement('div'); t.className = 'tc-m bot tc-dots'; t.innerHTML = '<span></span><span></span><span></span>'; body.appendChild(t); scroll();
      fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: KEY, subject: 'New chat enquiry — ' + data.business, from_name: '2AM website chat', replyto: data.email,
          Name: data.name, Email: data.email, Business: data.business, Message: note, Source: 'Website chat assistant'
        })
      }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw 0; }); })
        .then(function () { t.remove(); msg('All sent! ✅ Safi & Vero will email you at ' + data.email + ' within a day.', 'bot'); more(); })
        .catch(function () { t.remove(); msg("Sorry, that didn't send. Please email us at info.2amweb@gmail.com or use the contact form on this page.", 'bot'); })
        .finally(function () { input.disabled = false; });
      return;
    }
  }

  function topicFor(text) { for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(text)) return RULES[i][1]; return null; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim(); if (!text) return;
    input.value = ''; body.querySelectorAll('.tc-q').forEach(function (q) { q.remove(); }); msg(text, 'me');
    if (lead) return leadStep(text);
    reply(topicFor(text));
  });

  function open() {
    panel.hidden = false; fab.setAttribute('aria-label', 'Close chat');
    if (!started) { started = true; bot("Hi! 👋 I'm the 2AM assistant. Looking for a website for your business?", more); }
    setTimeout(function () { if (matchMedia('(min-width:521px)').matches) input.focus(); }, 200);
  }
  function close() { panel.hidden = true; fab.setAttribute('aria-label', 'Open chat'); }
  fab.onclick = function () { panel.hidden ? open() : close(); };
  root.querySelector('.tc-x').onclick = close;
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) close(); });
})();
