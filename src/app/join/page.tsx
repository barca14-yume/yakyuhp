import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CheckCircle, HelpCircle } from "lucide-react";

export default function JoinPage() {
    return (
        <div className="pb-20">
            <Section title="体験参加・入部案内" subtitle="JOIN US">
                <div className="max-w-4xl mx-auto space-y-16">

                    {/* Main CTA */}
                    <div className="text-center bg-yellow-50 p-8 md:p-12 rounded-3xl border-2 border-secondary/50">
                        <h3 className="text-2xl md:text-3xl font-black text-primary mb-6">
                            新しい仲間を<br className="md:hidden" />待っています！
                        </h3>
                        <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                            野球をやったことがなくても大丈夫。<br />
                            まずは「楽しい！」を感じに来てください。<br />
                            見学・体験はいつでも大歓迎です。
                        </p>
                        <Link href="/contact?subject=experience">
                            <Button size="lg" variant="secondary" className="px-10 py-5 text-xl font-bold shadow-lg animate-pulse-slow">
                                体験参加に申し込む
                            </Button>
                        </Link>
                    </div>

                    {/* Flow */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-center">体験参加の流れ</h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { step: "1", title: "お申し込み", text: "お問い合わせフォームから、体験希望日をご連絡ください。" },
                                { step: "2", title: "詳細連絡", text: "担当者から、当日の持ち物や集合場所についてメールでご連絡します。" },
                                { step: "3", title: "体験当日！", text: "運動できる服装でグラウンドへ！道具はお貸しします。" },
                            ].map((item) => (
                                <div key={item.step} className="relative bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4 absolute -top-5 left-1/2 -translate-x-1/2">
                                        {item.step}
                                    </div>
                                    <h4 className="font-bold text-lg mb-2 mt-4">{item.title}</h4>
                                    <p className="text-sm text-gray-600">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Q&A */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 text-center">よくある質問</h3>
                        <div className="space-y-4">
                            {[
                                { q: "道具を持っていませんが大丈夫ですか？", a: "はい、グローブやバットの貸し出しがありますのでご安心ください。" },
                                { q: "保護者の当番はありますか？", a: "基本的にお茶当番などの強制的な係はありません。" },
                                { q: "低学年でも大丈夫ですか？", a: "はい、1年生から（場合によっては未就学児も）大歓迎です。体力に合わせて練習します。" },
                            ].map((qa, i) => (
                                <Card key={i} className="p-6">
                                    <div className="flex gap-4 items-start">
                                        <HelpCircle className="text-secondary shrink-0 mt-1" />
                                        <div>
                                            <div className="font-bold text-lg mb-2">{qa.q}</div>
                                            <div className="text-gray-600 flex gap-2 items-start">
                                                <CheckCircle className="text-primary w-4 h-4 mt-1 shrink-0" />
                                                {qa.a}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                </div>
            </Section>
        </div>
    );
}
