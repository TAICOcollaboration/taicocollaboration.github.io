// 参加者一覧: 「ウェブに公開」した Google スプレッドシート (CSV) を読み込んで表に表示する。
// 1行目は見出し、A列=氏名、B列=所属。
(function () {
  function parseCsv(text) {
    var rows = [], row = [], cell = "", quoted = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (quoted) {
        if (c !== '"') cell += c;
        else if (text[i + 1] === '"') { cell += '"'; i++; }
        else quoted = false;
      } else if (c === '"') quoted = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
      else if (c !== "\r") cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }

  var box = document.getElementById("attendees");
  var status = box.querySelector("p");
  var table = box.querySelector("table");

  fetch(box.dataset.csv)
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.text();
    })
    .then(function (text) {
      // 公開設定が誤っているとログイン画面などのHTMLが、関数の誤りでは #REF! などが返る
      if (/^\s*(<|"?#)/.test(text)) throw new Error("CSVではありません");
      var people = parseCsv(text).slice(1).filter(function (r) { return r[0] && r[0].trim(); });
      if (!people.length) { status.textContent = "まだ掲載されている参加者はいません。"; return; }
      people.forEach(function (r) {
        var tr = table.tBodies[0].insertRow();
        tr.insertCell().textContent = r[0].trim();
        tr.insertCell().textContent = (r[1] || "").trim();
      });
      table.hidden = false;
      status.hidden = true;
    })
    .catch(function (err) {
      console.error("参加者一覧:", err);
      status.textContent = "参加者一覧を読み込めませんでした。時間をおいて再読み込みしてください。";
    });
})();
