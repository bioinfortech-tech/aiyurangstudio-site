// 방문 통계 비콘: 페이지 경로·유입 경로·언어·화면 폭·쿼리 파라미터 이름(값 제외)·utm_medium/campaign 만 보낸다 (IP는 서버에 저장하지 않음). DNT/GPC 켜져 있으면 보내지 않는다.
(function () {
  var HOST = "https://s.yurangstudio.com";
  try {
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl) return;
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
    var sp = new URLSearchParams(location.search);
    var q = sp.get("utm_source") || "";
    // 파라미터 이름만 보낸다 (값은 클릭 ID 등이 섞일 수 있어 보내지 않음). utm_medium/utm_campaign 만 값도 보냄
    var seen = {}, names = [];
    sp.forEach(function (v, n) {
      n = n.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30);
      if (n && !seen[n]) { seen[n] = 1; names.push(n); }
    });
    names = names.sort().slice(0, 8);
    var d = JSON.stringify({ p: location.pathname, r: document.referrer, l: navigator.language, w: screen.width, u: q,
      k: names.join(","), m: (sp.get("utm_medium") || "").toLowerCase().slice(0, 40), c: (sp.get("utm_campaign") || "").toLowerCase().slice(0, 40) });
    var url = HOST + "/api/hit";
    if (!(navigator.sendBeacon && navigator.sendBeacon(url, d))) fetch(url, { method: "POST", body: d, keepalive: true, mode: "cors", credentials: "omit" });
  } catch (e) {}
})();
