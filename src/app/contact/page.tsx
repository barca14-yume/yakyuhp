import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { Mail, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="pb-20">
            <Section title="お問い合わせ" subtitle="CONTACT" checkered>
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">

                    {/* Info Side */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4">お問い合わせについて</h3>
                            <p className="text-gray-600 leading-relaxed">
                                体験参加のお申し込みや、練習試合のお申し込み、
                                その他ご質問などお気軽にお問い合わせください。
                                通常2〜3日以内に担当者より返信いたします。
                            </p>
                        </div>

                        <Card className="p-6">
                            <h4 className="font-bold mb-4">お急ぎの方はこちら</h4>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        <Mail size={20} />
                                    </div>
                                    <span className="font-bold">{siteConfig.contact.email}</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                                        <Phone size={20} />
                                    </div>
                                    <span className="font-bold">{siteConfig.contact.phone}</span>
                                </li>
                            </ul>
                        </Card>
                    </div>

                    {/* Form Side */}
                    <Card className="p-8">
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-1">お名前 <span className="text-red-500">*</span></label>
                                <input type="text" id="name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow" placeholder="例：順風 太郎" />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-1">メールアドレス <span className="text-red-500">*</span></label>
                                <input type="email" id="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow" placeholder="例：taro@example.com" />
                            </div>

                            <div>
                                <label htmlFor="category" className="block text-sm font-bold text-gray-700 mb-1">お問い合わせ種別</label>
                                <select id="category" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow">
                                    <option>体験参加について</option>
                                    <option>練習試合の申し込み</option>
                                    <option>その他</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-1">お問い合わせ内容 <span className="text-red-500">*</span></label>
                                <textarea id="message" required rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow" placeholder="ご質問内容をご記入ください"></textarea>
                            </div>

                            <Button type="submit" className="w-full">
                                送信する
                            </Button>
                        </form>
                    </Card>
                </div>
            </Section>
        </div>
    );
}
