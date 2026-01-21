import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";
import { Card } from "@/components/ui/Card";
import { Users, Shield, Smile, Star } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="pb-20">
            <Section title="チーム紹介" subtitle="ABOUT US" checkered>
                <div className="max-w-4xl mx-auto space-y-12">
                    {/* Concept */}
                    <div className="text-center">
                        <h3 className="text-2xl font-bold mb-6">指導方針</h3>
                        <p className="text-lg leading-relaxed text-gray-700">
                            「野球を通じて、人として成長する」<br />
                            技術の向上だけでなく、礼儀・挨拶・感謝の心を育みます。<br />
                            失敗を恐れずにチャレンジする気持ちを大切にし、<br />
                            子どもたちの「できた！」という成功体験を積み重ねていきます。
                        </p>
                    </div>

                    {/* 4 Pillars */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <Card className="p-6 border-t-4 border-primary">
                            <div className="flex items-center gap-3 mb-3">
                                <Shield className="text-primary w-8 h-8" />
                                <h4 className="text-xl font-bold">安全・安心</h4>
                            </div>
                            <p className="text-gray-600">
                                メディカルチェックの推奨や、投球制限など、
                                子どもたちの体を第一に考えた指導を行います。
                            </p>
                        </Card>
                        <Card className="p-6 border-t-4 border-secondary">
                            <div className="flex items-center gap-3 mb-3">
                                <Smile className="text-secondary w-8 h-8" />
                                <h4 className="text-xl font-bold">楽しく！</h4>
                            </div>
                            <p className="text-gray-600">
                                好きこそものの上手なれ。
                                まずは野球を好きになってもらうことを最優先します。
                            </p>
                        </Card>
                        <Card className="p-6 border-t-4 border-blue-500">
                            <div className="flex items-center gap-3 mb-3">
                                <Users className="text-blue-500 w-8 h-8" />
                                <h4 className="text-xl font-bold">チームワーク</h4>
                            </div>
                            <p className="text-gray-600">
                                仲間を励まし、助け合う心を育てます。
                                学年を超えた交流も活発です。
                            </p>
                        </Card>
                        <Card className="p-6 border-t-4 border-orange-500">
                            <div className="flex items-center gap-3 mb-3">
                                <Star className="text-orange-500 w-8 h-8" />
                                <h4 className="text-xl font-bold">自立心</h4>
                            </div>
                            <p className="text-gray-600">
                                道具の管理や準備・片付けなど、
                                自分たちでできることは自分たちで行います。
                            </p>
                        </Card>
                    </div>

                    {/* Coach / Parent info */}
                    <div className="grid md:grid-cols-2 gap-8 mt-16">
                        <div>
                            <h3 className="text-2xl font-bold mb-6 border-b-2 border-secondary inline-block">スタッフ紹介</h3>
                            <div className="space-y-4">
                                <div className="flex gap-4 items-start">
                                    <div className="w-16 h-16 bg-gray-200 rounded-full shrink-0"></div>
                                    <div>
                                        <div className="font-bold text-lg">監督：山田 太郎（仮）</div>
                                        <p className="text-sm text-gray-600">
                                            指導歴10年。「子供たちの笑顔が一番」をモットーに指導しています。
                                        </p>
                                    </div>
                                </div>
                                {/* Add more staff placeholders if needed */}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-6 border-b-2 border-secondary inline-block">保護者の皆様へ</h3>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                当チームでは、保護者の方の過度な負担（当番制など）を見直し、
                                無理なく参加できる運営を心がけています。
                            </p>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>お茶当番：なし（各自持参）</li>
                                <li>車出し：試合時にお願いする場合あり</li>
                                <li>見守り：可能な範囲でご協力をお願いしています</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
}
