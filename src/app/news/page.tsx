import { Section } from "@/components/ui/Section";
import { NewsList } from "@/components/features/NewsList";

export default function NewsPage() {
    return (
        <div className="pb-20">
            <Section title="お知らせ一覧" subtitle="NEWS" checkered>
                <div className="max-w-4xl mx-auto">
                    <NewsList />
                </div>
            </Section>
        </div>
    );
}
