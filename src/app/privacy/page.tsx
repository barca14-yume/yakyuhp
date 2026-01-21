import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";

export default function PrivacyPage() {
    return (
        <div className="pb-20">
            <Section title="プライバシーポリシー" subtitle="PRIVACY">
                <div className="max-w-3xl mx-auto prose prose-gray">
                    <p className="lead">
                        {siteConfig.name}（以下「当チーム」）は、以下のとおり個人情報保護方針を定め、個人情報保護の仕組みを構築し、全スタッフに個人情報保護の重要性の認識と取組みを徹底させることにより、誠実に個人情報の保護を推進致します。
                    </p>

                    <h3>1. 個人情報の管理</h3>
                    <p>
                        当チームは、お客さまの個人情報を正確かつ最新の状態に保ち、個人情報への不正アクセス・紛失・破損・改ざん・漏洩などを防止するため、セキュリティシステムの維持・管理体制の整備・スタッフ教育の徹底等の必要な措置を講じ、安全対策を実施し個人情報の厳重な管理を行ないます。
                    </p>

                    <h3>2. 写真・動画の掲載について</h3>
                    <p>
                        当チームの活動風景を撮影した写真や動画を、当サイトやSNSに掲載する場合があります。
                        掲載にあたっては、以下の点に配慮します。
                    </p>
                    <ul>
                        <li>個人が特定できるようなアップの写真については、原則として保護者の同意を得た上で掲載します。</li>
                        <li>名札などで個人名が判別できるものは、加工して掲載します。</li>
                        <li>掲載の取り下げを希望される場合は、速やかに対応いたしますのでご連絡ください。</li>
                    </ul>

                    <h3>3. お問い合わせ窓口</h3>
                    <p>
                        本ポリシーに関するお問い合わせは、下記までお願いいたします。
                    </p>
                    <div className="bg-gray-100 p-4 rounded-lg not-prose">
                        <p className="font-bold">{siteConfig.name} 事務局</p>
                        <p>{siteConfig.contact.email}</p>
                    </div>
                </div>
            </Section>
        </div>
    );
}
