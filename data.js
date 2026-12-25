// =========================================================
// 試験データ・解説・出題者コメント定義
// URLや解説本文をここに追加・編集するだけで全ページに反映されます
// =========================================================

const EXAMS = [
  // ---------- にじさんじ共通テスト ----------
  {
    id: "nijisanji-2026",
    series: "nijisanji",
    category: "main",
    title: "第5回 にじさんじ共通テスト",
    badges: [{ label: "分布データ有", type: "stats" }],
    image: "images/nijisanji-2026.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe0zAT-xDdBYhBjayMK4fa5vhpa47jo1EBWIuiEX5c0hnvVyA/viewform",
    postUrl: "https://x.com/Yamata0921/status/2012482899539599484",
    date: "2026年1月17日",
    duration: "30分",
    responses: "41802件",
    average: "73.1点",
    trend: "過去問出題内容",
    scope: "2025年12月31日時点の「にじさんじ」所属タレント",
    creatorComment:
      "最終回ということで、過去問を割と強く意識した出題形式になっています。これまで解いてくださった人が過去問から解けるという体験が非常に大学試験っぽいかなと思いました。\nこれまでの集大成を見せることができた問題集になったかなと思っております。"
  },
  {
    id: "nijisanji-2025",
    series: "nijisanji",
    category: "main",
    title: "第4回 にじさんじ共通テスト",
    badges: [{ label: "分布データ有", type: "stats" }],
    image: "images/nijisanji-2025.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdPMgYB5VN87IOnRwU4FKbMEA2WFMBwvz-DYJjAejlZhJUqmw/viewform",
    postUrl: "https://x.com/Yamata0921/status/1880590365159510314",
    date: "2025年1月18日",
    duration: "30分",
    responses: "37486件",
    average: "66.1点",
    trend: "ライバーへの主要イメージ",
    scope: "2024年12月31日時点の「にじさんじ」所属タレント",
    creatorComment:
      "第3問の文字ランキングは、歴代最高の出来になったと自負しております。正直言って奇跡的なかみ合わせが重なり、もうこれ以上の良問は作れないと思わされた問題です。\n昨年度の反省を生かし、共通テスト風にこだわりすぎず、解きやすい構成を目指しました。\n全シリーズの中で最もよくできた回だと思っています。"
  },
  {
    id: "nijisanji-2024",
    series: "nijisanji",
    category: "main",
    title: "第3回 にじさんじ共通テスト",
    badges: [{ label: "分布データ有", type: "stats" }],
    image: "images/nijisanji-2024.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdWOLZajCpUXhSlxvb9geBla9Qk9qaiE00vrtf1CqhILlZiBg/viewform",
    postUrl: "https://x.com/Yamata0921/status/1746127764439371841",
    date: "2024年1月13日",
    duration: "40分",
    responses: "33428件",
    average: "66.3点",
    trend: "ユニット（グループ）",
    scope: "2023年12月31日時点の「にじさんじ」所属タレント（〜みたらし団）",
    creatorComment:
      "この年はにじさんじ共通テストの中では最も反省の多い年でした。「共通テスト風」にこだわり、問題の形式も変えていく中で、読む量が増えてしまい、解く意欲が保てにくいクイズになってしまったと思います。\nアイデア自体は悪くなかったと思います。"
  },
  {
    id: "nijisanji-2023",
    series: "nijisanji",
    category: "main",
    title: "第2回 にじさんじ共通テスト",
    image: "images/nijisanji-2023.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScEXN5MXOYoxuqdc9NbXUd72xoJE1aXU-t3El9ULGdjb2JnwA/viewform",
    postUrl: "https://x.com/Yamata0921/status/1613868689828478977",
    date: "2023年1月13日",
    duration: "30分",
    responses: "49630件",
    average: "66.6点",
    trend: "ライバーの個性",
    scope: "2022年4月の統合前の「にじさんじ」所属タレント、Ranunculus、VOLTACTION、壱百満天原サロメ",
    creatorComment:
      "初めての試みとなる数学風の『ライバー列』を出題しました。今までにない観点の問題にできたため、かなり良い問題にできたかなと思っております。\nただし、数学風にクイズを作成するのは難易度が非常に高く、作問するのは慎重にいったほうがいいです。"
  },
  {
    id: "nijisanji-2022",
    series: "nijisanji",
    category: "main",
    title: "第1回 にじさんじ共通テスト",
    image: "images/nijisanji-2022.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfwH1GH0CBhHdUsZXK_N7xaqNqPVwyVqnay2M6cScQGDHwxQg/viewform",
    postUrl: "https://x.com/Yamata0921/status/1481959513272229892",
    date: "2022年1月14日",
    duration: "30分",
    responses: "36519件",
    average: "64.9点",
    trend: "ライバーの性格・にじさんじの歴史",
    scope: "2021年12月31日時点の「にじさんじ」所属タレント（〜エデン組）",
    creatorComment:
      "昨年度の難しすぎる問題の反省を生かし、難易度を一気に落としたところ、回答者の体験が非常に良くなったと確信しています。\nこの年の経験からこういうクイズの作成には難しすぎず、むしろ簡単すぎるくらいがちょうどよいことを学びました。"
  },
  {
    id: "nijisanji-2021",
    series: "nijisanji",
    category: "main",
    title: "第2回 にじさんじセンター試験",
    image: "images/nijisanji-2021.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdgQaxTb1HkeWc6UqQ6gCKTkX-WWOq8S-jpu0uJgOjMGrOZsg/viewform",
    postUrl: "https://x.com/Yamata0921/status/1380445615109234688",
    date: "2021年4月09日",
    duration: "30分",
    responses: "312件",
    average: "48.6点",
    trend: "詳細知識",
    scope: "2020年12月31日時点の「にじさんじ」所属タレント（〜セレじょ）",
    creatorComment:
      "最初のにじさんじセンター試験が好評だったこともあり、気合を入れて作成したところ、公開時期が悪かったのもありそうですが、とにかく難易度が高すぎて全く共有されませんでした。\nこの回の失敗が、楽しいクイズの作り方を検討する良い勉強になりました。"
  },
  {
    id: "nijisanji-2020",
    series: "nijisanji",
    category: "main",
    title: "第1回 にじさんじセンター試験",
    image: "images/nijisanji-2020.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfE674k5PqStHgbGI9kWl4sUcxJwlWvXk977W13jHRUxuIs9w/viewform",
    postUrl: "https://x.com/Yamata0921/status/1218458204083875840",
    date: "2020年1月18日",
    duration: "30分",
    responses: "15979件",
    average: "54.4点",
    trend: "マイクラにじさんじサーバー",
    scope: "2019年12月31日時点の「にじさんじ」所属タレント（〜まななつ）",
    creatorComment:
      "このシリーズの元凶、にじさんじ共通テストの原点となる最初のクイズです。葉加瀬冬雪さんにTwitter（現X）で共有され、笹木咲さんに初めて配信で取り上げられたところから、にじさんじ共通テストの歴史が始まりました。"
  },
  {
    id: "nijisanji-moshi",
    series: "nijisanji",
    category: "extra",
    title: "にじさんじ共通テスト 模試",
    badges: [
      { label: "分布データ有", type: "stats" },
      { label: "作者コメント有", type: "comment" }
    ],
    image: "images/nijisanji-moshi.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScnYxxwrQTSKIwwnllqdEF34DX4qcPekGFVFIbxLN5bg1PMKw/viewform",
    postUrl: "https://x.com/Yamata0921/status/1946171062708011494",
    date: "2025年7月18日",
    duration: "40分",
    responses: "1895件",
    average: "68.3点",
    trend: "ライバーの属性",
    scope: "2025年6月30日時点の「にじさんじ」所属タレント",
    creatorComment:
      "番外編として夏に公開した模試です。もしという名の、過去問総集編、いわゆる良問集めを行った会です。そこまで流行っていないので、やはり公開時期は大事かもしれません。"
  },

  // ---------- ホロライブ共通テスト ----------
  {
    id: "hololive-2026",
    series: "hololive",
    category: "main",
    title: "第4回 ホロライブ共通テスト",
    badges: [{ label: "分布データ有", type: "stats" }],
    image: "images/hololive-2026.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdtOM1XKxSkjkcAstkvOOr9-SaZADfSoMR-vL8mrxYXbB0Esw/viewform",
    postUrl: "https://x.com/Yamata0921/status/2012501586803638308",
    date: "2026年1月17日",
    duration: "30分",
    responses: "9695件",
    average: "71.6点",
    trend: "過去問出題内容",
    scope: "2025年12月27日時点の「ホロライブ」所属タレント、「hololive DEV_IS」所属タレント",
    creatorComment:
      "最終回ということで、過去問を割と強く意識した出題形式になっています。\n配信散布図という、配信時間帯も配信時間も配信頻度もすべて押さえているこのグラフ形式は、割と画期的だったんじゃないかと思っております。"
  },
  {
    id: "hololive-2025",
    series: "hololive",
    category: "main",
    title: "第3回 ホロライブ共通テスト",
    badges: [{ label: "分布データ有", type: "stats" }],
    image: "images/hololive-2025.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfCSfUhrDNTPNJrFes6aWon4aZkT16pTYT0WetLLML1eWtONQ/viewform",
    postUrl: "https://x.com/Yamata0921/status/1880619295463690389",
    date: "2025年1月18日",
    duration: "30分",
    responses: "18861件",
    average: "63.2点",
    trend: "配信で行われるゲーム",
    scope: "2024年12月31日時点の「ホロライブ」所属タレント、「hololive DEV_IS」所属タレント",
    creatorComment:
      "この試験の第4問は、自分の作成してきた中でもっともわかりにくく、回答者に不親切な問題になってしまったと反省しています。\nどうしても問題案が浮かばず、前日までまっさらでした。\n新しい観点に挑戦したかったこともあり、無難にまとめることすらできませんでした。\nこれ以外にも、苦し紛れの問題が多くなってしまった印象です。"
  },
  {
    id: "hololive-2024",
    series: "hololive",
    category: "main",
    title: "第2回 ホロライブ共通テスト",
    badges: [{ label: "分布データ有", type: "stats" }],
    image: "images/hololive-2024.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScU-c-kw6N3PLfSE1xsYm4ztAbTc3lkPXekFsHFTLJP0Uf-eQ/viewform",
    postUrl: "https://x.com/Yamata0921/status/1746462113579819078",
    date: "2024年1月14日",
    duration: "30分",
    responses: "26407件",
    average: "67.5点",
    trend: "ホロメンの活動内容",
    scope: "2023年12月31日時点の「ホロライブ」所属タレント、ReGLOSS",
    creatorComment:
      "長文問題の「RTAとホロライブ」は個人的に気に入っています。初めて挑戦した国語風の問題で、最後にはそれっぽい長文の選択肢ができました。ただし、長文問題は読む量が無駄に多く、回答者の体験がよかったかどうかは別の話です。"
  },
  {
    id: "hololive-2023",
    series: "hololive",
    category: "main",
    title: "第1回 ホロライブ共通テスト",
    image: "images/hololive-2023.png",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdbN_IzktmtzGWvPx7AjUCjKl4V7W7GP19Vfjw1acSmfAyIYA/viewform",
    postUrl: "https://x.com/Yamata0921/status/1614265787732365313",
    date: "2023年1月14日",
    duration: "30分",
    responses: "15021件",
    average: "67.1点",
    trend: "ユニット（グループ）",
    scope: "2022年12月31日時点の「ホロライブ」所属タレント",
    creatorComment:
      "人数が少なくて作ろうにも作れなかったホロライブ共通テストでしたが、ようやく作れる人数になったか？という判断で作成し始めました。\n今になって振り返ってみると、長く続けるにはやはり難しい人数なのかなという気がしています。"
  }
];

