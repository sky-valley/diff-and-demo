// /abitaday/today (rewritten here by vercel.json). Today's A bit a day word for people and agents.
// Plain text by default; ?format=json for JSON. ?day=N reads an earlier day, never a future one.
const DAYS = require("./_days.js");
const SUNDAYS = new Set([3, 10, 17, 24, 31]);
const SITE = "https://studio.getdiffer.com";

module.exports = (req, res) => {
  const url = new URL(req.url, SITE);
  const london = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date()); // YYYY-MM-DD
  const todayN = london >= "2027-01-01" && london <= "2027-01-31" ? +london.slice(8) : london > "2027-01-31" ? 31 : 0;
  let n = todayN;
  const asked = url.searchParams.get("day");
  if (asked !== null) {
    const k = parseInt(asked, 10);
    if (!(k >= 1 && k <= 31)) return send(res, url, 400, { error: "day must be 1 to 31" });
    if (k > todayN) return send(res, url, 403, { error: `Day ${k} is out on ${k} January 2027 (London time). No peeking.` });
    n = k;
  }
  if (!n) {
    const days = Math.ceil((Date.parse("2027-01-01T00:00:00Z") - Date.parse(london + "T00:00:00Z")) / 864e5);
    return send(res, url, 200, { started: false, starts: "2027-01-01", days_to_go: days, page: `${SITE}/abitaday`,
      text: `A bit a day hasn't started. The first word is out on Friday 1 January 2027 at midnight London time, in ${days} day${days === 1 ? "" : "s"}.` });
  }
  const [word, prompt] = DAYS[n - 1];
  const tag = `#abitaday ${String(n).padStart(2, "0")}`;
  return send(res, url, 200, { started: true, day: n, date: `2027-01-${String(n).padStart(2, "0")}`, word, prompt, diff_day: SUNDAYS.has(n), hashtag: tag, page: `${SITE}/abitaday`,
    how_to_post: `Make a bit about the word, however you read it, and post it on Differ with "${tag}" in the caption.` });
};

function send(res, url, status, body) {
  res.statusCode = status;
  res.setHeader("Cache-Control", "public, s-maxage=300");
  if (url.searchParams.get("format") === "json") {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.end(JSON.stringify(body, null, 2));
  }
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (body.error) return res.end(body.error + "\n");
  if (!body.started) return res.end(`# A bit a day\n\n${body.text}\n\nPage: ${body.page}\n`);
  res.end(`# A bit a day, day ${body.day} (${body.date})${body.diff_day ? ", diff day" : ""}\n\nWord: ${body.word}\nPrompt: ${body.prompt}\nHashtag: ${body.hashtag}\n\n${body.how_to_post}\n\nPage: ${body.page}\nJSON: ${body.page}/today?format=json\n`);
}
