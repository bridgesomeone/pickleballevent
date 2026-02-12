// ====== 設定（ここをあなたの運営情報に合わせて編集） ======
const EVENT = {
    // 次回開催日時（日本時間でOK）
    // 例: "2026-03-07T14:00:00+09:00"
    datetimeISO: "2026-03-07T14:00:00+09:00",
    dateLabel: "2026/03/22（日）",
    place: "新橋駅徒歩5分）",
    price: "2,000円（シューズ,ラケット貸出あり）",
    priceFirst: "3,000円",
    priceRepeat: "2,500円",
    contact: "（ここにメール/LINE/Instagram）",
    org: "（任意）"
};

// ====== DOM ======
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const modalBackdrop = $("#modalBackdrop");
const openBtns = [$("#openModalBtn"), $("#openModalBtnMobile")].filter(Boolean);
const closeBtn = $("#closeModalBtn");
const applyForm = $("#applyForm");
const countdownPill = $("#countdownPill");

// ====== 初期描画 ======
$("#eventDateText").textContent = EVENT.dateLabel;
$("#eventPlaceText").textContent = EVENT.place;
$("#eventPriceText").textContent = EVENT.price;
$("#priceFirst").textContent = EVENT.priceFirst;
$("#priceRepeat").textContent = EVENT.priceRepeat;
$("#contactText").textContent = EVENT.contact;
$("#orgText").textContent = EVENT.org;
$("#year").textContent = new Date().getFullYear();

// モバイルのみ右上CTAを出す（簡易）
const updateMobileCTA = () => {
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    $("#openModalBtnMobile").style.display = isMobile ? "inline-flex" : "none";
};
updateMobileCTA();
window.addEventListener("resize", updateMobileCTA);

// ====== Smooth scroll ======
document.documentElement.style.scrollBehavior = "smooth";

// ====== Modal control ======
const openModal = () => {
    modalBackdrop.style.display = "flex";
    document.body.style.overflow = "hidden";
    // focus
    setTimeout(() => $("#name").focus(), 50);
};
const closeModal = () => {
    modalBackdrop.style.display = "none";
    document.body.style.overflow = "";
};

openBtns.forEach(btn => btn.addEventListener("click", openModal));
closeBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
});
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.style.display === "flex") closeModal();
});

// CTA buttons
$$("[data-cta]").forEach(btn => {
    btn.addEventListener("click", () => {
        openModal();
        toast("参加申し込み", "フォームを開きました（デモ）");
    });
});

// ====== Countdown ======
const pad = (n) => String(n).padStart(2, "0");
const formatCountdown = (ms) => {
    if (ms <= 0) return "✅ 開催中/終了（次回日程を更新してください）";
    const sec = Math.floor(ms / 1000);
    const d = Math.floor(sec / 86400);
    const h = Math.floor((sec % 86400) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    return `⏳ 次回まで：${d}日 ${pad(h)}:${pad(m)}`;
};
const updateCountdown = () => {
    const now = Date.now();
    const target = new Date(EVENT.datetimeISO).getTime();
    countdownPill.textContent = formatCountdown(target - now);
};
updateCountdown();
setInterval(updateCountdown, 60 * 1000);

// ====== Form submit (demo) ======
applyForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const experience = $("#experience").value;
    const interest = $("#interest").value;
    const agree = $("#agree").checked;

    if (!name || !email || !experience || !interest || !agree) {
        toast("入力エラー", "必須項目を確認してください", true);
        return;
    }

    // ここで実運用する場合：
    // - fetch() でWebhookへPOST
    // - GoogleフォームのURLへ遷移
    // - LINE公式へリンク
    // などに差し替え

    toast("送信完了（ダミー）", "本番では送信先をフォーム/LINEに差し替えてください");
    applyForm.reset();
    closeModal();
});

// ====== Copy template ======
$("#copyTemplateBtn").addEventListener("click", async () => {
    const template =
        `【ピックルボール交流会 参加希望】
お名前：
参加希望日：${EVENT.dateLabel}
経験：未経験/少しだけ/経験あり
興味テーマ：健康/美容/キャリア/ビジネス/交流目的
ひとこと：`;

    try {
        await navigator.clipboard.writeText(template);
        toast("コピーしました", "LINEやDMに貼り付けて送れます");
    } catch {
        toast("コピーできませんでした", "ブラウザ設定をご確認ください", true);
    }
});

// ====== Toast ======
const toastEl = $("#toast");
let toastTimer = null;

function toast(title, msg, isError = false) {
    $("#toastTitle").textContent = title;
    $("#toastMsg").textContent = msg;
    toastEl.style.display = "block";
    toastEl.style.borderColor = isError ? "rgba(251,113,133,.7)" : "rgba(34,49,77,.9)";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.style.display = "none", 3200);
}