/* Shared motivational quotes for English full-score prep.
   Used by the home page and injected as a strip on the study pages. */
(function () {
  var Q = [
    ["Full marks are not luck. They are the sum of small, boring revisions done every single day.", "Topper's rule"],
    ["One RC passage a day is 365 passages a year. That is how full scores are built.", "Daily habit"],
    ["Success is the sum of small efforts, repeated day in and day out.", "Robert Collier"],
    ["It always seems impossible until it's done.", "Nelson Mandela"],
    ["The secret of getting ahead is getting started.", "Mark Twain"],
    ["Don't watch the clock; do what it does. Keep going.", "Sam Levenson"],
    ["Reels 30 minute ki, regret 3 saal ka. Phone rakho, passage uthao.", "Time check"],
    ["Every error you analyse today is one mark you will never lose in the exam.", "Error notebook"],
    ["Grammar rules don't care about your mood. Revise them anyway.", "Discipline"],
    ["The expert in anything was once a beginner.", "Helen Hayes"],
    ["Read the editorial today, own the RC tomorrow.", "Banking prep"],
    ["You don't need more time. You need fewer distractions.", "Focus"],
    ["Consistency beats intensity. 45 focused minutes daily beats 6 hours once a week.", "Study science"],
    ["Learning never exhausts the mind.", "Leonardo da Vinci"],
    ["Your future selection is hidden in your daily routine.", "Selection mindset"],
    ["Ek galti, ek note, ek revision. Yahi full score ka formula hai.", "Error log"],
    ["Wealth of vocabulary is built one word at a time. Learn five today.", "Vocab"],
    ["Discipline is choosing between what you want now and what you want most.", "Abraham Lincoln (attrib.)"],
    ["Hard work beats talent when talent doesn't work hard.", "Tim Notke"],
    ["Strive for progress, not perfection. Then keep progressing until it is perfect.", "Full-score mindset"],
    ["Mock mein galti karo, exam mein nahi.", "Mock test rule"],
    ["The best time to start was yesterday. The next best time is this minute.", "Start now"],
    ["Don't count the days. Make the days count.", "Muhammad Ali"],
    ["A cloze test is just grammar plus context. Practise both and it becomes free marks.", "Strategy"],
    ["Sleep, revise, repeat. Toppers aren't superhuman, just stubborn.", "Topper's rule"],
    ["You will never regret the hour you studied. You will always regret the hour you scrolled.", "Time check"],
    ["Quality is not an act, it is a habit.", "Aristotle (via Will Durant)"],
    ["Your competition is studying right now. Are you?", "Reality check"],
    ["Small daily improvements are the key to staggering long-term results.", "Compounding"],
    ["Aaj ka 1 ghanta = exam ke 5 marks. Hisaab simple hai.", "Time = Marks"]
  ];

  function pick(i) { return Q[((i % Q.length) + Q.length) % Q.length]; }
  function dayIndex() { var d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); }

  window.EEQuotes = { list: Q, pick: pick, today: function () { return pick(dayIndex()); }, dayIndex: dayIndex };

  /* Auto strip: any element with id="mq" becomes a rotating quote banner. */
  function mountStrip() {
    var el = document.getElementById("mq");
    if (!el) return;
    var css = document.createElement("style");
    css.textContent =
      "#mq{max-width:inherit;margin:4px 0 12px;padding:12px 16px 12px 46px;position:relative;border-radius:12px;" +
      "background:linear-gradient(120deg,var(--ac2),var(--card));border:1px solid var(--bd);font-family:system-ui,sans-serif;" +
      "cursor:pointer;transition:opacity .35s ease}" +
      "#mq:before{content:'\\201C';position:absolute;left:12px;top:-4px;font:700 2.6rem Georgia,serif;color:var(--ac);opacity:.8}" +
      "#mq q{quotes:none;display:block;font:italic 1rem/1.45 Georgia,serif;color:var(--tx)}" +
      "#mq small{display:block;margin-top:3px;color:var(--mu);font-size:.75rem;letter-spacing:.04em;text-transform:uppercase}" +
      "#mq.fade{opacity:0}";
    document.head.appendChild(css);
    var i = dayIndex();
    function show() {
      var q = pick(i);
      el.innerHTML = "<q></q><small></small>";
      el.querySelector("q").textContent = q[0];
      el.querySelector("small").textContent = "— " + q[1] + " · tap for next";
    }
    function next() { el.classList.add("fade"); setTimeout(function () { i++; show(); el.classList.remove("fade"); }, 350); }
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", "Motivational quote, tap for next");
    el.addEventListener("click", next);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } });
    show();
    setInterval(next, 20000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountStrip); else mountStrip();
})();
