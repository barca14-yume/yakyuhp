export const siteConfig = {
  name: "順風少年野球クラブ",
  shortName: "順風クラブ", // スマホヘッダー用など
  description: "順風小学校を拠点に活動する少年野球チームです。明るく元気に、仲間を大切にしながら「できた！」を増やしていきます。",
  keywords: ["少年野球", "順風小", "野球チーム", "小学生", "部員募集中"],
  url: "https://example.com", // TODO: デプロイ後に更新
  ogImage: "/og-image.jpg",
  
  // テーマカラー
  colors: {
    primary: "#7A1E2C", // えんじ
    secondary: "#F4D03F", // ゴールド/黄色
    background: "#FAF9F6", // アイボリー/ベージュ
  },

  // 連絡先・活動場所
  contact: {
    email: "contact@example.com", // TODO: 仮
    phone: "090-0000-0000", // TODO: 仮
    location: "順風小学校 校庭", 
    address: "TODO: 住所を入力",
  },

  // SNSリンク (あれば)
  sns: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
  
  // メニュー
  nav: [
    { name: "ホーム", path: "/" },
    { name: "チーム紹介", path: "/about" },
    { name: "スケジュール", path: "/schedule" },
    { name: "お知らせ", path: "/news" },
    { name: "ギャラリー", path: "/gallery" },
    { name: "体験・入部", path: "/join", isCta: true },
  ],
};
