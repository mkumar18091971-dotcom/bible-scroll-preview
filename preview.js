const books = [{"code":"GEN","name":"ஆதியாகமம்","verses":[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26]},{"code":"EXO","name":"யாத்திராகமம்","verses":[22,25,22,31,23,30,25,32,35,29,10,51,22,31,27,36,16,27,25,26,36,31,33,18,40,37,21,43,46,38,18,35,23,35,35,38,29,31,43,38]},{"code":"LEV","name":"லேவியராகமம்","verses":[17,16,17,35,19,30,38,36,24,20,47,8,59,57,33,34,16,30,37,27,24,33,44,23,55,46,34]},{"code":"NUM","name":"எண்ணாகமம்","verses":[54,34,51,49,31,27,89,26,23,36,35,16,33,45,41,50,13,32,22,29,35,41,30,25,18,65,23,31,40,16,54,42,56,29,34,13]},{"code":"DEU","name":"உபாகமம்","verses":[46,37,29,49,33,25,26,20,29,22,32,32,18,29,23,22,20,22,21,20,23,30,25,22,19,19,26,68,29,20,30,52,29,12]},{"code":"JOS","name":"யோசுவா","verses":[18,24,17,24,15,27,26,35,27,43,23,24,33,15,63,10,18,28,51,9,45,34,16,33]},{"code":"JDG","name":"நியாயாதிபதிகள்","verses":[36,23,31,24,31,40,25,35,57,18,40,15,25,20,20,31,13,31,30,48,25]},{"code":"RUT","name":"ரூத்","verses":[22,23,18,22]},{"code":"1SA","name":"1 சாமுவேல்","verses":[28,36,21,22,12,21,17,22,27,27,15,25,23,52,35,23,58,30,24,42,15,23,29,22,44,25,12,25,11,31,13]},{"code":"2SA","name":"2 சாமுவேல்","verses":[27,32,39,12,25,23,29,18,13,19,27,31,39,33,37,23,29,33,43,26,22,51,39,25]},{"code":"1KI","name":"1 இராஜாக்கள்","verses":[53,46,28,34,18,38,51,66,28,29,43,33,34,31,34,34,24,46,21,43,29,53]},{"code":"2KI","name":"2 இராஜாக்கள்","verses":[18,25,27,44,27,33,20,29,37,36,21,21,25,29,38,20,41,37,37,21,26,20,37,20,30]},{"code":"1CH","name":"1 நாளாகமம்","verses":[54,55,24,43,26,81,40,40,44,14,47,40,14,17,29,43,27,17,19,8,30,19,32,31,31,32,34,21,30]},{"code":"2CH","name":"2 நாளாகமம்","verses":[17,18,17,22,14,42,22,18,31,19,23,16,22,15,19,14,19,34,11,37,20,12,21,27,28,23,9,27,36,27,21,33,25,33,27,23]},{"code":"EZR","name":"எஸ்றா","verses":[11,70,13,24,17,22,28,36,15,44]},{"code":"NEH","name":"நெகேமியா","verses":[11,20,32,23,19,19,73,18,38,39,36,47,31]},{"code":"EST","name":"எஸ்தர்","verses":[22,23,15,17,14,14,10,17,32,3]},{"code":"JOB","name":"யோபு","verses":[22,13,26,21,27,30,21,22,35,22,20,25,28,22,35,22,16,21,29,29,34,30,17,25,6,14,23,28,25,31,40,22,33,37,16,33,24,41,30,24,34,17]},{"code":"PSA","name":"சங்கீதம்","verses":[6,12,8,8,12,10,17,9,20,18,7,8,6,7,5,11,15,50,14,9,13,31,6,10,22,12,14,9,11,12,24,11,22,22,28,12,40,22,13,17,13,11,5,26,17,11,9,14,20,23,19,9,6,7,23,13,11,11,17,12,8,12,11,10,13,20,7,35,36,5,24,20,28,23,10,12,20,72,13,19,16,8,18,12,13,17,7,18,52,17,16,15,5,23,11,13,12,9,9,5,8,28,22,35,45,48,43,13,31,7,10,10,9,8,18,19,2,29,176,7,8,9,4,8,5,6,5,6,8,8,3,18,3,3,21,26,9,8,24,13,10,7,12,15,21,10,20,14,9,6]},{"code":"PRO","name":"நீதிமொழிகள்","verses":[33,22,35,27,23,35,27,36,18,32,31,28,25,35,33,33,28,24,29,30,31,29,35,34,28,28,27,28,27,33,31]},{"code":"ECC","name":"பிரசங்கி","verses":[18,26,22,16,20,12,29,17,18,20,10,14]},{"code":"SNG","name":"உன்னதப்பாட்டு","verses":[17,17,11,16,16,13,13,14]},{"code":"ISA","name":"ஏசாயா","verses":[31,22,26,6,30,13,25,22,21,34,16,6,22,32,9,14,14,7,25,6,17,25,18,23,12,21,13,29,24,33,9,20,24,17,10,22,38,22,8,31,29,25,28,28,25,13,15,22,26,11,23,15,12,17,13,12,21,14,21,22,11,12,19,12,25,24]},{"code":"JER","name":"எரேமியா","verses":[19,37,25,31,31,30,34,22,26,25,23,17,27,22,21,21,27,23,15,18,14,30,40,10,38,24,22,17,32,24,40,44,26,22,19,32,21,28,18,16,18,22,13,30,5,28,7,47,39,46,64,34]},{"code":"LAM","name":"புலம்பல்","verses":[22,22,66,22,22]},{"code":"EZK","name":"எசேக்கியேல்","verses":[28,10,27,17,17,14,27,18,11,22,25,28,23,23,8,63,24,32,14,49,32,31,49,27,17,21,36,26,21,26,18,32,33,31,15,38,28,23,29,49,26,20,27,31,25,24,23,35]},{"code":"DAN","name":"தானியேல்","verses":[21,49,30,37,31,28,28,27,27,21,45,13]},{"code":"HOS","name":"ஓசியா","verses":[11,23,5,19,15,11,16,14,17,15,12,14,16,9]},{"code":"JOL","name":"யோவேல்","verses":[20,32,21]},{"code":"AMO","name":"ஆமோஸ்","verses":[15,16,15,13,27,14,17,14,15]},{"code":"OBA","name":"ஒபதியா","verses":[21]},{"code":"JON","name":"யோனா","verses":[17,10,10,11]},{"code":"MIC","name":"மீகா","verses":[16,13,12,13,15,16,20]},{"code":"NAM","name":"நாகூம்","verses":[15,13,19]},{"code":"HAB","name":"ஆபகூக்","verses":[17,20,19]},{"code":"ZEP","name":"செப்பனியா","verses":[18,15,20]},{"code":"HAG","name":"ஆகாய்","verses":[15,23]},{"code":"ZEC","name":"சகரியா","verses":[21,13,10,14,11,15,14,23,17,12,17,14,9,21]},{"code":"MAL","name":"மல்கியா","verses":[14,17,18,6]},{"code":"MAT","name":"மத்தேயு","verses":[25,23,17,25,48,34,29,34,38,42,30,50,58,36,39,28,27,35,30,34,46,46,39,51,46,75,66,20]},{"code":"MRK","name":"மாற்கு","verses":[45,28,35,41,43,56,37,38,50,52,33,44,37,72,47,20]},{"code":"LUK","name":"லூக்கா","verses":[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53]},{"code":"JHN","name":"யோவான்","verses":[51,25,36,54,47,71,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25]},{"code":"ACT","name":"அப்போஸ்தலர்","verses":[26,47,26,37,42,15,60,40,43,48,30,25,52,28,41,40,34,28,41,38,40,30,35,27,27,32,44,31]},{"code":"ROM","name":"ரோமர்","verses":[32,29,31,25,21,23,25,39,33,21,36,21,14,23,33,27]},{"code":"1CO","name":"1 கொரிந்தியர்","verses":[31,16,23,21,13,20,40,13,27,33,34,31,13,40,58,24]},{"code":"2CO","name":"2 கொரிந்தியர்","verses":[24,17,18,18,21,18,16,24,15,18,33,21,14]},{"code":"GAL","name":"கலாத்தியர்","verses":[24,21,29,31,26,18]},{"code":"EPH","name":"எபேசியர்","verses":[23,22,21,32,33,24]},{"code":"PHP","name":"பிலிப்பியர்","verses":[30,30,21,23]},{"code":"COL","name":"கொலோசெயர்","verses":[29,23,25,18]},{"code":"1TH","name":"1 தெசலோனிக்கேயர்","verses":[10,20,13,18,28]},{"code":"2TH","name":"2 தெசலோனிக்கேயர்","verses":[12,17,18]},{"code":"1TI","name":"1 திமோத்தேயு","verses":[20,15,16,16,25,21]},{"code":"2TI","name":"2 திமோத்தேயு","verses":[18,26,17,22]},{"code":"TIT","name":"தீத்து","verses":[16,15,15]},{"code":"PHM","name":"பிலேமோன்","verses":[25]},{"code":"HEB","name":"எபிரெயர்","verses":[14,18,19,16,14,20,28,13,28,39,40,29,25]},{"code":"JAS","name":"யாக்கோபு","verses":[27,26,18,17,20]},{"code":"1PE","name":"1 பேதுரு","verses":[25,25,22,19,14]},{"code":"2PE","name":"2 பேதுரு","verses":[21,22,18]},{"code":"1JN","name":"1 யோவான்","verses":[10,29,24,21,21]},{"code":"2JN","name":"2 யோவான்","verses":[13]},{"code":"3JN","name":"3 யோவான்","verses":[14]},{"code":"JUD","name":"யூதா","verses":[25]},{"code":"REV","name":"வெளிப்படுத்தின விசேஷம்","verses":[20,29,22,11,14,17,17,13,21,11,19,17,18,20,8,21,18,24,21,15,27,21]}];
const $ = id => document.getElementById(id);
const bookIndex = new Map(books.map((book,index) => [book.code,index]));
const storageKey = 'surulurai.preview.bookmarks.v1';
const modes = ['ta','en','split'];
const frame = $('study');
$('save-study').hidden = true;
const readingStyles = document.createElement('style');
readingStyles.textContent = `
  body[data-study-reading] > header { display: none; }
  body[data-study-reading] #study { display: block; height: calc(100dvh - 12px); }
  body[data-study-focus] > main { padding-block-end: 0; }
  body[data-study-focus] #status:empty { display: none; }
  body[data-study-focus] > nav,
  #scroll > .controls { display: none !important; }
`;
document.head.append(readingStyles);
let readingChapter = '', readingMenu = false, readingHasScrolled = false;

