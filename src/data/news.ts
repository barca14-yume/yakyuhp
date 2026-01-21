export type NewsItem = {
    id: string;
    date: string;
    title: string;
    category: "news" | "match" | "event";
    content: string; // 将来的にはMarkdownも検討
};

export const newsData: NewsItem[] = [
    {
        id: "1",
        date: "2024.03.10",
        title: "春季大会の組み合わせが決定しました",
        category: "match",
        content: "3月20日から始まる春季大会のトーナメント表が発表されました。初戦は..."
    },
    {
        id: "2",
        date: "2024.03.01",
        title: "体験会のお知らせ（3月）",
        category: "event",
        content: "今月は15日と22日に体験会を開催します。初心者大歓迎！グローブもお貸しします。"
    },
    {
        id: "3",
        date: "2024.02.25",
        title: "新入部員が入りました！",
        category: "news",
        content: "3年生に新しい仲間が増えました。これから一緒に頑張りましょう！"
    },
];
