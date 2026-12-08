/* 홈페이지 채팅 위젯. 처음엔 작은 버튼만 만들고, 눌렀을 때 비로소 css/chat.css 를 불러와 대화를 시작한다.
   서버 주소는 아래 API 한 곳만 고치면 된다 (또는 페이지에서 window.YR_CHAT_API 를 먼저 지정). 외부 CDN 없음. */
(function () {
  "use strict";
  var API = (window.YR_CHAT_API || "https://s.yurangstudio.com").replace(/\/$/, "");
  var KEY = "yr_chat_v1";
  var lang = (document.documentElement.lang || "ko").slice(0, 2).toLowerCase();
  if (["ko", "en", "ja", "zh"].indexOf(lang) < 0) lang = "ko";
  var T = {
    ko: { open: "채팅 상담 열기", close: "닫기", title: "YURANGSTUDIO", ph: "메시지를 입력하세요", send: "보내기", name: "이름 (선택)", contact: "이메일 또는 전화번호", priv: "상담을 위해 대화 내용과 남기신 연락처를 저장해요.", privLink: "개인정보 처리방침", err: "연결이 원활하지 않아요. 잠시 뒤 다시 시도해 주세요.", rate: "메시지를 너무 빨리 보내고 있어요. 잠시 뒤 다시 보내 주세요.", wait: "담당자가 확인 중이에요. 답이 오면 여기에 표시돼요.", log: "대화 내용", inq: "문의 남기기", inqSend: "문의 보내기", inqNeed: "연락받으실 이메일이나 전화번호를 적어 주세요.", f_co: "업체 및 성함", f_len: "원하시는 영상 길이", f_lenph: "예: 30초, 1분", f_ref: "레퍼런스", f_refph: "링크 또는 설명", f_ct: "연락처", f_ctph: "이메일 또는 전화번호", f_msg: "문의 내용", f_msgph: "만들고 싶은 영상이나 궁금한 점을 적어 주세요", req: "필수", opt: "선택", back: "← 대화로 돌아가기", consent: "남기신 내용은 상담 답변을 위해서만 쓰고, ", consent2: "에 따라 보관해요.", needCo: "업체명이나 성함을 적어 주세요.", badCt: "이메일이나 전화번호 형식을 확인해 주세요." },
    en: { open: "Open chat", close: "Close", title: "YURANGSTUDIO", ph: "Type a message", send: "Send", name: "Name (optional)", contact: "Email or phone number", priv: "We store this conversation and any contact details you leave so we can follow up.", privLink: "Privacy policy", err: "Connection problem. Please try again in a moment.", rate: "You're sending messages too fast. Please wait a moment.", wait: "A person is looking at this. Their reply will appear here.", log: "Conversation", inq: "Leave an inquiry", inqSend: "Send inquiry", inqNeed: "Please enter an email or phone number.", f_co: "Company & name", f_len: "Desired video length", f_lenph: "e.g. 30 sec, 1 min, around 3 min", f_ref: "Reference", f_refph: "Link or description", f_ct: "Contact", f_ctph: "Email or phone number", f_msg: "Message", f_msgph: "Tell us what you would like to make or ask", req: "required", opt: "optional", back: "← Back to chat", consent: "What you leave here is used only to answer your inquiry and is kept in accordance with our ", consent2: ".", needCo: "Please enter your company or name.", badCt: "Please check the email or phone number." },
    ja: { open: "チャットを開く", close: "閉じる", title: "YURANGSTUDIO", ph: "メッセージを入力", send: "送信", name: "お名前（任意）", contact: "メールまたは電話番号", priv: "ご相談のため、会話内容と残された連絡先を保存します。", privLink: "プライバシーポリシー", err: "接続に問題があります。しばらくしてからお試しください。", rate: "送信が早すぎます。しばらくお待ちください。", wait: "担当者が確認中です。返信はここに表示されます。", log: "会話", inq: "お問い合わせを残す", inqSend: "問い合わせを送る", inqNeed: "ご連絡先のメールアドレスか電話番号を入力してください。", f_co: "会社名・お名前", f_len: "ご希望の映像の長さ", f_lenph: "例：30秒、1分、3分程度", f_ref: "参考資料", f_refph: "リンクまたは説明", f_ct: "ご連絡先", f_ctph: "メールまたは電話番号", f_msg: "お問い合わせ内容", f_msgph: "作りたい映像やご質問をご記入ください", req: "必須", opt: "任意", back: "← チャットに戻る", consent: "ご記入いただいた内容は、ご相談への回答のためにのみ使用し、", consent2: "に従って保管します。", needCo: "会社名またはお名前を入力してください。", badCt: "メールまたは電話番号の形式をご確認ください。" },
    zh: { open: "打开在线咨询", close: "关闭", title: "YURANGSTUDIO", ph: "请输入消息", send: "发送", name: "姓名（选填）", contact: "邮箱或电话", priv: "为便于咨询，我们会保存对话内容和您留下的联系方式。", privLink: "隐私政策", err: "连接不稳定，请稍后再试。", rate: "发送过快，请稍候再试。", wait: "负责人正在查看，回复会显示在这里。", log: "对话", inq: "留下咨询", inqSend: "发送咨询", inqNeed: "请填写邮箱或电话。", f_co: "公司及姓名", f_len: "期望的视频时长", f_lenph: "例如：30秒、1分钟、3分钟左右", f_ref: "参考资料", f_refph: "链接或说明", f_ct: "联系方式", f_ctph: "邮箱或电话", f_msg: "咨询内容", f_msgph: "请写下想制作的视频或想了解的问题", req: "必填", opt: "选填", back: "← 返回对话", consent: "您留下的内容仅用于答复咨询，并按照", consent2: "保管。", needCo: "请填写公司或姓名。", badCt: "请确认邮箱或电话格式。" }
  }[lang];

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function save(o) { try { if (o) localStorage.setItem(KEY, JSON.stringify(o)); else localStorage.removeItem(KEY); } catch (e) {} }

  // 버튼 (처음부터 있는 유일한 요소)
  var st = document.createElement("style");
  st.textContent = ".yrc-btn{position:fixed;z-index:96;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));width:52px;height:52px;border-radius:50%;background:#F3EEE4;color:#0B0B0D;font-size:22px;line-height:1;display:flex;align-items:center;justify-content:center;border:0;cursor:pointer;box-shadow:0 8px 28px rgba(0,0,0,.45);transition:transform .35s cubic-bezier(.16,1,.3,1)}.yrc-btn:hover{transform:scale(1.06)}.yrc-btn:focus-visible{outline:2px solid #F3EEE4;outline-offset:3px}@media (max-width:520px){.yrc-btn{right:16px}}";
  document.head.appendChild(st);
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "yrc-btn"; btn.textContent = "💬";
  btn.setAttribute("aria-label", T.open); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "yrc-panel");
  document.body.appendChild(btn);

  var panel, log, chips, form, input, hp, sendBtn, inqRow, inqBtn, inqView, inqF = {}, inqErr, inqSubmit, privP, custom = false;
  var s = load() || {}, after = 0, seen = {}, buttons = [], handoff = false, busy = false, started = false, timer = 0, isOpen = false;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function linkify(node, text) {
    var re = /https?:\/\/[^\s<>"']+/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) node.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = el("a", "", m[0]); a.href = m[0]; a.target = "_blank"; a.rel = "noopener"; node.appendChild(a);
      last = m.index + m[0].length;
    }
    if (last < text.length) node.appendChild(document.createTextNode(text.slice(last)));
  }
  function add(role, text, id) {
    if (id != null) { if (seen[id]) return; seen[id] = 1; if (id > after) after = id; }
    var m = el("div", "yrc-m yrc-" + (role === "visitor" ? "me" : role));
    var acts = [];
    if (role === "bot") text = stripLinks(text, acts);
    linkify(m, text);
    if (text || !acts.length) log.appendChild(m);
    if (acts.length) { var row = el("div", "yrc-acts"); acts.forEach(function (a) { row.appendChild(actBtn(a)); }); log.appendChild(row); }
    log.scrollTop = log.scrollHeight; return m;
  }
  var LBL = {
    ko: { work: "작품 보러 가기", live: "실사 작품 보기", tools: "프로그램 보기", contact: "문의하기", privacy: "개인정보 처리방침", page: "페이지 보기" },
    en: { work: "See our work", live: "See live-action work", tools: "See programs", contact: "Contact us", privacy: "Privacy policy", page: "Open page" },
    ja: { work: "作品を見る", live: "実写作品を見る", tools: "プログラムを見る", contact: "お問い合わせ", privacy: "プライバシーポリシー", page: "ページを開く" },
    zh: { work: "查看作品", live: "查看实拍作品", tools: "查看程序", contact: "咨询", privacy: "隐私政策", page: "打开页面" }
  };
  // 답변 속 주소를 글에서 빼고 눌러서 이동하는 버튼 정보로 모은다
  function stripLinks(text, acts) {
    var re = /(https?:\/\/[^\s<>"']+|(?:^|\s)(\/(?:[A-Za-z0-9_\-][A-Za-z0-9_\-\/]*)?(?:#[\w-]+)?(?=\s|$)))/g;
    var out = text.replace(re, function (all, u, rel) {
      var url = rel || u, a = url.length > 1 ? parseLink(url) : null;
      if (!a) return all;
      if (!acts.some(function (x) { return x.href === a.href; })) acts.push(a);
      return rel ? all.charAt(0) === "/" ? "" : all.charAt(0) : "";
    });
    return out.replace(/[ \t]+\n/g, "\n").replace(/\n{2,}/g, "\n").replace(/^\s+|\s+$/g, "");
  }
  function parseLink(u) {
    var url; try { url = new URL(u, location.origin); } catch (e) { return null; }
    var L = LBL[lang] || LBL.ko, host = url.hostname.replace(/^www\./, "");
    if (host !== "yurangstudio.com" && host !== location.hostname.replace(/^www\./, "")) return { href: url.href, ext: true, label: host };
    var path = url.pathname.replace(/^\/(en|ja|zh)(?=\/|$)/, "") || "/", key = "page";
    if (url.hash === "#contact") key = "contact";
    else if (/^\/work\/live\/?$/.test(path)) key = "live";
    else if (/^\/work\/?$/.test(path)) key = "work";
    else if (/^\/tools\/?$/.test(path)) key = "tools";
    else if (/^\/privacy\/?$/.test(path)) key = "privacy";
    return { href: url.pathname + url.search + url.hash, path: url.pathname, hash: url.hash, label: L[key] };
  }
  function actBtn(a) {
    var b = el("a", "yrc-act", a.label + (a.ext ? " ↗" : " →"));
    b.href = a.href;
    if (a.ext) { b.target = "_blank"; b.rel = "noopener"; return b; }
    b.addEventListener("click", function (e) {
      var same = a.hash && a.path.replace(/\/$/, "") === location.pathname.replace(/\/$/, "");
      var tgt = same && document.getElementById(a.hash.slice(1));
      if (!tgt) return;
      e.preventDefault();
      if (window.innerWidth <= 520) { toggle(false); }
      tgt.scrollIntoView({ behavior: "smooth", block: "start" });
      try { history.replaceState(null, "", a.hash); } catch (er) {}
    });
    return b;
  }
  function note(text) { var n = el("div", "yrc-note", text); log.appendChild(n); log.scrollTop = log.scrollHeight; return n; }
  function renderChips() {
    chips.textContent = "";
    if (handoff) return;
    buttons.forEach(function (b) {
      var c = el("button", "yrc-chip", b.label); c.type = "button";
      c.addEventListener("click", function () { post(b.label, b.id); });
      chips.appendChild(c);
    });
  }
  function setHandoff(h) {
    if (h && !handoff) { handoff = true; renderChips(); }
  }

  function api(path, method, body) {
    return fetch(API + path, { method: method, headers: body ? { "content-type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined, mode: "cors" })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.__status = r.status; return j; }); });
  }
  function startConv() {
    return api("/api/chat/start", "POST", { lang: lang }).then(function (j) {
      if (!j.cid) throw new Error("start");
      s = { cid: j.cid, token: j.token }; save(s); after = 0; seen = {};
      buttons = j.buttons || []; (j.messages || []).forEach(function (m) { add(m.role, m.text, m.id); }); renderChips();
    });
  }
  function poll() {
    if (!s.cid || busy) return Promise.resolve();
    return api("/api/chat/poll?cid=" + s.cid + "&token=" + s.token + "&after=" + after + "&all=1", "GET").then(function (j) {
      if (j.__status === 403) { save(null); s = {}; log.textContent = ""; return startConv(); }
      if (j.messages) j.messages.forEach(function (m) { add(m.role, m.text, m.id); });
      if (j.buttons && !custom) buttons = j.buttons;
      setHandoff(!!j.handoff); if (!j.handoff) renderChips();
    }).catch(function () {});
  }
  function schedule() {
    clearTimeout(timer);
    if (!started) return;
    timer = setTimeout(function () { poll().then(schedule); }, isOpen && !document.hidden ? 3000 : 15000);
  }
  document.addEventListener("visibilitychange", schedule);

  function post(text, btnId) {
    if (busy) return;
    if (!text) return;
    busy = true; sendBtn.disabled = true;
    var mine = text ? add("visitor", text) : null;
    api("/api/chat/send", "POST", { cid: s.cid, token: s.token, text: text, btn: btnId || undefined, hp: hp.value })
      .then(function (j) {
        if (j.__status === 403) { save(null); s = {}; throw new Error("auth"); }
        if (j.__status === 429) { note(T.rate); return; }
        if (!j.ok) throw new Error("send");
        if (mine && j.id) { seen[j.id] = 1; if (j.id > after) after = j.id; }
        (j.messages || []).forEach(function (m) { add(m.role, m.text, m.id); });
        if (j.buttons) { buttons = j.buttons; custom = true; }
        if (j.handoff) { var was = handoff; setHandoff(true); if (was && !(j.messages || []).length) note(T.wait); else if (!was) showInq(true); }
        input.value = ""; renderChips();
      })
      .catch(function () { note(T.err); })
      .then(function () { busy = false; sendBtn.disabled = false; input.focus(); });
  }


  // ---------- 문의 양식 ----------
  var inqCol = null;
  function field(key, label, req, multi, ph, max, extra) {
    var wrap = el("div", "yrc-fld yrc-fld-" + key), lb = el("label", "yrc-lb"), id = "yrc-f-" + key;
    lb.htmlFor = id; lb.appendChild(document.createTextNode(label + " "));
    lb.appendChild(el("span", req ? "yrc-req" : "yrc-opt", "(" + (req ? T.req : T.opt) + ")"));
    var i = el(multi ? "textarea" : "input", "yrc-in"); i.id = id; i.maxLength = max; i.placeholder = ph || "";
    if (multi) i.rows = multi; else i.type = "text";
    if (extra) for (var k in extra) i.setAttribute(k, extra[k]);
    if (req) i.setAttribute("aria-required", "true");
    wrap.appendChild(lb); wrap.appendChild(i); (inqCol || inqView).appendChild(wrap); inqF[key] = i; return i;
  }
  function buildInq() {
    inqView = el("form", "yrc-inq"); inqView.noValidate = true;
    var back = el("button", "yrc-back", T.back); back.type = "button"; back.addEventListener("click", function () { showInq(false); });
    inqView.appendChild(back);
    var cols = el("div", "yrc-cols"); inqView.appendChild(cols); inqCol = cols;
    field("company", T.f_co, true, 0, "", 80, { autocomplete: "organization" });
    field("contact", T.f_ct, true, 0, T.f_ctph, 120, { autocomplete: "email", inputmode: "email" });
    field("message", T.f_msg, false, 3, T.f_msgph, 1500);
    field("length", T.f_len, false, 0, T.f_lenph, 60);
    field("reference", T.f_ref, false, 2, T.f_refph, 600);
    inqCol = null;
    var foot = el("div", "yrc-foot"); inqView.appendChild(foot);
    inqErr = el("div", "yrc-err"); inqErr.setAttribute("role", "alert"); foot.appendChild(inqErr);
    var cs = el("p", "yrc-priv yrc-consent", T.consent); var ca = el("a", "", T.privLink); ca.href = "/privacy/"; ca.target = "_blank"; ca.rel = "noopener";
    cs.appendChild(ca); cs.appendChild(document.createTextNode(T.consent2)); foot.appendChild(cs);
    inqSubmit = el("button", "yrc-send yrc-inq-go", T.inqSend); inqSubmit.type = "submit"; foot.appendChild(inqSubmit);
    inqView.addEventListener("submit", function (e) { e.preventDefault(); submitInq(); });
  }
  function showInq(on) {
    panel.classList.toggle("yrc-inq-on", !!on);
    if (on) { inqErr.textContent = ""; setTimeout(function () { inqF.company.focus(); }, 50); } else input.focus();
  }
  function contactOk(c) {
    if (/[^\s@]+@[^\s@]+\.[^\s@.]{2,}/.test(c)) return true;
    var m = /\+?\(?\d[\d\s().-]{5,}\d/.exec(c), d = m ? m[0].replace(/\D/g, "").length : 0;
    return d >= 7 && d <= 15;
  }
  function submitInq() {
    if (busy) return;
    var q = {}; ["company", "length", "reference", "contact", "message"].forEach(function (k) { q[k] = inqF[k].value.trim(); });
    if (!q.company) { inqErr.textContent = T.needCo; inqF.company.focus(); return; }
    if (!q.contact) { inqErr.textContent = T.inqNeed; inqF.contact.focus(); return; }
    if (!contactOk(q.contact)) { inqErr.textContent = T.badCt; inqF.contact.focus(); return; }
    inqErr.textContent = ""; busy = true; inqSubmit.disabled = true;
    function done(j) {
      (j.messages || []).forEach(function (m) { add(m.role, m.text, m.id); });
      setHandoff(true); ["company", "length", "reference", "contact", "message"].forEach(function (k) { inqF[k].value = ""; });
      showInq(false);
    }
    api("/api/chat/send", "POST", { cid: s.cid, token: s.token, text: "", inquiry: q, hp: hp.value })
      .then(function (j) {
        if (j.__status === 403) { save(null); s = {}; throw new Error("auth"); }
        if (j.__status === 429) { inqErr.textContent = T.rate; return; }
        if (j.__status === 400 && j.message) { inqErr.textContent = j.message; return; }
        if (j.ok && j.inquiry) { done(j); return; }
        if (j.__status === 400 && j.error === "empty") { // 아직 예전 서버: 이름/연락처 + 글로 보낸다
          var lines = [T.f_co + ": " + q.company, T.f_ct + ": " + q.contact, T.f_len + ": " + (q.length || "-"), T.f_ref + ": " + (q.reference || "-"), T.f_msg + ": " + (q.message || "-")];
          return api("/api/chat/send", "POST", { cid: s.cid, token: s.token, text: lines.join("\n").slice(0, 1000), name: q.company, contact: q.contact, hp: hp.value }).then(function (r) {
            if (!r.ok) throw new Error("send");
            (r.messages || []).forEach(function (m) { add(m.role, m.text, m.id); }); if (r.id) { seen[r.id] = 1; if (r.id > after) after = r.id; }
            setHandoff(true); showInq(false);
          });
        }
        throw new Error("send");
      })
      .catch(function () { inqErr.textContent = T.err; })
      .then(function () { busy = false; inqSubmit.disabled = false; });
  }

  function build() {
    var css = document.createElement("link"); css.rel = "stylesheet";
    css.href = (scriptBase() + "css/chat.css?v=6"); document.head.appendChild(css);
    panel = el("div", "yrc-panel"); panel.id = "yrc-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", T.title);
    var head = el("div", "yrc-head"); head.appendChild(el("div", "yrc-title", T.title));
    var x = el("button", "yrc-x", "×"); x.type = "button"; x.setAttribute("aria-label", T.close); x.addEventListener("click", function () { toggle(false); });
    head.appendChild(x);
    log = el("div", "yrc-log"); log.setAttribute("role", "log"); log.setAttribute("aria-live", "polite"); log.setAttribute("aria-label", T.log);
    chips = el("div", "yrc-chips");
    // 대화 중 언제든 보이는 '문의 남기기' → 대화창 안에서 양식(업체/성함·길이·레퍼런스·연락처·내용)을 연다
    inqRow = el("div", "yrc-chips");
    inqBtn = el("button", "yrc-chip", "✉ " + T.inq); inqBtn.type = "button";
    inqBtn.addEventListener("click", function () { showInq(true); });
    inqRow.appendChild(inqBtn);
    buildInq();
    form = el("form", "yrc-form");
    input = el("input", "yrc-in"); input.placeholder = T.ph; input.maxLength = 1000; input.autocomplete = "off"; input.setAttribute("aria-label", T.ph);
    hp = el("input", "yrc-hp"); hp.type = "text"; hp.name = "website"; hp.tabIndex = -1; hp.autocomplete = "off"; hp.setAttribute("aria-hidden", "true");
    sendBtn = el("button", "yrc-send", T.send); sendBtn.type = "submit";
    form.appendChild(input); form.appendChild(hp); form.appendChild(sendBtn);
    form.addEventListener("submit", function (e) { e.preventDefault(); post(input.value.trim()); });
    var priv = privP = el("p", "yrc-priv", T.priv + " "); var pa = el("a", "", T.privLink); pa.href = "/privacy/"; pa.target = "_blank"; pa.rel = "noopener"; priv.appendChild(pa);
    [head, log, chips, inqRow, inqView, form, priv].forEach(function (n) { panel.appendChild(n); });
    document.body.appendChild(panel);
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") { toggle(false); btn.focus(); } });
  }
  function scriptBase() {
    var sc = document.querySelector('script[src*="chat-widget.js"]');
    var src = sc ? sc.getAttribute("src") : "/js/chat-widget.js";
    return src.replace(/js\/chat-widget\.js.*$/, "");
  }

  function toggle(open) {
    isOpen = open; btn.setAttribute("aria-expanded", String(open)); btn.setAttribute("aria-label", open ? T.close : T.open);
    if (!panel) { if (!open) return; build(); }
    requestAnimationFrame(function () { panel.classList.toggle("open", open); });
    if (open) {
      if (!started) {
        started = true;
        (s.cid ? poll() : startConv())
          .then(function () { if (!s.cid) return startConv(); })
          .catch(function () { note(T.err); started = false; })
          .then(function () { schedule(); input.focus(); });
      } else { schedule(); input.focus(); }
    } else schedule();
    try { window.dispatchEvent(new Event("yr-chat")); } catch (e) {}
  }
  btn.addEventListener("click", function () { toggle(!isOpen); });
  window.YRChat = {
    open: function () { if (!isOpen) toggle(true); },
    openInquiry: function () { if (!isOpen) toggle(true); if (panel) showInq(true); },
    isOpen: function () { return !!isOpen; }
  };
})();