function updateReadingMenu() {
  const reading = page === 'scroll' && Boolean(readingChapter);
  const focused = reading && !readingMenu;
  document.body.toggleAttribute('data-study-reading', reading);
  document.body.toggleAttribute('data-study-focus', focused);
  frame.contentDocument?.body?.toggleAttribute('data-study-focus', focused);
  frame.contentDocument?.body?.toggleAttribute('data-study-reading', reading);
  studyNotes.hidden = !reading || readingHasScrolled || !frame.contentDocument?.getElementById('marksOpen');
}

function setReadingChapter(hash, article) {
  const chapter = article && /^#(?:ot|nt)\/(?:ot|nt)\d{2}\/\d+/.test(hash) ? hash : '';
  if (chapter !== readingChapter) {
    readingChapter = chapter;
    readingMenu = false;
    readingHasScrolled = false;
  }
  updateReadingMenu();
}

function hideMenuOnReadingScroll(target) {
  let touchStartY;
  function hide(event) {
    if (page !== 'scroll' || !readingChapter || (readingHasScrolled && !readingMenu)) return;
    if (event.target.closest?.('input,select,textarea,[role="dialog"]')) return;
    readingMenu = false;
    readingHasScrolled = true;
    updateReadingMenu();
  }
  target.addEventListener('wheel', event => {
    if (event.deltaY && !event.ctrlKey) hide(event);
  }, { passive: true, capture: true });
  target.addEventListener('touchstart', event => {
    touchStartY = event.touches.length === 1 ? event.touches[0].clientY : undefined;
  }, { passive: true, capture: true });
  target.addEventListener('touchmove', event => {
    if (event.touches.length === 1 && Math.abs(event.touches[0].clientY - touchStartY) > 10) hide(event);
  }, { passive: true, capture: true });
}

