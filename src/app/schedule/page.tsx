import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";
import { Calendar } from "lucide-react";

export default function SchedulePage() {
    return (
        <div className="pb-20">
            <Section title="スケジュール" subtitle="SCHEDULE" checkered>
                <div className="max-w-4xl mx-auto space-y-12">

                    {/* Weekly Schedule */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Calendar className="text-primary" />
                            週間スケジュール
                        </h3>
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-primary text-white">
                                    <tr>
                                        <th className="p-4 font-bold w-1/4">曜日</th>
                                        <th className="p-4 font-bold">時間 / 内容</th>
                                        <th className="p-4 font-bold w-1/3">場所</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-sm md:text-base">
                                    <tr className="bg-gray-50/50">
                                        <td className="p-4 font-bold text-gray-700">火曜日</td>
                                        <td className="p-4">16:30 〜 18:30 <span className="text-xs bg-gray-200 px-1 rounded ml-1">高学年</span></td>
                                        <td className="p-4">{siteConfig.contact.location}</td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 font-bold text-gray-700">木曜日</td>
                                        <td className="p-4">16:30 〜 18:30 <span className="text-xs bg-gray-200 px-1 rounded ml-1">高学年</span></td>
                                        <td className="p-4">{siteConfig.contact.location}</td>
                                    </tr>
                                    <tr className="bg-gray-50/50">
                                        <td className="p-4 font-bold text-red-600">土曜日</td>
                                        <td className="p-4">
                                            午前 or 午後<br />
                                            <span className="text-xs text-gray-500">※試合が入ることが多いです</span>
                                        </td>
                                        <td className="p-4">{siteConfig.contact.location} or 遠征先</td>
                                    </tr>
                                    <tr>
                                        <td className="p-4 font-bold text-red-600">日曜日</td>
                                        <td className="p-4">
                                            9:00 〜 17:00<br />
                                            <span className="text-xs text-gray-500">※お弁当持参の日もあります</span>
                                        </td>
                                        <td className="p-4">{siteConfig.contact.location} or 遠征先</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 text-xs text-gray-500 text-right">
                            ※学校行事や天候により変更になる場合があります。<br />
                            ※雨天時は「市内体育館」を使用します。
                        </p>
                    </div>

                    {/* Annual Schedule Placeholder */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6">年間行事（例）</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { month: "4月", event: "春季大会・開会式" },
                                { month: "5月", event: "GW強化練習・BBQ" },
                                { month: "8月", event: "夏合宿・夏祭り" },
                                { month: "12月", event: "クリスマス会・納会" },
                                { month: "1月", event: "必勝祈願・鏡開き" },
                                { month: "3月", event: "卒団式" },
                            ].map((item, i) => (
                                <div key={i} className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-secondary">
                                    <div className="font-bold text-primary mb-1">{item.month}</div>
                                    <div className="text-sm">{item.event}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Google Calendar Embed Placeholder */}
                    <div className="bg-gray-100 p-8 rounded-xl text-center">
                        <p className="text-gray-500 font-bold mb-4">Googleカレンダー埋め込み予定地</p>
                        <div className="aspect-video bg-white mx-auto max-w-2xl flex items-center justify-center text-gray-300">
                            Calendar Iframe
                        </div>
                    </div>

                </div>
            </Section>
        </div>
    );
}