const QUIZ_ENABLED_IDS = new Set([
  "nijisanji-2026", "nijisanji-2025", "nijisanji-2024", "nijisanji-2023", "nijisanji-2022",
  "nijisanji-2021", "nijisanji-2020", "nijisanji-moshi",
  "hololive-2026", "hololive-2025", "hololive-2024", "hololive-2023"
]);

// 共通：サムネイル右上バッジHTML生成ヘルパー
function renderExamBadges(exam) {
  const list = Array.isArray(exam.badges)
    ? exam.badges
    : exam.badge
      ? [{ label: exam.badge, type: "comment" }]
      : [];
  if (!list.length) return "";
  const items = list
    .map((b) => {
      const cls = b.type === "stats" ? "exam-badge is-stats" : "exam-badge";
      return `<span class="${cls}">${b.label}</span>`;
    })
    .join("");
  return `<div class="exam-badges">${items}</div>`;
}

// 共通：試験カードHTML生成ヘルパー
function renderExamCard(exam) {
  const quizBtnHtml = QUIZ_ENABLED_IDS.has(exam.id)
    ? `<a class="btn btn-accent" href="quiz.html?exam=${encodeURIComponent(exam.id)}">ページ内で解く（1問1答）</a>`
    : "";
  const badgeHtml = renderExamBadges(exam);
  return `
    <article class="exam-card">
      <div class="exam-thumb">
        <img src="${exam.image}" alt="${exam.title}" loading="lazy">
        ${badgeHtml}
      </div>
      <h3 class="exam-title">${exam.title}</h3>
      <div class="exam-buttons">
        ${quizBtnHtml}
        <a class="btn btn-outline" href="${exam.formUrl}" target="_blank" rel="noopener noreferrer">
          受験はこちら（Googleフォーム）
        </a>
        <a class="btn btn-outline" href="explanation.html?exam=${encodeURIComponent(exam.id)}">
          解答・解説
        </a>
      </div>
      <dl class="exam-meta">
        <dt>【公開日】</dt>
        <dd>${exam.date} <a class="meta-link" href="${exam.postUrl}" target="_blank" rel="noopener noreferrer">公開時ポスト</a></dd>
        <dt>【回答想定時間】</dt>
        <dd>${exam.duration}</dd>
        <dt>【回答総件数】（公開後1ヶ月間）</dt>
        <dd>${exam.responses}</dd>
        <dt>【平均点】（公開後1ヶ月間）</dt>
        <dd>${exam.average}</dd>
        <dt>【出題傾向】</dt>
        <dd>${exam.trend}</dd>
        <dt>【テスト範囲】</dt>
        <dd>${exam.scope}</dd>
      </dl>
    </article>
  `;
}

