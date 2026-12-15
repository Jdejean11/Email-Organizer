// Shared email parsing and sorting, used by index.html and solution.html.
// Everything runs in the browser; nothing is sent anywhere.

// ---------- Reading pasted text into emails ----------
const ADDR = /[A-Za-z0-9._%+'-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const HEADER = /^\s*(from|sent|date|to|cc|bcc|subject|importance|received)\s*:\s*(.*)$/i;
const DATE_LINE = /^(?=.{0,45}$)\s*((mon|tue|wed|thu|fri|sat|sun)[a-z]*\.?,?\s+\S*\d.*|\d{1,2}\/\d{1,2}(\/\d{2,4})?(\s.*)?|\d{1,2}:\d{2}\s*(am|pm)?|(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(,?\s+\d{4})?(\s.*)?|yesterday.*|today.*)\s*$/i;

// A line that starts a new email: a "From:" line, "Name <address>", or an address on its own.
function isAnchor(line) {
  if (/^\s*from\s*:/i.test(line)) return true;
  if (HEADER.test(line)) return false;
  return /^[^:<>]{0,80}<\s*[^<>\s]+@[^<>\s]+\s*>\s*$/.test(line) || /^\s*[^\s@<>]+@[^\s@<>]+\.[A-Za-z]{2,}\s*$/.test(line);
}

function parseSender(text) {
  const m = ADDR.exec(text || '');
  const address = m ? m[0].toLowerCase() : '';
  let name = (text || '').replace(/^\s*from\s*:\s*/i, '').replace(/<[^>]*>/g, '').replace(ADDR, '').replace(/["'\[\]()]/g, '').trim();
  return { address, name: name || address };
}

function parseEmails(raw) {
  const lines = raw.replace(/\r\n?/g, '\n').split('\n');
  const anchors = lines.map((l, i) => isAnchor(l) ? i : -1).filter(i => i >= 0);
  if (anchors.length) return parseAnchored(lines, anchors);
  if (lines.filter(l => l.includes('\t')).length >= 2) return parseTable(lines);
  return parseParagraphs(lines);
}

function parseAnchored(lines, anchors) {
  const emails = [];
  const used = new Set(); // lines claimed as the subject of the email below them
  // Without a "From:" line (e.g. copied from an open email in Outlook), the subject is the line above the sender.
  const subjectAbove = anchors.map((a, k) => {
    if (/^\s*from\s*:/i.test(lines[a])) return -1;
    const floor = k ? anchors[k - 1] : -1;
    for (let i = a - 1; i > floor; i--) {
      const t = lines[i].trim();
      if (!t) continue;
      if (/^[A-Z]{1,3}$/.test(t)) continue; // avatar initials like "GR"
      if (DATE_LINE.test(t) || HEADER.test(t)) return -1;
      return i;
    }
    return -1;
  });
  subjectAbove.forEach(i => { if (i >= 0) used.add(i); });

  anchors.forEach((a, k) => {
    const end = k + 1 < anchors.length ? anchors[k + 1] : lines.length;
    const m = { flagged: false, subject: '', day: '' };
    Object.assign(m, parseSender(lines[a]));
    if (subjectAbove[k] >= 0) m.subject = lines[subjectAbove[k]].trim();
    const body = [];
    let inHeaders = true;
    for (let i = a + 1; i < end; i++) {
      if (used.has(i)) continue;
      const line = lines[i];
      const h = inHeaders && HEADER.exec(line);
      if (h) {
        const key = h[1].toLowerCase(), val = h[2].trim();
        if (key === 'subject' && !m.subject) m.subject = val;
        else if ((key === 'sent' || key === 'date' || key === 'received') && !m.day) m.day = val;
        else if (key === 'importance' && /high/i.test(val)) m.flagged = true;
        continue;
      }
      if (inHeaders && !m.day && DATE_LINE.test(line)) { m.day = line.trim(); continue; }
      if (inHeaders && /^[A-Z]{1,3}$/.test(line.trim())) continue;
      if (line.trim()) inHeaders = false;
      if (!inHeaders) body.push(line);
    }
    m.body = body.join(' ').replace(/\s+/g, ' ').trim();
    if (!m.subject) { m.subject = m.body.slice(0, 80); }
    emails.push(m);
  });
  return emails;
}

// Rows copied from the Outlook desktop message list or a spreadsheet (tab-separated).
function parseTable(lines) {
  const rows = lines.filter(l => l.trim()).map(l => l.split('\t').map(c => c.trim()));
  const head = rows[0].map(c => c.toLowerCase());
  const col = name => head.findIndex(c => c.includes(name));
  let from = col('from'), subj = col('subject'), date = col('received');
  if (date < 0) date = col('date');
  const body = col('preview');
  const hasHead = from >= 0 || subj >= 0;
  if (!hasHead) { from = 0; subj = 1; date = 2; }
  return rows.slice(hasHead ? 1 : 0).map(r => Object.assign(parseSender(r[from] || ''), {
    subject: r[subj] || '(no subject)',
    day: date >= 0 ? (r[date] || '') : '',
    body: body >= 0 ? (r[body] || '') : '',
    flagged: r.some(c => /^high$/i.test(c))
  }));
}

// Last resort: each paragraph is one email, first line is the subject.
function parseParagraphs(lines) {
  return lines.join('\n').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => {
    const [first, ...rest] = p.split('\n');
    return { address: '', name: 'Unknown sender', subject: first.trim(), day: '', body: rest.join(' ').replace(/\s+/g, ' ').trim(), flagged: false };
  });
}

// ---------- Sorting ----------
function categoryOf(m) {
  const domain = (m.address.split('@')[1] || '');
  const who = (m.name + ' ' + m.address).toLowerCase();
  if (/(^|\.)gonzaga\.edu$/.test(domain) || /gonzaga/.test(who)) return 'Gonzaga';
  if (/(^|\.)qmul\.ac\.uk$/.test(domain) || /queen mary|qmul/.test(who)) return 'Queen Mary';
  const text = (m.subject + ' ' + m.body).toLowerCase();
  if (/% off|\bsale\b|\bdeals?\b|promo|winner|unsubscribe|limited time|free trial/.test(text)) return 'Ads / spam';
  return 'Other';
}
function importantReason(m) {
  if (m.flagged) return 'High importance';
  if (/urgent/i.test(m.subject) || /urgent/i.test(m.body)) return 'Says "urgent"';
  return null;
}


const ORDER = ['Gonzaga', 'Queen Mary', 'Other', 'Ads / spam'];

const SAMPLE = `From: Gonzaga Registrar <registrar@gonzaga.edu>
Sent: Mon, Dec 7
Subject: Spring registration opens Friday
Check your registration time ticket before Friday.

From: BMIS 235 <bmis235@gonzaga.edu>
Sent: Tue, Dec 8
Subject: URGENT: Final project due date moved
Final presentations now start Thursday.

From: Gonzaga Housing <housing@gonzaga.edu>
Sent: Wed, Dec 9
Importance: High
Subject: Winter break move-out checklist
Rooms must be checked out by Dec 18.

From: Queen Mary Study Abroad <studyabroad@qmul.ac.uk>
Sent: Mon, Dec 7
Importance: High
Subject: Arrival information for January
Orientation starts Jan 11. Please confirm your arrival date.

From: Queen Mary Residences <accommodation@qmul.ac.uk>
Sent: Thu, Dec 10
Subject: Your room offer
Accept your room offer by Dec 15. This is urgent.

From: ShopNow <deals@shopnow.com>
Sent: Sun, Dec 6
Subject: 40% off everything this weekend
Our biggest sale of the year. Unsubscribe anytime.

From: Prize Alerts <winner@prize-alerts.biz>
Sent: Fri, Dec 11
Subject: You are a winner! Claim now
Click to claim your prize.

From: A friend <friend@gmail.com>
Sent: Sat, Dec 12
Subject: Dinner before break?
Are you free Tuesday night?

From: Airline <noreply@airline.example.com>
Sent: Thu, Dec 10
Subject: Check in for your flight
Urgent: check in closes 24 hours before departure.`;
