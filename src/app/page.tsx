import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { NewsList } from "@/components/features/NewsList";
import { GalleryGrid } from "@/components/features/GalleryGrid";
import { Calendar, MapPin, Users, Heart, ShieldCheck, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center bg-gray-900 text-white overflow-hidden">
        {/* Background Overlay (TODO: Replace with actual image) */}
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />

        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-center opacity-60 grayscale-[30%] animate-in fade-in duration-1000" />

        <div className="container relative z-20 px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight drop-shadow-lg leading-tight">
            野球がもっと<br className="md:hidden" />好きになる。
          </h1>
          <p className="text-lg md:text-2xl font-bold mb-8 text-shadow opacity-90">
            仲間と笑って、思いきり成長しよう！
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/join">
              <Button size="lg" variant="secondary" className="w-full md:w-auto text-lg shadow-xl animate-bounce-subtle">
                体験会に参加する！
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="w-full md:w-auto text-lg bg-white/10 border-white text-white hover:bg-white/20">
                チームを知る
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-70">
          <span className="text-sm">Scroll</span>
        </div>
      </section>

      {/* News Section */}
      <Section title="お知らせ" id="news" checkered>
        <div className="max-w-4xl mx-auto">
          <NewsList limit={3} />
        </div>
      </Section>

      {/* About Section */}
      <Section title="どんなチーム？" id="about" subtitle="ABOUT TEAM">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800">
              「できた！」を増やす、<br />
              笑顔あふれる活動。
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {siteConfig.description}
              私たちは、技術の向上だけでなく、挨拶や礼儀、仲間を思いやる心の育成を大切にしています。
              初めての子でも大丈夫。ボールの握り方から丁寧に教えます。
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              {[
                { icon: Users, label: "仲間づくり", text: "学年を超えた絆" },
                { icon: ShieldCheck, label: "安全第一", text: "無理のない練習" },
                { icon: Heart, label: "楽しく", text: "好きを伸ばす" },
                { icon: Users, label: "初心者歓迎", text: "道具がなくてもOK" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <item.icon className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <div className="font-bold text-sm text-gray-800">{item.label}</div>
                    <div className="text-xs text-gray-500">{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            {/* Image placeholder */}
            <div className="aspect-[4/3] bg-gray-200 rounded-2xl overflow-hidden shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-2xl bg-gray-100">
                Team Photo
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-4 -left-4 w-full h-full bg-secondary/20 rounded-2xl -rotate-3"></div>
          </div>
        </div>
      </Section>

      {/* Activity Info */}
      <Section title="活動内容" id="activity" checkered>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                <Calendar size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">練習日時</h3>
                <p className="text-sm text-gray-500">基本は週3回ですが、変更もあります</p>
              </div>
            </div>
            <ul className="space-y-4">
              <li className="flex justify-between border-b border-gray-100 pb-2">
                <span className="font-bold">火・木（高学年）</span>
                <span>16:30 〜 18:30</span>
              </li>
              <li className="flex justify-between border-b border-gray-100 pb-2">
                <span className="font-bold">土・日・祝</span>
                <span>9:00 〜 17:00 (半日の場合あり)</span>
              </li>
            </ul>
            <div className="mt-4 text-xs text-gray-500">
              ※試合日程により変更になる場合があります。<br />
              ※低学年は半日練習が中心です。
            </div>
            <div className="mt-6 text-center">
              <Link href="/schedule">
                <Button variant="outline" size="sm" className="w-full">スケジュール詳細へ</Button>
              </Link>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">活動場所</h3>
                <p className="text-sm text-gray-500">{siteConfig.contact.location}</p>
              </div>
            </div>
            <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center text-gray-400">
              {/* Map Placeholder */}
              Google Map Area
            </div>
            <p className="text-sm text-gray-600 mb-2">
              主に順風小学校の校庭で練習しています。体験参加の方も直接校庭へお越しください。
            </p>
            <div className="mt-6 text-center">
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="w-full">Googleマップで開く</Button>
              </a>
            </div>
          </Card>
        </div>
      </Section>

      {/* Gallery Preview */}
      <Section title="ギャラリー" subtitle="GALLERY">
        <GalleryGrid limit={6} />
        <div className="text-center mt-10">
          <Link href="/gallery">
            <Button variant="outline">もっと写真を見る</Button>
          </Link>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black mb-6">仲間に加わろう！</h2>
          <p className="text-xl mb-10 opacity-90">
            まずはお気軽に「体験参加」へお越しください。<br className="md:hidden" />見学だけでも大歓迎です。
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm max-w-sm text-left">
              <h3 className="font-bold text-lg mb-2 text-secondary">体験参加の流れ</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>フォームから申し込み</li>
                <li>担当者から詳細連絡</li>
                <li>当日は運動できる服装で集合！</li>
              </ol>
            </div>
            <Link href="/join">
              <Button size="lg" variant="secondary" className="px-12 py-6 text-xl shadow-2xl">
                体験参加を申し込む
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
