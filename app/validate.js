// Checks for the contact form, shared by the browser (instant feedback) and the server (final say).
// The server adds one more check the browser can't do: that the email's domain receives mail.

// Whole-field placeholders people type instead of real details.
const FILLER = new Set([
  "test", "tester", "testing", "test test", "asdf", "asd", "qwe", "qwerty", "zxc", "abc", "abcd", "abcde", "xyz",
  "fake", "dummy", "sample", "demo", "example", "name", "my name", "myname", "your name", "yourname", "user",
  "username", "admin", "anonymous", "anon", "none", "nobody", "null", "undefined", "nan", "na", "n/a", "no", "yes",
  "ok", "okay", "hello", "hi", "hey", "lol", "random", "something", "foo", "bar", "foobar", "nothing", "noname",
  "unknown", "john doe", "jane doe", "first last", "firstname lastname",
]);

// Words that mark a name or mailbox as made up, wherever they appear in it.
const FAKE_WORDS = new Set(["test", "tester", "testing", "fake", "dummy", "asdf", "qwerty", "sample", "noreply", "donotreply"]);

// Real mailboxes businesses use, even though they'd look like filler as a name.
const ROLE_MAILBOXES = new Set(["hello", "hi", "hey", "admin", "info", "contact", "team", "office", "studio"]);

const KEYBOARD_RUNS = ["qwert", "werty", "asdfg", "sdfgh", "dfghj", "zxcvb", "xcvbn", "hjkl", "uiop"];

// Throwaway inbox services and reserved test domains.
const BLOCKED_DOMAINS = new Set([
  "example.com", "example.org", "example.net", "test.com", "test.org", "testing.com", "domain.com", "fake.com",
  "fakemail.com", "fakeinbox.com", "asdf.com", "mailinator.com", "mailinator.net", "guerrillamail.com",
  "guerrillamail.net", "guerrillamail.org", "sharklasers.com", "grr.la", "10minutemail.com", "10minutemail.net",
  "tempmail.com", "temp-mail.org", "temp-mail.io", "tempmail.net", "tempmailo.com", "tempr.email",
  "throwawaymail.com", "yopmail.com", "yopmail.net", "yopmail.fr", "trashmail.com", "trashmail.de", "getnada.com",
  "nada.email", "dispostable.com", "maildrop.cc", "mailnesia.com", "mintemail.com", "mohmal.com", "emailondeck.com",
  "spamgourmet.com", "mailcatch.com", "moakt.com", "burnermail.io", "minuteinbox.com", "discard.email",
  "inboxkitten.com", "tempinbox.com", "fakemailgenerator.com", "emailfake.com", "mytemp.email", "spambox.us",
  "mailpoof.com", "byom.de", "dropmail.me", "1secmail.com", "1secmail.net", "1secmail.org",
]);

// Common misspellings of real providers, so a typo gets caught instead of bouncing my reply.
const DOMAIN_TYPOS = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gamil.com": "gmail.com",
  "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.co": "gmail.com", "gmail.cm": "gmail.com",
  "gmail.con": "gmail.com", "gmail.om": "gmail.com", "gmail.comm": "gmail.com", "gmail.cmo": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.co": "hotmail.com", "hotmail.con": "hotmail.com",
  "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.co": "yahoo.com", "yahoo.con": "yahoo.com",
  "outlok.com": "outlook.com", "outllok.com": "outlook.com", "outlook.co": "outlook.com", "outlook.con": "outlook.com",
  "iclod.com": "icloud.com", "icloud.co": "icloud.com", "icoud.com": "icloud.com",
};

const lettersOf = (s) => s.toLowerCase().replace(/[^\p{L}]/gu, "");

// True for "ss", "aaaa", "ababab", "asdfgh" and similar key-mashing.
function isMash(text) {
  const letters = lettersOf(text);
  if (!letters) return false;
  const unique = new Set(letters).size;
  if (letters.length >= 2 && unique === 1) return true;
  if (letters.length >= 5 && unique === 2) return true;
  if (/(\p{L})\1{3,}/u.test(letters)) return true;
  return KEYBOARD_RUNS.some((run) => letters.includes(run));
}

export function checkName(value) {
  const name = String(value || "").trim().replace(/\s+/g, " ");
  if (!name) return "Write your name.";
  if (name.length > 60) return "Keep your name under 60 characters.";
  if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(name)) return "Use letters only in your name.";
  if (lettersOf(name).length < 2) return "Write your full name.";
  const words = name.toLowerCase().split(/[ .'-]+/).filter(Boolean);
  if (FILLER.has(name.toLowerCase()) || words.some((w) => FAKE_WORDS.has(w)) || isMash(name)) {
    return "Write your real name so I know who I'm replying to.";
  }
  return "";
}

export function checkEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  if (!email) return "Write your email address.";
  const m = /^([a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*)@((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24})$/.exec(email);
  if (!m) return "Write a full email address, like name@company.com.";
  const [, local, domain] = m;
  if (DOMAIN_TYPOS[domain]) return `Check the spelling. Did you mean ${local}@${DOMAIN_TYPOS[domain]}?`;
  if (BLOCKED_DOMAINS.has(domain)) return "Use an email address you check. Temporary and test inboxes can't get my reply.";
  const bare = local.split("+")[0].replace(/[0-9._-]/g, "");
  if ((FILLER.has(bare) && !ROLE_MAILBOXES.has(bare)) || FAKE_WORDS.has(bare) || [...FAKE_WORDS].some((w) => bare.startsWith(w)) || isMash(local)) {
    return "Use your real email address so my reply reaches you.";
  }
  if (domain === "gmail.com" || domain === "googlemail.com") {
    const plain = local.split("+")[0].replace(/\./g, "");
    if (plain.length < 6 || plain.length > 30 || !/^[a-z0-9]+$/.test(plain)) {
      return "That isn't a real Gmail address. Gmail names are 6 to 30 letters or numbers.";
    }
  }
  return "";
}

export function checkMessage(value) {
  const message = String(value || "").trim();
  if (!message) return "Tell me a little about the video you need.";
  if (message.length > 5000) return "Keep the message under 5,000 characters.";
  const words = message.toLowerCase().split(/\s+/).map(lettersOf).filter(Boolean);
  if (message.length < 20 || words.length < 4) {
    return "Add a little more detail: what the product is and what the video should do.";
  }
  const letters = lettersOf(message);
  const counts = words.reduce((m, w) => m.set(w, (m.get(w) || 0) + 1), new Map());
  const mostRepeated = Math.max(...counts.values());
  const fillerWords = words.filter((w) => FILLER.has(w) || FAKE_WORDS.has(w) || isMash(w)).length;
  if (
    letters.length < message.replace(/\s/g, "").length * 0.5 ||
    new Set(letters).size < 6 ||
    mostRepeated > words.length / 2 ||
    fillerWords > words.length / 2 ||
    (words.length < 8 && words.some((w) => FAKE_WORDS.has(w)))
  ) {
    return "Write the message in words so I can understand the project.";
  }
  return "";
}

export function checkAll(data) {
  const errors = {};
  const name = checkName(data.name);
  const email = checkEmail(data.email);
  const message = checkMessage(data.message);
  if (name) errors.name = name;
  if (email) errors.email = email;
  if (message) errors.message = message;
  return errors;
}