function toggleReadingMenu(event) {
  if (page !== 'scroll' || !readingChapter) return;
  if (event.type === 'click' && event.target.closest('a,button,input,select,textarea,label,[role="dialog"],[contenteditable]')) return;
  if (event.type === 'keydown' && (event.key !== 'Escape' || event.defaultPrevented)) return;
  readingMenu = !readingMenu;
  updateReadingMenu();
}


const studyNotes = document.createElement('button');
studyNotes.type = 'button';
studyNotes.textContent = 'வாசிப்புக் குறிப்புகள்';
studyNotes.hidden = true;
studyNotes.style.marginBlockEnd = '.5rem';
frame.before(studyNotes);
studyNotes.addEventListener('click', () => frame.contentDocument?.getElementById('marksOpen')?.click());

let page = 'home', kind = 'bible', mode = 'ta', pendingStudy, activeHeadings = [];
function stored(key, fallback) {
  try { const data = localStorage.getItem(key); return data === null ? fallback : JSON.parse(data); }
  catch { return fallback; }
}
function persist(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); return true; }
  catch { $('status').textContent = 'இந்த உலாவியில் சேமிக்க முடியவில்லை.'; return false; }
}
function options(select, entries) { select.replaceChildren(...entries.map(([value,text]) => new Option(text,value))); }
for (const [start,end,label] of [[0,39,'பழைய ஏற்பாடு'],[39,66,'புதிய ஏற்பாடு']]) {
  const group = document.createElement('optgroup');
  group.label = label;
  group.append(...books.slice(start,end).map(b => new Option(b.name,b.code)));
  $('book').append(group);
}
const numbers = count => Array.from({length:count},(_,i) => [i+1,i+1]);
function selection() { return {book:$('book').value, chapter:Number($('chapter').value), verse:Number($('verse').value)}; }
function setPassage({book,chapter,verse}) {
  const entry = books[bookIndex.get(book)];
  if (!entry) return;
  $('book').value = book;
  options($('chapter'),numbers(entry.verses.length));
  $('chapter').value = entry.verses[chapter-1] ? chapter : 1;
  options($('verse'),numbers(entry.verses[$('chapter').value-1]));
  $('verse').value = $('verse').options[verse-1] ? verse : 1;
  updateLinks();
}
function readingUrl(language, {book,chapter,verse}) {
  const version = language === 'ta' ? '339' : '114';
  const suffix = language === 'ta' ? 'TAMILOV-BSI' : 'NKJV';
  return 'https://www.bible.com/bible/'+version+'/'+[book,chapter,verse,suffix].filter(Boolean).join('.');
}
function updateLinks() {
  const selected = selection();
  for (const lang of ['ta','en']) {
    const pane = $(lang);
    pane.querySelector('.verse-link').href = readingUrl(lang,selected);
    pane.querySelector('.verse-link').textContent = books[bookIndex.get(selected.book)].name+' '+selected.chapter+':'+selected.verse+' ↗';
    if (lang === 'en') pane.querySelector('.verse-link').textContent = selected.book+' '+selected.chapter+':'+selected.verse+' ↗';
    pane.querySelector('.chapter-link').href = readingUrl(lang,{...selected,verse:null});
  }
}
function setMode(next) {
  mode = modes.includes(next) ? next : 'ta';
  $('ta').hidden = mode === 'en'; $('en').hidden = mode === 'ta'; $('divider').hidden = mode !== 'split';
  $('ta').style.flexGrow = mode === 'split' ? $('divider').value : 1;
  $('en').style.flexGrow = mode === 'split' ? 100-Number($('divider').value) : 1;
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.mode === mode)));
}
function show(next) {
  page = next;
  document.querySelectorAll('main > section').forEach(section => section.hidden = section.id !== next);
  document.querySelectorAll('nav [data-open]').forEach(b => b.setAttribute('aria-current',b.dataset.open === next ? 'page' : 'false'));
  updateReadingMenu();
  if (next === 'saved') renderSaved();
  if (next === 'scroll' && !frame.getAttribute('src')) frame.src = '/vedhagamam.html';
}
function bookmarks() { const data = stored(storageKey,[]); return Array.isArray(data) ? data : []; }
function save(item) {
  const existing = bookmarks();
  if (existing.some(row => row.id === item.id)) { $('status').textContent = 'ஏற்கனவே சேமிக்கப்பட்டுள்ளது.'; return; }
  if (persist(storageKey,[...existing,item])) $('status').textContent = 'சேமிக்கப்பட்டது.';
}
function renderSaved() {
  document.querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.kind === kind)));
  const entries = bookmarks().filter(item => item.kind === kind);
  $('items').replaceChildren();
  if (!entries.length) { const li=document.createElement('li'); li.textContent='சேமிப்புகள் இல்லை.'; $('items').append(li); }
  for (const item of entries) {
    const li=document.createElement('li'), open=document.createElement(item.kind === 'bible' ? 'a' : 'button'), remove=document.createElement('button');
    open.textContent=item.title+' · '+(item.language==='en'?'English':'தமிழ்');
    if (item.kind==='bible') { open.href=readingUrl(item.language,item); open.target='_blank'; open.rel='noopener'; }
    else open.addEventListener('click',() => { pendingStudy=item; show('scroll'); if (frame.contentWindow.location.hash === item.hash) readStudy(); else frame.src='/vedhagamam.html'+item.hash; });
    remove.textContent='நீக்கு';
    remove.setAttribute('aria-label',item.title+' நீக்கு');
    remove.addEventListener('click',() => { if(persist(storageKey,bookmarks().filter(row=>row.id!==item.id))) renderSaved(); });
    li.append(open,remove); $('items').append(li);
  }
}
const philippiansIntroduction = [
  ['Introduction to the Book', ['The apostle Paul wrote Philippians to the believers in the city of Philippi. It is one of the most joyful letters in the New Testament.', 'Paul wrote while he was in prison. His words are full of joy in Christ, hope, humility, faith, and a desire to move forward.']],
  ['Who Wrote It?', ['The apostle Paul wrote this letter. He mentions Timothy with him. Paul and Timothy served Christ Jesus.'], ['PHP.1.1']],
  ['Who Received It?', ['Paul wrote to the church in Philippi, in Macedonia. It was one of the important early churches established in Europe through his ministry. Acts gives us background about the city.'], ['ACT.16.12']],
  ['Circumstances of Writing', ['Paul wrote the letter while he was in prison. His outward circumstances were hard, but his joy in Christ remained. That is why the call to rejoice in the Lord appears again and again.']],
  ['Main Purpose of the Book', ['Philippians teaches believers to rejoice in Christ, live humbly, stay united, and stand firm for the gospel. It teaches them to keep their faith through suffering, put Christ at the centre of life, leave the past behind, and move toward the goal.']],
  ['Main Theme', ['Live with joy in Christ. True joy comes from our relationship with Christ, even when our circumstances are hard.']],
  ['Key Verse', ['Christ is the centre of Paul’s life. Christ is the purpose of his service and the source of his hope. Paul sees death as gain because his life belongs to Christ.'], ['PHP.1.21']],
  ['Another Important Verse', ['Paul calls believers to rejoice in the Lord at all times. Christian joy rests on being in the Lord, even when circumstances change.'], ['PHP.4.4']],
  ['The Humility of Christ', ['Chapter 2 shows the humility of Jesus Christ. Paul teaches believers to have the same attitude as Christ.', 'The mind of Christ is seen in humility, obedience, sacrifice, respect for others, and surrender to God’s will.'], ['PHP.2.5']],
  ['Moving Forward in Faith', ['Paul leaves the past behind and reaches toward what lies ahead. Believers should neither live in past failures nor stop at past successes. They should keep moving toward Christ’s call.'], ['PHP.3.13-14']],
  ['Pray Instead of Worrying', ['Paul teaches believers to bring their worries to God in prayer and thanksgiving, ask for what they need, and trust Him. God’s peace guards their hearts and minds.'], ['PHP.4.6', 'PHP.4.7']],
  ['Main Focus of the Four Chapters', ['Chapter 1 — Christ is my life: living for the gospel.', 'Chapter 2 — Christ is my example: humility and obedience.', 'Chapter 3 — Christ is my goal: leaving the past behind and pressing forward.', 'Chapter 4 — Christ is my strength: joy, prayer, peace, and contentment.']],
  ['Important Truths for Ministers', ['Keep Christ at the centre of ministry. Stay faithful to your calling when circumstances change. Serve humbly and protect unity in the church. Be willing to suffer for the gospel. Leave the past behind and move toward God’s call.']],
  ['Important Truths for Believers', ['Rejoice in the Lord. Have the mind of Christ. Pray instead of worrying. Think about what is pure. Find contentment in Christ in every situation. Keep moving toward the goal to which God has called you.']],
  ['Central Truth of the Book', ['When Christ is our life, circumstances cannot rule our joy. Paul rejoiced in prison. The gospel advanced through suffering, and Christ was glorified through Paul’s hardships.', 'Philippians teaches us to live in Christ, think like Christ, run toward Christ, and receive strength from Christ.']]
];

