import React from "react";
import Link from "next/link";
import { newsData, NewsItem } from "@/data/news";
import { Card } from "@/components/ui/Card";

export const NewsList = ({ limit }: { limit?: number }) => {
    const displayNews = limit ? newsData.slice(0, limit) : newsData;

    const getCategoryLabel = (category: NewsItem["category"]) => {
        switch (category) {
            case "match": return { text: "試合", color: "bg-blue-100 text-blue-800" };
            case "event": return { text: "イベント", color: "bg-orange-100 text-orange-800" };
            case "news": default: return { text: "お知らせ", color: "bg-gray-100 text-gray-800" };
        }
    };

    return (
        <div className="flex flex-col gap-4">
            {displayNews.map((news) => {
                const cat = getCategoryLabel(news.category);
                return (
                    <Card key={news.id} className="flex flex-col md:flex-row md:items-center gap-4 py-4 px-6 hover:bg-gray-50/50">
                        <div className="flex items-center gap-3 shrink-0">
                            <span className="text-gray-500 text-sm font-mono">{news.date}</span>
                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${cat.color}`}>
                                {cat.text}
                            </span>
                        </div>
                        <Link href={`/news/${news.id}`} className="group-hover:text-primary transition-colors font-medium flex-grow">
                            {news.title}
                        </Link>
                    </Card>
                );
            })}
            {limit && newsData.length > limit && (
                <div className="text-right mt-2">
                    <Link href="/news" className="text-sm text-primary hover:underline font-bold">
                        お知らせ一覧を見る &rarr;
                    </Link>
                </div>
            )}
        </div>
    );
};
