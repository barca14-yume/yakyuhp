import { Section } from "@/components/ui/Section";
import { newsData } from "@/data/news";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { notFound } from "next/navigation";

// For SSG
export async function generateStaticParams() {
    return newsData.map((post) => ({
        id: post.id,
    }));
}

interface NewsDetailPageProps {
    params: Promise<{ id: string }>;
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
    const { id } = await params;
    const post = newsData.find((item) => item.id === id);

    if (!post) {
        notFound();
    }

    return (
        <div className="pb-20">
            <Section>
                <div className="max-w-3xl mx-auto">
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm font-bold">
                                {post.category === "match" ? "試合" : post.category === "event" ? "イベント" : "お知らせ"}
                            </span>
                            <span className="text-gray-500">{post.date}</span>
                        </div>
                        <h1 className="text-2xl md:text-4xl font-bold leading-tight text-gray-900 border-b border-gray-200 pb-6">
                            {post.title}
                        </h1>
                    </div>

                    <div className="prose prose-lg max-w-none text-gray-700 leading-loose min-h-[200px]">
                        {/* Simple text rendering for now - later could be Markdown */}
                        {post.content.split("\n").map((line, i) => (
                            <p key={i}>{line}</p>
                        ))}
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-100 text-center">
                        <Link href="/news">
                            <Button variant="outline">一覧に戻る</Button>
                        </Link>
                    </div>
                </div>
            </Section>
        </div>
    );
}