function alignPhilippiansIntroduction(article, tamil, english) {
  if (article.hasAttribute('data-study-intro-aligned')) return;
  const doc = article.ownerDocument;
  for (const section of [...tamil.querySelectorAll(':scope > section')].slice(1)) {
    const nodes = [...section.childNodes];
    section.replaceChildren();
    let current = section;
    let hasHeading = false;
    for (const node of nodes) {
      const title = node.nodeType === 3 && node.textContent.trim();
      const number = title && /^([1-9]|1[0-5])\.\s/.exec(title)?.[1];
      if (number) {
        if (hasHeading) {
          const next = doc.createElement('section');
          current.after(next);
          current = next;
        }
        const heading = doc.createElement('h3');
        heading.textContent = title;
        current.append(heading);
        hasHeading = true;
      } else {
        current.append(node);
      }
    }
  }
  const cover = doc.createElement('section');
  const coverTitle = doc.createElement('h3');
  coverTitle.textContent = 'Philippians — General Introduction';
  cover.append(coverTitle);
  const bookNames = { PHP: 'Philippians', ACT: 'Acts' };
  const sections = philippiansIntroduction.map(([title, paragraphs, references = []], index) => {
    const section = doc.createElement('section');
    const heading = doc.createElement('h3');
    heading.textContent = (index + 1) + '. ' + title;
    section.append(heading);
    for (const text of paragraphs) {
      const paragraph = doc.createElement('p');
      paragraph.textContent = text;
      section.append(paragraph);
    }
    for (const reference of references) {
      const [code, chapter, verse] = reference.split('.');
      const paragraph = doc.createElement('p');
      const link = doc.createElement('a');
      link.href = 'https://www.bible.com/bible/114/' + reference + '.NKJV';
      link.textContent = bookNames[code] + ' ' + chapter + ':' + verse.replace('-', '–') + ' — NKJV';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      paragraph.append(link);
      section.append(paragraph);
    }
    return section;
  });
  english.replaceChildren(cover, ...sections);
  article.dataset.studyIntroAligned = '';
}