// 共通：モバイルメニュー・お知らせモーダル初期化
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }

  const noticeBtn = document.getElementById("notice-open-btn");
  const noticeModal = document.getElementById("notice-modal");
  const noticeClose = document.getElementById("notice-close-btn");
  if (noticeBtn && noticeModal) {
    noticeBtn.addEventListener("click", () => noticeModal.classList.add("open"));
    noticeModal.addEventListener("click", (e) => {
      if (e.target === noticeModal) noticeModal.classList.remove("open");
    });
  }
  if (noticeClose && noticeModal) {
    noticeClose.addEventListener("click", () => noticeModal.classList.remove("open"));
  }

  // 右下固定「上部へ戻る」ボタン（ヒーローヘッダーを除いたコンテンツ最上部へスクロール）
  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "back-to-top-btn";
  backBtn.setAttribute("aria-label", "コンテンツ最上部へ戻る");
  backBtn.innerHTML = '<span aria-hidden="true">↑</span><span>上部へ戻る</span>';
  backBtn.addEventListener("click", () => {
    const target = document.querySelector(".explain-controls") || document.querySelector("main");
    const header = document.querySelector(".site-header");
    const headerH = header ? header.offsetHeight : 58;
    const top = target
      ? Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerH - 20)
      : 0;
    window.scrollTo({ top, behavior: "smooth" });
  });
  document.body.appendChild(backBtn);
});
