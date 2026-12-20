/* @team.player0 — Link in bio
   All content is rendered from links.json. Edit that file to update links. */
(function () {
  "use strict";

  var ICONS = {
    verified:
      '<svg class="verified" viewBox="0 0 24 24" aria-label="Verified" role="img"><path fill="#3B9EFF" d="M12 1.8l2.5 1.9 3.1-.2 1 3 2.8 1.5-.9 3 .9 3-2.8 1.5-1 3-3.1-.2L12 22.2l-2.5-1.9-3.1.2-1-3-2.8-1.5.9-3-.9-3 2.8-1.5 1-3 3.1.2z"/><path fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="M8 12.3l2.7 2.7L16 9.7"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4.5 7.5L12 13l7.5-5.5"/></svg>',
    chevron:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>',
    doc:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v4h4M8.5 12h7M8.5 16h5"/></svg>',
    flame:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c.6 3.2-2.4 4.4-2.4 7.4 0 1-.8 1.6-1.6 1.6C7 12 6 10.6 6 8.6 4.7 10.3 4 12.3 4 14a8 8 0 0 0 16 0c0-4.6-3.6-7.3-8-11z"/><path d="M12 21a4 4 0 0 0 4-4c0-2-1.7-3-4-5.2-2.3 2.2-4 3.2-4 5.2a4 4 0 0 0 4 4z"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    ramen:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0z"/><path d="M8.5 11.5c0-1.8 1-2.6 1-4M12 11.5c0-2 1.2-2.8 1.2-4.6M15.5 11.5c0-1.6.9-2.4.9-3.6"/><path d="M8 20h8"/></svg>',
    sauce:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3h4v2.5l1.6 2.2V19a2 2 0 0 1-2 2h-3.2a2 2 0 0 1-2-2V7.7L10 5.5z"/><path d="M10.6 12.5h2.8"/></svg>',
    dice:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.1" fill="currentColor" stroke="none"/></svg>',
    threads:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.8 12.2a3.9 3.9 0 1 1-1.1-2.7c1.4 1.1 1.5 4.7.2 6-1 .9-2.3.6-2.9-.2"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17" cy="7" r="1.2" fill="currentColor" stroke="none"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.2l5 2.8-5 2.8z" fill="currentColor" stroke="none"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.46"/><path d="M14 4c.5 2.4 2.1 3.8 4.5 4"/></svg>'
  };

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (e) {
        reject(e);
      }
    });
  }

  function mailtoHref(contact) {
    var href = "mailto:" + contact.email;
    var params = [];
    if (contact.mailSubject) params.push("subject=" + encodeURIComponent(contact.mailSubject));
    if (contact.mailBody) params.push("body=" + encodeURIComponent(contact.mailBody));
    return params.length ? href + "?" + params.join("&") : href;
  }

  function renderProfile(p) {
    var el = document.getElementById("profile");
    var statsHtml = (p.stats || [])
      .map(function (s) {
        return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>";
      })
      .join("");
    var monogram = "P0";
    el.innerHTML =
      '<div class="avatar" aria-hidden="true"><div class="avatar-inner">' + esc(monogram) + "</div></div>" +
      '<div class="handle-row"><span class="handle">' + esc(p.handle) + "</span>" + (p.verified ? ICONS.verified : "") + "</div>" +
      '<h1 class="name">' + esc(p.name) + "</h1>" +
      '<p class="tagline"><span class="flag">' + esc(p.flag) + "</span>" + esc(p.tagline) + "</p>" +
      (p.bio ? '<p class="bio">' + esc(p.bio) + "</p>" : "") +
      '<div class="stats">' + statsHtml + "</div>";
  }

  function renderCollab(contact) {
    var el = document.getElementById("collab");
    var href = mailtoHref(contact);
    el.innerHTML =
      '<a class="collab-main" href="' + esc(href) + '" aria-label="광고·협찬 문의 이메일 보내기">' +
        '<span class="icon-box">' + ICONS.mail + "</span>" +
        '<span class="collab-text">' +
          '<span class="collab-title">Brand Collab &amp; Media Kit</span>' +
          '<span class="collab-sub" style="display:block">광고 · 협찬 · 미디어킷 문의</span>' +
          '<span class="collab-email" style="display:block">' + esc(contact.email) + "</span>" +
        "</span>" +
        '<span class="chevron" aria-hidden="true">' + ICONS.arrowUpRight + "</span>" +
      "</a>" +
      '<div class="collab-actions">' +
        '<button class="btn primary" type="button" id="open-mediakit">' + ICONS.doc + "Media Kit 보기</button>" +
        '<button class="btn ghost" type="button" id="copy-email">' + ICONS.copy + "이메일 복사</button>" +
      "</div>";

    el.querySelector("#copy-email").addEventListener("click", function () {
      copyText(contact.email)
        .then(function () {
          toast("이메일 주소가 복사됐어요");
        })
        .catch(function () {
          toast("복사가 안 되면 주소를 길게 눌러 복사해 주세요");
        });
    });

    el.querySelector("#open-mediakit").addEventListener("click", openMediaKit);
  }

  var state = { data: null, tab: 0 };

  function renderPicks() {
    var picks = state.data.picks;
    var el = document.getElementById("picks");
    var tabsHtml = picks.tabs
      .map(function (t, i) {
        return (
          '<button class="tab" type="button" role="tab" id="tab-' + esc(t.id) + '" aria-selected="' + (i === state.tab) + '" aria-controls="pick-list" data-index="' + i + '">' +
          '<span class="flag" aria-hidden="true">' + esc(t.flag) + "</span>" + esc(t.label) +
          ' <span class="plat">· ' + esc(t.platform) + "</span>" +
          "</button>"
        );
      })
      .join("");

    el.innerHTML =
      '<div class="picks-head">' +
        '<span class="icon-box" style="background:rgba(255,138,31,.14);border-color:rgba(255,138,31,.28);color:var(--orange)">' + ICONS.flame + "</span>" +
        '<div><div class="picks-title">' + esc(picks.title) + '</div><div class="picks-sub">' + esc(picks.sub) + "</div></div>" +
      "</div>" +
      '<div class="tabs" role="tablist" aria-label="판매처 선택">' + tabsHtml + "</div>" +
      '<ul class="pick-list" id="pick-list" role="tabpanel" aria-labelledby="tab-' + esc(picks.tabs[state.tab].id) + '"></ul>' +
      '<div class="disclosure" id="pick-disclosure"></div>';

    el.querySelectorAll(".tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = Number(btn.getAttribute("data-index"));
        if (i === state.tab) return;
        state.tab = i;
        el.querySelectorAll(".tab").forEach(function (b) {
          b.setAttribute("aria-selected", String(Number(b.getAttribute("data-index")) === i));
        });
        renderPickList();
      });
    });

    renderPickList();
  }

  function renderPickList() {
    var picks = state.data.picks;
    var tab = picks.tabs[state.tab];
    var list = document.getElementById("pick-list");
    var panel = document.getElementById("pick-list");
    panel.setAttribute("aria-labelledby", "tab-" + tab.id);

    list.innerHTML = (tab.items || [])
      .map(function (item) {
        var active = !!item.url;
        var thumb = '<span class="pick-thumb" aria-hidden="true">' + (ICONS[item.icon] || ICONS.ramen) + "</span>";
        var text =
          '<span class="pick-info">' +
            '<span class="pick-name">' + esc(item.name) + '</span>' +
            '<span class="pick-en">' + esc(item.en) + '</span>' +
            '<span class="pick-desc">' + esc(item.desc) + '</span>' +
          '</span>';
        if (active) {
          return (
            '<li><a class="pick-row" href="' + esc(item.url) + '" target="_blank" rel="sponsored noopener noreferrer">' +
            thumb + text +
            '<span class="pill go">' + esc(picks.goLabel) + ICONS.arrowUpRight + "</span>" +
            "</a></li>"
          );
        }
        return (
          '<li><button class="pick-row is-soon" type="button" data-soon="' + esc(picks.emptyToast) + '">' +
          thumb + text +
          '<span class="pill soon">' + esc(state.data.soonLabel) + "</span>" +
          "</button></li>"
        );
      })
      .join("");

    var disc = document.getElementById("pick-disclosure");
    disc.innerHTML =
      '<div class="disclosure-label"><span class="dot mint"></span>제휴 안내 · ' + esc(tab.platform) + "</div>" +
      "<p>" + esc(tab.disclosure) + "</p>";
  }

  function renderChannels() {
    var d = state.data;
    var el = document.getElementById("channels");
    el.innerHTML = "<ul>" + (d.channels || [])
      .map(function (ch) {
        var active = !!ch.url;
        var icon = '<span class="ch-icon" aria-hidden="true">' + (ICONS[ch.id] || ICONS.threads) + "</span>";
        var text =
          '<span style="flex:1;min-width:0"><span class="ch-name" style="display:block">' + esc(ch.name) + "</span>" +
          '<span class="ch-handle" style="display:block">' + esc(ch.handle) + "</span></span>";
        if (active) {
          return (
            '<li><a class="channel-row" href="' + esc(ch.url) + '" target="_blank" rel="noopener noreferrer">' +
            icon + text + '<span class="ch-arrow" aria-hidden="true">' + ICONS.arrowUpRight + "</span></a></li>"
          );
        }
        return (
          '<li><button class="channel-row ch-row is-soon" type="button" data-soon="' + esc(d.channelsEmptyToast) + '">' +
          icon + text + '<span class="pill soon">' + esc(d.soonLabel) + "</span></button></li>"
        );
      })
      .join("") + "</ul>";
  }

  function renderFooter(contact, footer) {
    var el = document.getElementById("footer");
    el.innerHTML =
      '<a class="f-mail" href="' + esc(mailtoHref(contact)) + '">' + esc(contact.email) + "</a>" +
      '<div class="copy">' + esc(footer.copyright) + "</div>";
  }

  function renderMediaKit(d) {
    var mk = d.mediaKit;
    var contact = d.contact;
    var dialog = document.getElementById("mediakit");

    var statsHtml = (mk.stats || [])
      .map(function (s) {
        return '<div class="mk-stat ' + esc(s.tone || "") + '"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>";
      })
      .join("");

    var reelsHtml = (mk.topReels || [])
      .map(function (r) {
        return (
          '<div class="reel-row">' +
            '<span class="reel-rank">' + esc(r.rank) + "</span>" +
            '<span class="reel-track"><span class="reel-fill" style="width:' + Math.max(0, Math.min(100, Number(r.ratio) || 0)) + '%"></span>' +
              '<span class="reel-val">' + esc(r.views) + "</span></span>" +
            '<span class="reel-en">' + esc(r.en) + "</span>" +
          "</div>"
        );
      })
      .join("");

    var formatsHtml = (mk.formatLines || [])
      .map(function (line) {
        return '<p class="mk-text">· ' + esc(line) + "</p>";
      })
      .join("");

    var areasHtml = (mk.collabAreas || [])
      .map(function (a) {
        return '<span class="mk-tag">' + esc(a) + "</span>";
      })
      .join("");

    dialog.innerHTML =
      '<div class="sheet-head">' +
        '<div><div class="sheet-eyebrow">CREATOR MEDIA KIT</div><h2 class="sheet-title" id="mk-title">@team.player0</h2>' +
          '<div class="mk-who">' + esc(d.profile.name) + " · " + esc(d.profile.flag) + " " + esc(d.profile.tagline) + "</div></div>" +
        '<button class="sheet-close" type="button" id="mk-close" aria-label="닫기">' + ICONS.close + "</button>" +
      "</div>" +
      '<div class="sheet-scroll">' +
        '<div class="mk-grid">' + statsHtml + "</div>" +

        '<div class="mk-block">' +
          '<h3 class="mk-h">' + esc(mk.topReelsTitle) + "</h3>" +
          '<p class="mk-note">' + esc(mk.topReelsNote) + "</p>" +
          '<div class="reel-list">' + reelsHtml + "</div>" +
        "</div>" +

        '<div class="mk-block">' +
          '<h3 class="mk-h mint">' + esc(mk.formatTitle) + "</h3>" +
          formatsHtml +
        "</div>" +

        '<div class="mk-block">' +
          '<h3 class="mk-h mint">' + esc(mk.collabTitle) + "</h3>" +
          '<div class="mk-tags">' + areasHtml + "</div>" +
        "</div>" +

        '<div class="mk-cta">' +
          '<a class="btn primary" href="' + esc(mailtoHref(contact)) + '">' + ICONS.mail + "이메일로 문의하기</a>" +
          '<button class="btn ghost" type="button" id="mk-copy">' + ICONS.copy + "주소 복사</button>" +
        "</div>" +
        '<p class="mk-foot">' + esc(mk.footNote) + "<br>" + esc(contact.email) + "</p>" +
      "</div>";

    dialog.querySelector("#mk-close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.querySelector("#mk-copy").addEventListener("click", function () {
      copyText(contact.email)
        .then(function () {
          toast("이메일 주소가 복사됐어요");
        })
        .catch(function () {
          toast("복사가 안 되면 주소를 길게 눌러 복사해 주세요");
        });
    });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  function openMediaKit() {
    var dialog = document.getElementById("mediakit");
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  // Coming Soon buttons → toast
  document.addEventListener("click", function (e) {
    var soon = e.target.closest ? e.target.closest("[data-soon]") : null;
    if (soon) {
      toast(soon.getAttribute("data-soon"));
    }
  });

  fetch("./links.json", { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) throw new Error("links.json " + r.status);
      return r.json();
    })
    .then(function (data) {
      state.data = data;
      renderProfile(data.profile);
      renderCollab(data.contact);
      renderPicks();
      renderChannels();
      renderFooter(data.contact, data.footer);
      renderMediaKit(data);
      document.documentElement.classList.add("ready");
    })
    .catch(function (err) {
      console.error(err);
      document.getElementById("profile").innerHTML =
        '<p style="color:#98A2B6;font-size:13px">페이지를 불러오지 못했어요. 잠시 후 새로고침해 주세요.</p>';
    });
})();