function syncStudyScroll(article, tamil, english, tamilLabel, englishLabel) {
  const causedScroll = new WeakMap();
  const introduction = article.hasAttribute('data-study-intro-aligned');
  const headingNumber = introduction ? /^([1-9]|1[0-5])\.\s/ : /^([1-9]|10)\.\s/;
  const bookCode = tamil.id === 'genesis-ta' ? 'GEN' : 'PHP';
  const versePath = new RegExp(`/${bookCode}\\.(\\d+\\.\\d+)(?:[.-]|$)`, 'i');
  const limit = pane => pane.scrollHeight - pane.clientHeight;
  const offset = (element, pane) => element.getBoundingClientRect().top -
    pane.getBoundingClientRect().top - pane.clientTop + pane.scrollTop;
  const markers = pane => {
    const result = new Map();
    for (const section of pane.children) {
      if (!section.matches('section')) continue;
      const heading = section.firstElementChild;
      const number = heading?.textContent.trim().match(headingNumber)?.[1];
      if (!number || !heading.matches('h3,h4,strong')) continue;
      result.set(number, heading);
      for (const link of section.querySelectorAll('a[href*="bible.com/bible/"]')) {
        const verse = link.pathname.match(versePath)?.[1];
        const key = number + ':' + verse;
        if (verse && !result.has(key)) result.set(key, link);
      }
    }
    return result;
  };

  function showHeading(number, tamilMarkers, englishMarkers) {
    tamilLabel.textContent = tamilMarkers.get(number)?.textContent.trim() || 'தமிழ்';
    englishLabel.textContent = englishMarkers.get(number)?.textContent.trim() || 'English';
  }
  const initialNumber = introduction ? '0' : '1';
  if (introduction) {
    tamilLabel.textContent = 'பிலிப்பியர் — பொதுவான முன்னுரை';
    englishLabel.textContent = 'Philippians — General Introduction';
  } else showHeading(initialNumber, markers(tamil), markers(english));

  function follow(source, target) {
    if (!article.hasAttribute('data-study-split-active')) return;
    const position = source.scrollTop;
    if (Math.abs(position - (causedScroll.get(source) ?? -10)) < 1) return;
    causedScroll.delete(source);

    const sourceEnd = limit(source), targetEnd = limit(target);
    if (sourceEnd <= 0 || targetEnd <= 0) return;
    const sourceMarkers = markers(source), targetMarkers = markers(target);
    const points = [[0,0]];
    let currentHeading = initialNumber;
    for (const [key, element] of sourceMarkers) {
      if (!key.includes(':') && offset(element, source) <= position + 2) currentHeading = key;
      const counterpart = targetMarkers.get(key);
      if (!counterpart) continue;
      const x = offset(element, source), y = offset(counterpart, target);
      const [lastX,lastY] = points.at(-1);
      if (x > lastX && y > lastY && x < sourceEnd && y < targetEnd) points.push([x,y]);
    }
    const tamilMarkers = source === tamil ? sourceMarkers : targetMarkers;
    const englishMarkers = source === english ? sourceMarkers : targetMarkers;
    if (introduction && position >= sourceEnd - 1) currentHeading = '15';
    if (currentHeading !== '0') showHeading(currentHeading, tamilMarkers, englishMarkers);
    else {
      tamilLabel.textContent = 'பிலிப்பியர் — பொதுவான முன்னுரை';
      englishLabel.textContent = 'Philippians — General Introduction';
    }
    const selected = activeHeadings.indexOf(tamilMarkers.get(currentHeading));
    if (selected >= 0) $('heading').value = selected;
    points.push([sourceEnd,targetEnd]);
    const upper = points.findIndex(([x]) => x > position);
    let next = targetEnd;
    if (upper > 0) {
      const [x0,y0] = points[upper-1], [x1,y1] = points[upper];
      next = y0 + (position-x0)/(x1-x0)*(y1-y0);
    }
    target.scrollTop = next;
    causedScroll.set(target, target.scrollTop);
  }
  tamil.addEventListener('scroll', () => follow(tamil, english), { passive: true });
  english.addEventListener('scroll', () => follow(english, tamil), { passive: true });
}

const genesisIntroductionEnglish = `**PRAISE THE LORD**

# GENESIS

**INTRODUCTION**

Genesis is the first book of the Holy Bible. It reveals the beginning of the world, the beginning of humanity, the entrance of sin, the beginning of God's plan of salvation and the beginning of the family of faith.

## 1. Name of the Book

**Tamil:** ஆதியாகமம்

**English:** Genesis

**Hebrew:** Bereshit (בְּרֵאשִׁית)

**Meaning:** In the beginning.

The name Genesis carries the meaning of origin, beginning and birth.

## 2. Author of the Book

**Moses** is traditionally recognised as the author of Genesis.

Genesis, Exodus, Leviticus, Numbers and Deuteronomy are collectively known as the five Books of the Law of Moses.

## 3. Chapters of the Book

**Total Chapters: 50**

The Book of Genesis can be divided into two major sections.

**GENESIS 1–11 — THE EARLY HISTORY OF HUMANITY**

- Creation
- Adam and Eve
- The entrance of sin
- Cain and Abel
- Noah and the Flood
- The Tower of Babel

**GENESIS 12–50 — THE HISTORY OF GOD'S CHOSEN FAMILY**

- Abraham
- Isaac
- Jacob
- Joseph

## 4. The Main Purpose of the Book

The Book of Genesis reveals that **God is the beginning of all things.**

**[Genesis 1:1 – NKJV](https://www.bible.com/bible/114/GEN.1.1.NKJV)**

God is revealed as the Creator of the heavens and the earth.

Human history begins with God. Although humanity fell into sin, God did not abandon mankind. Instead, He began to reveal His divine plan of redemption.

## 5. Important Biblical Truths

**1. God Is the Creator**

God is the Creator of all things.

**2. Humanity Was Created in God's Image**

Human beings were created in the image of God.

**3. The Entrance of Sin**

Sin entered human life through disobedience.

**4. God's Righteous Judgement**

God judges sin according to His righteousness.

**5. God's Divine Grace**

Even in the midst of judgement, God reveals His grace.

**6. Walking With God Through Faith**

Through faith, people can walk with God.

**7. God's Faithfulness to His Covenant**

God faithfully keeps His covenant.

**8. The Fulfilment of God's Promises**

God's promises extend beyond individual lives and are fulfilled throughout successive generations.

**9. God's Divine Purpose**

God's divine plan continues despite human mistakes and failures.

## 6. The Central Flow of Genesis

**Creation**

↓

**The Fall of Humanity**

↓

**Divine Judgement**

↓

**Grace**

↓

**God's Calling**

↓

**Covenant**

↓

**Promise**

↓

**God's Plan of Salvation**

## 7. The Light That Leads Towards the New Testament

The first indications of God's plan of salvation through **Jesus Christ** can be seen in the Book of Genesis.

**[Genesis 3:15 – NKJV](https://www.bible.com/bible/114/GEN.3.15.NKJV)**

This passage describes the conflict between the serpent and the descendants of the woman. In Christian interpretation, it provides an early indication of God's promise of redemption through Christ.

The promise given to **Abraham** also points towards God's divine plan of salvation, which would later be fulfilled through Jesus Christ.

**[Genesis 12:3 – NKJV](https://www.bible.com/bible/114/GEN.12.3.NKJV)**

God promised that the families of the earth would receive blessings through Abraham.

## 8. The Greatest Truth That Genesis Teaches Us

God faithfully accomplishes what He begins according to His divine purpose.

Genesis is not merely an ancient historical book.

It is the foundational book that helps us understand:

Who God is.

Who humanity is.

What sin is.

What faith is.

What a covenant is.

Where God's plan of salvation began.

Understanding the Book of Genesis establishes a firm foundation for understanding the entire history of salvation revealed throughout the Holy Bible.

**Amen. Hallelujah. 🙏🔥🔥🔹**`;

