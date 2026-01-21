import { Section } from "@/components/ui/Section";
import { GalleryGrid } from "@/components/features/GalleryGrid";

export default function GalleryPage() {
    return (
        <div className="pb-20">
            <Section title="フォトギャラリー" subtitle="GALLERY">
                <div className="text-center mb-12">
                    <p className="text-gray-600">
                        練習や試合の様子を掲載しています。<br />
                        子どもたちの一生懸命な姿をご覧ください。
                    </p>
                </div>
                <GalleryGrid />
            </Section>
        </div>
    );
}
