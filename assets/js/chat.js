/* 2AM chat assistant — scripted, on-topic only, English + Italian. No AI, no outside service except
   Web3Forms (same key as the contact form) to email enquiries to info.2amweb@gmail.com. */
(function () {
  if (window.__twoamChat) return; window.__twoamChat = true;

  var KEY = '5b3b94cc-21f1-4868-b488-72d643256924';
  var MAIL = 'info.2amweb@gmail.com';

  var TEXT = {
    en: {
      price: "Every business is different, so we give each one a simple, clear quote — no hidden extras. Tell me a little about your business and Safi & Vero will send you a price within a day.",
      time: "One-page sites move fast. It mostly depends on how quickly we get your photos and details. We'll give you a clear timeline after our first chat.",
      included: "Every 2AM site includes a custom one-page design, your own domain and hosting, HTTPS, a phone-first layout, Google setup, maps & opening hours, WhatsApp / call / booking buttons, and your reviews. We can also handle updates later.",
      process: "It's four steps: 1) a quick chat about your business, 2) we design your page and send a preview link, 3) you tell us what to change, 4) we put it live on your own domain.",
      where: "2AM is based in Malta. We build sites for small businesses all over Malta and Gozo, and work remotely with businesses in Italy and across Europe.",
      clients: "Yes, we'd love to help! We build sites for cafés, restaurants, salons, barbers, shops and other small businesses.",
      tech: "You don't need to know anything technical. We handle the design, the build, the domain and the hosting — you just tell us about your business.",
      onepage: "Most small businesses don't need a big website. One well-designed page gives customers everything they're looking for, loads quickly and is easy to keep up to date.",
      lang: "We make sites in English and Italian. You can have one or both, for locals and tourists.",
      updates: "Yes — new menu, new prices, new photos? Just send them over and we'll update your site.",
      domain: "We get you online with your own domain (like yourbusiness.com) and take care of the hosting, so there's nothing for you to set up.",
      google: "Every site is set up so you show up on Google search and Maps.",
      who: "2AM is a two-person web design studio, Safi & Vero. We make websites for small businesses in Malta, Italy and across Europe.",
      robot: "I'm an automated assistant, so I answer common questions about 2AM. For anything else, I can pass your message to Safi & Vero.",
      contact: "The best way to reach us is by email at " + MAIL + ". Or leave your details here and Safi & Vero will get back to you within a day.",
      whatsapp: "2AM doesn't have a WhatsApp chat yet. You can email " + MAIL + ", or leave your details here and we'll reply within a day. We can add a WhatsApp button to your own website.",
      ask: "Good question — that depends on what you need, so it's best answered by Safi & Vero. Shall I pass it on to them?",
      examples: "Here are some sites we've designed — I'll scroll you there.",
      hello: "Hi! I'm here to help with questions about 2AM and our websites for small businesses. What would you like to know?",
      thanks: "You're welcome! Anything else about your website?",
      off: "Sorry, I can only help with questions about 2AM and our websites for small businesses. Try one of these, or ask to talk to a person:",
      cancelled: "No problem. Anything else you'd like to know?",
      leadStart: "Great — I'll pass your details to Safi & Vero and they'll get back to you within a day. (Type \"cancel\" to stop.)",
      askName: "What's your name?",
      askBusiness: "Nice to meet you, {name}! What's your business called, and what kind of business is it?",
      askNote: "Thanks! Anything you'd like us to know? For example, what you want the site to do. Type \"no\" to skip.",
      askEmail: "Last one: what's the best email to reach you?",
      badEmail: "That email doesn't look quite right — could you check it? Or type \"cancel\" to stop.",
      sent: "All sent! ✅ Safi & Vero will email you at {email} within a day.",
      failed: "Sorry, that didn't send. Your details are still here: try again, or email us at " + MAIL + ".",
      phMsg: 'Type your message…', phName: 'Your name', phBusiness: 'Business name and type', phNote: 'Your message (or "no")', phEmail: 'you@example.com',
      cPrice: 'How much does it cost?', cTime: 'How long does it take?', cIncluded: "What's included?", cExamples: 'See examples', cLead: 'Talk to a person', cQuote: 'Get a quote', cAsk: 'Yes, pass it on', cDetails: 'Leave my details', cRetry: 'Try again'
    },
    it: {
      price: "Ogni attività è diversa, quindi prepariamo un preventivo semplice e chiaro, senza costi nascosti. Raccontaci qualcosa della tua attività e Safi & Vero ti manderanno un prezzo entro un giorno.",
      time: "I siti di una pagina sono veloci da realizzare. Dipende soprattutto da quanto presto riceviamo le tue foto e informazioni. Ti daremo tempi chiari dopo la prima chiacchierata.",
      included: "Ogni sito 2AM include un design su misura di una pagina, dominio e hosting, HTTPS, un layout pensato per il telefono, la configurazione su Google, mappa e orari, pulsanti WhatsApp / chiamata / prenotazione e le tue recensioni. Possiamo occuparci anche degli aggiornamenti.",
      process: "Sono quattro passi: 1) una breve chiacchierata sulla tua attività, 2) disegniamo la pagina e ti mandiamo un'anteprima, 3) ci dici cosa cambiare, 4) la mettiamo online sul tuo dominio.",
      where: "2AM ha sede a Malta. Creiamo siti per piccole attività a Malta e Gozo e lavoriamo a distanza con attività in Italia e in tutta Europa.",
      clients: "Sì, volentieri! Creiamo siti per bar, ristoranti, saloni, barbieri, negozi e altre piccole attività.",
      tech: "Non serve sapere nulla di tecnico. Pensiamo noi a design, realizzazione, dominio e hosting: tu ci racconti la tua attività.",
      onepage: "Alla maggior parte delle piccole attività non serve un sito grande. Una pagina ben fatta dà ai clienti tutto quello che cercano, si carica in fretta ed è facile da aggiornare.",
      lang: "Creiamo siti in italiano e in inglese. Puoi scegliere una lingua o averle entrambe.",
      updates: "Sì! Nuovo menù, nuovi prezzi, nuove foto? Mandaceli e aggiorniamo il sito.",
      domain: "Ti mettiamo online con il tuo dominio (come latuaattivita.com) e pensiamo noi all'hosting: non devi configurare nulla.",
      google: "Ogni sito è configurato per comparire su Google e su Maps.",
      who: "2AM è uno studio di web design di due persone, Safi & Vero. Creiamo siti per piccole attività a Malta, in Italia e in tutta Europa.",
      robot: "Sono un assistente automatico e rispondo alle domande più comuni su 2AM. Per il resto posso passare il tuo messaggio a Safi & Vero.",
      contact: "Il modo migliore per contattarci è l'email " + MAIL + ". Oppure lascia qui i tuoi dati e Safi & Vero ti risponderanno entro un giorno.",
      whatsapp: "2AM non ha ancora una chat WhatsApp. Puoi scrivere a " + MAIL + " o lasciare qui i tuoi dati: ti rispondiamo entro un giorno. Sul tuo sito possiamo aggiungere un pulsante WhatsApp.",
      ask: "Bella domanda: dipende da cosa ti serve, quindi è meglio che rispondano Safi & Vero. Vuoi che la passi a loro?",
      examples: "Ecco alcuni siti che abbiamo disegnato: ti ci porto.",
      hello: "Ciao! Rispondo alle domande su 2AM e sui nostri siti per piccole attività. Cosa vuoi sapere?",
      thanks: "Prego! Altre domande sul tuo sito?",
      off: "Mi dispiace, posso rispondere solo a domande su 2AM e sui nostri siti per piccole attività. Prova una di queste, o chiedi di parlare con una persona:",
      cancelled: "Nessun problema. Vuoi sapere altro?",
      leadStart: "Perfetto: passo i tuoi dati a Safi & Vero, che ti risponderanno entro un giorno. (Scrivi \"annulla\" per fermarti.)",
      askName: "Come ti chiami?",
      askBusiness: "Piacere, {name}! Come si chiama la tua attività e di che tipo è?",
      askNote: "Grazie! C'è qualcosa che vuoi dirci? Per esempio, a cosa ti serve il sito. Scrivi \"no\" per saltare.",
      askEmail: "Ultima cosa: a quale email possiamo risponderti?",
      badEmail: "Questa email non sembra corretta: puoi controllarla? Oppure scrivi \"annulla\" per fermarti.",
      sent: "Inviato! ✅ Safi & Vero ti scriveranno a {email} entro un giorno.",
      failed: "Mi dispiace, l'invio non è riuscito. I tuoi dati sono ancora qui: riprova, oppure scrivi a " + MAIL + ".",
      phMsg: 'Scrivi un messaggio…', phName: 'Il tuo nome', phBusiness: 'Nome e tipo di attività', phNote: 'Il tuo messaggio (o "no")', phEmail: 'tu@esempio.it',
      cPrice: 'Quanto costa?', cTime: 'Quanto tempo ci vuole?', cIncluded: "Cosa è incluso?", cExamples: 'Vedi esempi', cLead: 'Parla con una persona', cQuote: 'Chiedi un preventivo', cAsk: 'Sì, passala a loro', cDetails: 'Lascia i miei dati', cRetry: 'Riprova'
    }
  };

  /* ---- understanding the question ----
     STRONG rules are specific enough to answer on their own.
     WEAK rules use everyday words ("how much", "when", "change"), so they only count if the
     message mentions a website, or every word in it is one we know (VOCAB). That is what stops
     "how much is a flight to rome" from getting the website price answer. */
  var BIZ = '(restaurants?|cafes?|coffee shops?|bars?|pubs?|hotels?|salons?|barbers?|barbershops?|shops?|stores?|boutiques?|gyms?|bakery|bakeries|small business(es)?|business(es)?|companies|freelancers?|ristorant[ei]|negoz[io]+|salon[ei]|parrucchier[ei]|barbier[ei]|attivita|aziend[ae]|palestr[ae]|panettier[ei])';
  var SITE = /\b(web ?sites?|sites?|web ?pages?|landing pages?|web design|2am|sito|siti|pagina web)\b/;

  var STRONG = [
    [/\b(whats ?app|wapp)\b(?=.*\b(button|website|site|page|sito|pulsante)\b)|\b(button|pulsante)\b.*\bwhats ?app\b/, 'included'],
    [/\b(whats ?app|wapp)\b/, 'whatsapp'],
    [/\b(your|2am'?s?|a) (phone|telephone|mobile|contact)( number| details| info)?\b|\b(your|2am'?s?) (number|e-?mail)\b|\b(can|could) i (call|phone|ring|e-?mail) you\b|\bhow (can|do) i (contact|reach|call) you\b|\b(vostro|tuo) (numero|telefono|email)\b|\bnumero di telefono\b|\bcome (vi|ti) (contatto|posso contattare)\b/, 'contact'],
    [/\b(talk|speak|chat) (to|with) (a |an )?(real |actual )?(person|human|someone|somebody|you|safi|vero)\b|^(a )?(real )?(person|human)( please)?$|\bcall me\b|\bget started\b|\bhire you\b|\b(parlare|parlo) con (una persona|qualcuno|voi|safi|vero)\b/, 'lead'],
    [/\b(are you|r u|is this) (a |an )?(real|human|person|robot|bot|ai|chat ?bot|automated)\b|\b(sei|e) un (robot|bot)\b/, 'robot'],
    [/^(so )?(who|what) (are|r) (you|u|you guys)$|\bwho (is|are|runs|owns|made|is behind) (2am|safi|vero)\b|\bwhat is 2am\b|\babout (you|2am|your (studio|team|company))\b|\bchi siete\b|\bchi sei\b|\bcos'?e 2am\b/, 'who'],
    [/\b(online|web|e-?commerce) ?(shops?|stores?)\b|\be-?commerce\b|\b(sell|selling) online\b|\bnegoz[io]+ online\b|\bvendere online\b/, 'ask'],
    [/\b(do|can|could|will|would) (you|u|2am)\b.*\b(logos?|branding|business cards?|menus? design|social media|instagram|photos? for|photography|apps?)\b|\b(need|want) a (new )?logo\b|\b(fate|potete fare|create)\b.*\b(logo|loghi|app|social)\b/, 'ask'],
    [/\b(redesign|re-design|redo|revamp|rebuild|refresh|modernise|modernize|improve|fix)\b.*\b(web ?site|site|page)\b|\b(rifare|rinnovare|sistemare|migliorare)\b.*\bsito\b/, 'ask'],
    [new RegExp("\\b(do|can|could|would) (you|u|2am) (guys )?(also )?(work|build|make|design|create|do|help)\\b.*\\b" + BIZ + "\\b"), 'clients'],
    [new RegExp("\\b(lavorate|create|fate|aiutate)\\b.*\\b" + BIZ + "\\b"), 'clients'],
    [/\b(do|can|could|would) (you|u|2am) (guys )?(also )?(work|build|make|design|create|do)\b.*\b(web ?sites?|sites?|pages?) for\b|\b(fate|create)\b.*\bsiti per\b/, 'clients'],
    [/\b(see|show me|view|look at) (some |any |your |examples? of )*(work|portfolio|projects|examples?|sites|websites)\b|\byour (work|portfolio|projects|previous work)\b|^(some )?(examples?|portfolio|esempi)( please)?$|\b(vostri|tuoi) (lavori|esempi|progetti)\b|\b(vedere|vedi) .*\b(lavori|esempi|siti)\b/, 'examples'],
    [/\b(i|we)('d| would)? (want|need|like|am looking for|are looking for|'m looking for)\b.*\b(web ?site|site|page)\b|\b(vorrei|voglio|mi serve|cerco)\b.*\b(sito|preventivo)\b/, 'lead']
  ];

  var WEAK = [
    [/\b(languages|lingue)\b/, 'lang'],
    [/\bquanto (tempo|ci vuole|ci mette)|\bin quanto\b|\bquando (e|sara) pronto\b|\bhow (long|fast|soon|quick|quickly|many (days|weeks))\b|\bwhen (can|will|would|could)\b|\b(timeline|deadline|turnaround|timeframe|tempi)\b/, 'time'],
    [/\b(prices?|pricing|costs?|how much|cheap|expensive|discounts?|extra|free|deposit|sconto|sconti|gratis|budget|pay|payment|fees?|charge|rates?|monthly|quanto|costa|costi|costo|prezz[io]|pagare|pagamento)\b|€/, 'price'],
    [/\b(quote|contact|interested|start|book a call|preventivo|contattare|contatto|interessat[oa])\b/, 'lead'],
    [/\b(included?|includes|features?|services?|offer|package|what do i get|inclus[oi]|include|servizi|offrite)\b/, 'included'],
    [/\b(process|steps|how does (it|this) work|how it works|how do you work|come funziona|come lavorate|passi)\b/, 'process'],
    [/\b(examples?|portfolio|samples?|demo|esempi)\b/, 'examples'],
    [/\b(malta|gozo|italy|italia|europe|europa|germany|france|spain|uk|where|based|located|location|remote|remotely|abroad|dove)\b/, 'where'],
    [/\b(technical|tech|code|coding|skills?|difficult|hard|tecnic[oi]|difficile)\b/, 'tech'],
    [/\b(one|1|single|more|multiple|two|many) ?-?pages?\b|\b(una|piu|una sola) pagin[ae]\b/, 'onepage'],
    [/\b(languages?|english|italian|maltese|translat(e|ion)|lingu[ae]|italiano|inglese|maltese)\b/, 'lang'],
    [/\b(updates?|changes?|edit|maintain|maintenance|menu|aggiorna(re|menti|te)?|modific(a|he|are)|cambiare)\b/, 'updates'],
    [/\b(domain|hosting|hosted|url|dominio)\b/, 'domain'],
    [/\b(google|seo|search engines?|maps)\b/, 'google'],
    [/\b(booking|bookings|reservations?|appointments?|buttons?|prenotazion[ei]|pulsant[ei])\b/, 'included'],
    [/^(hi|hiya|hello|hey|yo|ciao|salve|bongu|buongiorno|buonasera|good (morning|afternoon|evening))\b/, 'hello'],
    [/\b(thanks?|thank you|grazzi|grazie|ok|okay|great|cool|perfect|perfetto)\b/, 'thanks']
  ];

  var VOCAB = {};
  ('put online internet extra discount discounts free deposit customers clients company team shop cafe restaurant bar salon mobile phones look looks open live launch keep give sconto sconti gratis attivita a an the is are was be it its it\'s this that these there i i\'d i\'m im me my mine we our us you u your yours do does did can could will would should have has get got to for from of in on at with by and or if so what what\'s whats how when where which who why much many long fast soon quick quickly take takes make makes made making build building design work works working offer include included includes includes including feature features service services package process step steps price prices pricing cost costs cheap expensive budget pay payment payments fee fees charge rate rates month monthly year yearly per upfront day days week weeks time timeline deadline turnaround timeframe ready done finish finished start started quote contact interested call book example examples portfolio sample samples demo malta gozo italy europe germany france spain uk based located location remote remotely abroad technical tech code coding skill skills difficult hard need know anything want like one 1 single two more multiple page pages language languages english italian maltese translate translation speak update updates change changes edit maintain maintenance menu photo photos later after new domain hosting hosted url own google seo search engine engines maps show up booking bookings reservation reservations appointment appointments button buttons hi hiya hello hey yo good morning afternoon evening thanks thank ok okay great cool perfect very please just also any some all about tell business right now yes no guys euro euros € ' +
   'quanto quanti costa costano costo costi prezzo prezzi pagare pagamento mese mensile anno tempo tempi ci vuole mette quando sara pronto pronta preventivo contattare contatto interessato interessata incluso inclusi cosa cos\'e servizi offrite come funziona lavorate lavori passi esempi italia europa dove siete avete fate posso potete puoi si tecnico tecnici difficile una un uno il lo la le gli i di da del della per con che e o in a al su non mi ti vi piu sola pagina pagine quali quale parlate lingua lingue italiano inglese aggiornare aggiornate aggiornamenti modifica modifiche modificare cambiare dominio prenotazione prenotazioni pulsante pulsanti ciao salve bongu buongiorno buonasera grazie grazzi perfetto vorrei sapere solo anche foto nuovo nuovi nuove mio mia tuo vostro').split(' ').forEach(function (w) { VOCAB[w] = 1; });

  function norm(t) {
    return t.toLowerCase().replace(/[’‘`]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[?!.,;:"()]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function topicFor(text) {
    var n = norm(text), i;
    for (i = 0; i < STRONG.length; i++) if (STRONG[i][0].test(n)) return STRONG[i][1];
    var onTopic = SITE.test(n) || n.split(' ').every(function (w) { return VOCAB[w]; });
    if (!onTopic) return null;
    for (i = 0; i < WEAK.length; i++) if (WEAK[i][0].test(n)) return WEAK[i][1];
    // A question to us about a website that we have no written answer for: offer to pass it on.
    return SITE.test(n) && /\b(you|your|my|our|we|i|mio|nostro|potete|fate|avete|posso|vostr[oi])\b/.test(n) ? 'ask' : null;
  }

  var IT = /^(quanto|quanti|costa|costano|costo|prezzo|prezzi|sito|siti|ciao|salve|buongiorno|buonasera|grazie|vorrei|voglio|avete|fate|siete|sei|posso|potete|puoi|dove|quando|chi|cosa|cos'e|lavorate|parlare|parlo|tempo|vuole|serve|il|lo|gli|di|del|della|una|un|per|con|che|sono|mi|vostri|vostro|preventivo|esempi|funziona|negozio|ristorante|ristoranti|attivita|italiano|inglese|rifare|perche)$/;
  var EN = /^(the|is|are|do|does|you|your|how|what|can|my|i|want|need|where|when|who|much|long|website|websites|with|for|to|it|of|hello|hi|hey|thanks|have|work|make)$/;
  function langOf(text, current) {
    var it = 0, en = 0;
    norm(text).split(' ').forEach(function (w) { if (IT.test(w)) it++; if (EN.test(w)) en++; });
    return it > en ? 'it' : en > it ? 'en' : current;
  }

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
  var started = false, lang = 'en', lastText = '';
  var lead = null; // {name, business, note, email, step}

  var EMAIL = /[^\s@<>(),;:]+@[^\s@<>(),;:]+\.[a-z]{2,}/i, PHONE = /\+?\d[\d\s\-()]{6,}\d/;
  var NAME = /^\s*(?:hi|hello|hey|ciao)?[\s,!.]*(?:my name is|my name's|i am|i'm|this is|mi chiamo|sono)\s+/i;

  function T(k, v) { return TEXT[lang][k].replace(/\{(\w+)\}/g, function (_, x) { return v[x]; }); }
  function scroll() { body.scrollTop = body.scrollHeight; }
  function msg(text, who) { var d = document.createElement('div'); d.className = 'tc-m ' + who; d.textContent = text; body.appendChild(d); scroll(); return d; }
  function clearChips() { body.querySelectorAll('.tc-q').forEach(function (q) { q.remove(); }); }
  function chips(list) { // [[label key, topic or function], …]
    clearChips();
    var q = document.createElement('div'); q.className = 'tc-q';
    list.forEach(function (c) {
      var b = document.createElement('button'), label = T(c[0]); b.type = 'button'; b.textContent = label;
      b.onclick = function () { clearChips(); msg(label, 'me'); typeof c[1] === 'function' ? c[1]() : reply(c[1]); };
      q.appendChild(b);
    });
    body.appendChild(q); scroll();
  }
  function dots() {
    var t = document.createElement('div'); t.className = 'tc-m bot tc-dots'; t.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(t); scroll(); return t;
  }
  function bot(text, then) { var t = dots(); setTimeout(function () { t.remove(); msg(text, 'bot'); if (then) then(); }, 550); }
  function more() { if (!lead) chips([['cPrice', 'price'], ['cTime', 'time'], ['cIncluded', 'included'], ['cExamples', 'examples'], ['cLead', 'lead']]); }

  function reply(topic) {
    var question = lastText;
    if (topic === 'lead') return startLead({});
    if (topic === 'examples') {
      return bot(T('examples'), function () {
        var w = document.getElementById('work'); if (w) { close(); w.scrollIntoView({ behavior: 'smooth' }); }
        more();
      });
    }
    if (topic === 'price') return bot(T('price'), function () { chips([['cQuote', 'lead'], ['cIncluded', 'included'], ['cTime', 'time']]); });
    if (topic === 'ask') return bot(T('ask'), function () { chips([['cAsk', function () { startLead({ note: question }); }], ['cIncluded', 'included'], ['cExamples', 'examples']]); });
    if (/^(contact|whatsapp|robot|clients)$/.test(topic)) return bot(T(topic), function () { chips([['cDetails', 'lead'], ['cPrice', 'price'], ['cIncluded', 'included']]); });
    bot(T(topic && TEXT.en[topic] ? topic : 'off'), more);
  }

  /* ---- collecting details. Email is asked last and sends straight away, so nobody
     can leave a complete set of details that never gets sent. ---- */
  function startLead(known) { lead = known; nextStep(T('leadStart') + '\n\n'); }
  function nextStep(prefix) {
    prefix = prefix || '';
    var ask = function (step, ph, q, v) { lead.step = step; input.placeholder = T(ph); input.inputMode = step === 'email' ? 'email' : 'text'; bot(prefix + T(q, v)); };
    if (!lead.name) return ask('name', 'phName', 'askName');
    if (!lead.business) return ask('business', 'phBusiness', 'askBusiness', { name: lead.name.split(' ')[0] });
    if (!lead.note) return ask('note', 'phNote', 'askNote');
    if (!lead.email) return ask('email', 'phEmail', 'askEmail');
    var data = lead; endLead(); send(data);
  }
  function endLead() { lead = null; input.placeholder = T('phMsg'); input.inputMode = 'text'; }

  function leadStep(text) {
    if (/^(cancel|stop|no thanks|back|annulla|basta|indietro)[.!]?$/i.test(text)) { endLead(); return bot(T('cancelled'), more); }
    if (lead.step === 'email') {
      var m = text.match(EMAIL); if (!m) return bot(T('badEmail'));
      lead.email = m[0].replace(/\.+$/, '');
    } else if (lead.step === 'name') lead.name = (text.replace(NAME, '').trim() || text).slice(0, 80);
    else if (lead.step === 'business') lead.business = text.slice(0, 200);
    else lead.note = /^(no|nope|nothing|skip|niente|salta|-)[.!]?$/i.test(text) ? '-' : text.slice(0, 500);
    nextStep();
  }

  // Someone types their email or phone number without being asked: keep the whole message and ask for the rest.
  function detailsIn(text) {
    var e = text.match(EMAIL); if (!e && !PHONE.test(text)) return null;
    var known = { note: text.slice(0, 500) };
    if (e) known.email = e[0].replace(/\.+$/, '');
    var n = text.match(/(?:my name is|my name's|mi chiamo)\s+([^\s,.;]+(?:\s+[A-ZÀ-Ý][^\s,.;]+)?)/i);
    if (n) known.name = n[1].slice(0, 80);
    return known;
  }

  function send(data) {
    var t = dots(); input.disabled = true;
    var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, 20000);
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: ctl.signal,
      body: JSON.stringify({
        access_key: KEY, subject: 'New chat enquiry — ' + data.business, from_name: '2AM website chat', replyto: data.email,
        Name: data.name, Email: data.email, Business: data.business, Message: data.note,
        Language: lang === 'it' ? 'Italian' : 'English', Source: 'Website chat assistant'
      })
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw 0; }); })
      .then(function () { t.remove(); msg(T('sent', data), 'bot'); more(); })
      .catch(function () { t.remove(); msg(T('failed'), 'bot'); chips([['cRetry', function () { send(data); }]]); })
      .finally(function () { clearTimeout(timer); input.disabled = false; });
  }

  form.noValidate = true;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim(); if (!text || input.disabled) return;
    input.value = ''; clearChips(); msg(text, 'me');
    if (lead) return leadStep(text);
    lang = langOf(text, lang); input.placeholder = T('phMsg'); lastText = text;
    var known = detailsIn(text); if (known) return startLead(known);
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