function prepareGenesisIntroduction(article) {
  if (article.hasAttribute('data-genesis-introduction')) return;
  const doc = article.ownerDocument;
  const tamil = doc.createElement('div');
  const english = doc.createElement('div');
  tamil.id = 'genesis-ta';
  english.id = 'genesis-en';
  tamil.lang = 'ta';
  english.lang = 'en';
  tamil.className = english.className = 'genesis-pane';
  function addSection(pane, title) {
    const section = doc.createElement('section');
    if (title) {
      const heading = doc.createElement('h3');
      heading.textContent = title;
      section.append(heading);
    }
    pane.append(section);
    return section;
  }
  let current = addSection(tamil);
  for (const node of [...article.childNodes]) {
    if (node.nodeType !== 3) {
      current.append(node);
      continue;
    }
    for (const line of node.textContent.match(/[^\n]*\n|[^\n]+$/g) || []) {
      if (/^[1-8]\.\s/.test(line.trim())) current = addSection(tamil, line.trim());
      else current.append(line);
    }
  }
  current = addSection(english);
  for (const line of genesisIntroductionEnglish.split('\n').filter(Boolean)) {
    if (/^## [1-8]\.\s/.test(line)) {
      current = addSection(english, line.slice(3));
      continue;
    }
    const paragraph = doc.createElement(line.startsWith('# ') ? 'h3' : 'p');
    const text = line.replace(/^# |(?=^- )- /g, match => match === '- ' ? '• ' : '')
      .replace(/\*\*(\[[^\]]+\]\(https:\/\/[^\s)]+\))\*\*/g, '$1');
    let end = 0;
    for (const match of text.matchAll(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|\*\*(.+?)\*\*/g)) {
      paragraph.append(text.slice(end, match.index));
      const inline = doc.createElement(match[1] ? 'a' : 'strong');
      inline.textContent = match[1] || match[3];
      if (match[1]) {
        inline.href = match[2];
        inline.target = '_blank';
        inline.rel = 'noopener noreferrer';
      }
      paragraph.append(inline);
      end = match.index + match[0].length;
    }
    paragraph.append(text.slice(end));
    current.append(paragraph);
  }

  const toolbar = doc.createElement('div');
  toolbar.className = 'genesis-toolbar';
  const buttons = doc.createElement('div');
  buttons.className = 'genesis-buttons';
  const ta = doc.createElement('button'), en = doc.createElement('button');
  for (const button of [ta,en]) button.type = 'button';
  ta.textContent = 'தமிழ்';
  en.textContent = 'English';
  function showLanguage(language) {
    tamil.hidden = language !== 'ta';
    english.hidden = language !== 'en';
    ta.setAttribute('aria-pressed', String(language === 'ta'));
    en.setAttribute('aria-pressed', String(language === 'en'));
  }
  ta.addEventListener('click', () => showLanguage('ta'));
  en.addEventListener('click', () => showLanguage('en'));
  buttons.append(ta,en);
  toolbar.append(buttons);
  article.dataset.genesisIntroduction = '';
  article.replaceChildren(toolbar,tamil,english);
  showLanguage('ta');
}

function studySplit(article, hash) {
  if (!/^#nt\/nt11\/\d+$/.test(hash) && !['#ot/ot01/1','#ot/ot01/2','#ot/ot01/4','#ot/ot01/5'].includes(hash)) return false;
  const tamil = article.querySelector('#restoration-book-ta,#genesis-ta');
  const english = article.querySelector('#restoration-book-en,#genesis-en');
  const toolbar = article.querySelector('.restoration-book-toolbar,.genesis-toolbar');
  if (!tamil || !english || !toolbar) return false;
  if (hash === '#nt/nt11/1') alignPhilippiansIntroduction(article, tamil, english);

  if (!toolbar.querySelector('[data-study-split]')) {
    const styles = article.ownerDocument.createElement('style');
    article.dataset.studyBilingualReader = '';
    styles.textContent = `
      body:has(article[data-study-bilingual-reader]) main {
        padding-inline: 4px;
        max-width: none;
      }
      article[data-study-bilingual-reader] { padding-inline: 6px !important; }
      article[data-genesis-introduction] { white-space: normal; }
      article[data-genesis-introduction] .genesis-toolbar { position: sticky; top: 0; background: white; z-index: 12; }
      article[data-genesis-introduction] .genesis-buttons { gap: 8px; }
      article[data-genesis-introduction] .genesis-buttons > button { min-height: 44px; border: 1px solid #175747; border-radius: 8px; background: white; color: #175747; font: inherit; }
      article[data-genesis-introduction] .genesis-buttons > button[aria-pressed="true"] { background: #175747; color: white; }
      article[data-genesis-introduction] #genesis-ta section { white-space: pre-wrap; }
      article[data-genesis-introduction] .genesis-pane section { padding-block: .65rem; border-bottom: 1px solid #e4ece6; }
      article[data-study-split-active][data-genesis-introduction] .genesis-pane > section:last-child { box-sizing: border-box; min-block-size: 100%; }
      body[data-study-focus]:has(article[data-study-bilingual-reader]) main { padding-block-start: 4px; }
      article[data-study-bilingual-reader] :is(.restoration-book-buttons,.genesis-buttons) {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
      article[data-study-bilingual-reader] :is(.restoration-book-buttons,.genesis-buttons) > button {
        min-width: 0;
        padding-inline: .35rem;
      }
      [data-study-heading] { display: none; }
      article[data-study-split-active] [data-study-heading] {
        display: block;
        padding: .35rem .5rem;
        font-weight: 700;
        line-height: 1.35;
        background: #e4efe6;
        color: #153e2d;
      }
      body:has(article[data-study-split-active]) #marksOpen { display: none !important; }
      article[data-study-split-active] {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        height: calc(100dvh - 12px);
      }
      article[data-study-split-active] > :not(.restoration-book-pane,.genesis-pane) { flex-shrink: 0; }
      article[data-study-split-active][data-study-intro-aligned] .restoration-book-pane > section:last-child {
        box-sizing: border-box;
        min-block-size: 100%;
      }
      article[data-study-split-active] :is(#restoration-book-ta,#genesis-ta),
      article[data-study-split-active] :is(#restoration-book-en,#genesis-en) {
        display: block !important;
        box-sizing: border-box;
        min-height: 0;
        flex-basis: 0;
        overflow: auto;
        overscroll-behavior: contain;
      }
      article[data-study-split-active] :is(#restoration-book-ta,#genesis-ta) {
        flex-grow: var(--study-tamil-share, 50);
      }
      article[data-study-split-active] :is(#restoration-book-en,#genesis-en) {
        flex-grow: var(--study-english-share, 50);
      }
      [data-study-resize] { display: none; }
      article[data-study-split-active] [data-study-resize] {
        display: block;
        box-sizing: border-box;
        width: 100%;
        height: 44px;
        margin: 4px 0;
        border-radius: 8px;
        background: #c7dfcc;
        accent-color: #175333;
        cursor: ns-resize;
        touch-action: none;
      }
    `;
    article.append(styles);
    const tamilLabel = article.ownerDocument.createElement('div');
    const englishLabel = article.ownerDocument.createElement('div');
    tamilLabel.dataset.studyHeading = '';
    englishLabel.dataset.studyHeading = '';
    tamilLabel.lang = 'ta';
    englishLabel.lang = 'en';
    tamil.before(tamilLabel);
    english.before(englishLabel);
    syncStudyScroll(article, tamil, english, tamilLabel, englishLabel);

    const resize = article.ownerDocument.createElement('input');
    resize.type = 'range';
    resize.min = '25';
    resize.max = '75';
    resize.value = '50';
    resize.dataset.studyResize = '';
    resize.setAttribute('aria-label', 'தமிழ் மற்றும் ஆங்கில விளக்கவுரைப் பகுதிகளின் உயரத்தை மாற்று');
    tamil.after(resize);

    function resizePanes() {
      const percent = Number(resize.value);
      article.style.setProperty('--study-tamil-share', percent);
      article.style.setProperty('--study-english-share', 100-percent);
      resize.setAttribute('aria-valuetext', 'தமிழ் ' + percent + '%, English ' + (100-percent) + '%');
    }
    let startY, startPercent;
    resize.addEventListener('input', resizePanes);
    resize.addEventListener('pointerdown', event => {
      event.preventDefault();
      resize.focus({preventScroll:true});
      resize.setPointerCapture(event.pointerId);
      startY = event.clientY;
      startPercent = Number(resize.value);
    });
    resize.addEventListener('pointermove', event => {
      if (!resize.hasPointerCapture(event.pointerId)) return;
      const total = tamil.clientHeight + english.clientHeight;
      if (!total) return;
      resize.value = Math.max(25, Math.min(75, Math.round(startPercent + 100 * (event.clientY-startY) / total)));
      resizePanes();
    });
    resizePanes();


    const split = article.ownerDocument.createElement('button');
    split.type = 'button';
    split.textContent = 'SPLIT';
    split.dataset.studySplit = '';
    split.setAttribute('aria-pressed', 'false');
    for (const button of toolbar.querySelectorAll('button')) {
      button.addEventListener('click', () => {
        article.removeAttribute('data-study-split-active');

        split.setAttribute('aria-pressed', 'false');
      }, { capture: true });
    }
    split.addEventListener('click', () => {
      article.setAttribute('data-study-split-active', '');
      split.setAttribute('aria-pressed', 'true');
      readStudy();
      scrollStudyHeading();
    });
    (toolbar.querySelector('.restoration-book-buttons,.genesis-buttons') || toolbar).append(split);
  }
  return article.hasAttribute('data-study-split-active');
}

function scrollStudyHeading() {
  const heading = activeHeadings[$('heading').value];
  if (!heading) return;
  heading.scrollIntoView({block:'start'});
}

function readStudy() {
  const doc = frame.contentDocument;
  const hash = frame.contentWindow.location.hash;
  const article = doc?.querySelector('#reader article');
  const readOnly = doc?.querySelector('#reader > p');
  if (readOnly?.textContent.trim() === 'வாசிப்புக்கு மட்டும்') readOnly.dataset.studyReadOnlyLabel = '';
  setReadingChapter(hash, article);
  if (!article || !/^#(?:ot|nt)\/(?:ot|nt)\d{2}\/\d+/.test(hash)) {

    activeHeadings=[]; options($('heading'),[]); $('save-study').disabled=true; return;
  }
  if (pendingStudy && pendingStudy.hash === hash) {
    const language = [...article.querySelectorAll('button')].find(b=>b.textContent.trim()===(pendingStudy.language==='en'?'English':'தமிழ்'));
    if (language && language.getAttribute('aria-pressed')!=='true' && (pendingStudy.language==='en') !== (article.querySelector('[lang=en]:not([hidden])')!==null)) language.click();
  }
  for (const link of article.querySelectorAll('.restoration-book-pane > section:first-child a[href*="bible.com/bible/"]')) {
    if (/\/[A-Z0-9]{3}\.\d+(?:\.[A-Z][A-Z0-9-]*)?$/i.test(link.pathname)) {
      link.dataset.studyChapterLink = '';
    }
  }
  if (hash === '#ot/ot01/1') prepareGenesisIntroduction(article);
  const split = studySplit(article, hash);

  const primary = split ? article.querySelector('#restoration-book-ta,#genesis-ta') : article;
  const visible = [...primary.querySelectorAll('h3,h4,strong')].filter(h=>h.getClientRects().length);
  const headingPattern = article.hasAttribute('data-study-intro-aligned') ? /^(?:[1-9]|1[0-5])\.\s/ : /^(?:[1-9]|10)\.\s/;
  activeHeadings = visible.filter(h=>headingPattern.test(h.textContent.trim()) && !h.closest('p'));
  if (!activeHeadings.length) activeHeadings = visible.filter(h=>/^\d+\.\s/.test(h.textContent.trim()));
  const current = $('heading').value;
  options($('heading'),activeHeadings.map((h,i)=>[i,h.textContent.trim()]));
  if ($('heading').options[Number(current)]) $('heading').value=current || '0';
  $('save-study').disabled=!activeHeadings.length;
  if (pendingStudy?.hash===hash) {
    const match=activeHeadings.findIndex(h=>h.textContent.trim()===pendingStudy.heading);
    if(match>=0) { $('heading').value=match; activeHeadings[match].scrollIntoView({block:'start'}); pendingStudy=null; }
  }
}
frame.addEventListener('load',()=>{
  const doc = frame.contentDocument;
  const root = doc?.querySelector('#reader');
  if (root) {
    const devotion = [...doc.querySelectorAll('a[href="/"]')].find(link =>
      link.textContent.includes('வார்த்தையின் தியானம்'));
    if (devotion) {
      devotion.href = 'https://varthaiyin-thiyanam.vercel.app/';
      devotion.target = '_blank';
      devotion.rel = 'noopener';
    }
    const styles = doc.createElement('style');
    styles.textContent = `
      body[data-study-focus] { padding-block-end: 0 !important; }
      body[data-study-focus] main { padding-block-end: 0; margin-block-end: 0; }
      body[data-study-focus] article[data-study-split-active] { padding-block-end: 6px; }
      body[data-study-reading] #reader > h2,
      body[data-study-reading] #reader > [data-study-read-only-label],
      #reader > nav[aria-label="YouVersion வேதாகம இணைப்புகள்"],
      #reader [data-study-chapter-link] { display: none !important; }
      body[data-study-focus] main > header,
      body[data-study-focus] main > h1,
      body[data-study-focus] main > a,
      body[data-study-focus] #reader > :not(article),
      body[data-study-focus] :is(.restoration-book-hint,.genesis-hint),
      body[data-study-reading] #marksOpen { display: none !important; }
    `;
    doc.head.append(styles);
    root.addEventListener('click', toggleReadingMenu);
    hideMenuOnReadingScroll(doc);
    doc.addEventListener('keydown', toggleReadingMenu);
  }
  if(root) new MutationObserver(readStudy).observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','aria-pressed']});
  readStudy();
});
$('heading').addEventListener('change',scrollStudyHeading);
$('save-study').addEventListener('click',()=>{
  const heading=activeHeadings[$('heading').value];
  if(!heading) return;
  const hash=frame.contentWindow.location.hash;
  const parts=hash.slice(1).split('/');
  const book=books[(parts[0]==='nt'?39:0)+Number(parts[1].slice(2))-1];
  const language=heading.closest('[lang=en]')?'en':'ta';
  const doc=frame.contentDocument;
  const chapterLink=[...doc.querySelectorAll('#reader a[href*="bible.com/bible/"]')].find(a=>new RegExp('/'+book.code+'[.]\\d+(?:[.]|$)').test(a.pathname));
  const chapter=Number(chapterLink?.pathname.split('.').at(1))||null;
  const verse=$('study-verse').valueAsNumber;
  if(!$('study-verse').reportValidity())return;
  const title=heading.textContent.trim();
  save({id:['scroll',hash,language,title,Number.isFinite(verse)?verse:''].join('|'),kind:'scroll',book:book.code,chapter,verse:Number.isFinite(verse)?verse:null,language,heading:title,hash,title:book.name+' '+(chapter??'முன்னுரை')+(Number.isFinite(verse)?':'+verse:'')+' · '+title});
});
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.open)));
document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
document.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.kind;renderSaved();}));
document.querySelectorAll('[data-save]').forEach(b=>b.addEventListener('click',()=>{
  const selected=selection(), language=b.dataset.save;
  const title=books[bookIndex.get(selected.book)].name+' '+selected.chapter+':'+selected.verse;
  save({...selected,id:['bible',language,selected.book,selected.chapter,selected.verse].join('|'),kind:'bible',language,title});
}));
$('book').addEventListener('change',()=>setPassage({...selection(),chapter:1,verse:1}));
$('chapter').addEventListener('change',()=>setPassage({...selection(),verse:1}));
$('verse').addEventListener('change',updateLinks);
$('divider').addEventListener('input',()=>setMode(mode));
$('divider').addEventListener('pointerdown',e=>{e.preventDefault();$('divider').focus();$('divider').setPointerCapture(e.pointerId);});
$('divider').addEventListener('pointermove',e=>{
  if(!$('divider').hasPointerCapture(e.pointerId))return;
  const bounds=$('panes').getBoundingClientRect();
  $('divider').value=Math.max(25,Math.min(75,100*(e.clientY-bounds.top)/bounds.height));
  setMode(mode);
});
$('default-mode').value=stored('surulurai.preview.defaultMode','ta');
$('default-mode').addEventListener('change',()=>{if(persist('surulurai.preview.defaultMode',$('default-mode').value))setMode($('default-mode').value);});
$('scroll').addEventListener('click', toggleReadingMenu);
hideMenuOnReadingScroll($('scroll'));
document.addEventListener('keydown', toggleReadingMenu);
setPassage({book:'GEN',chapter:1,verse:1}); setMode($('default-mode').value); show(page);
