"use client";

import React, { useState } from "react";
// import Image from "next/image"; // Will use placeholder divs or unoptimized images for now
import { Modal } from "@/components/ui/Modal";

// Mock images for MVP
const MOCK_IMAGES = Array.from({ length: 9 }).map((_, i) => ({
    id: i,
    src: `/photos/p${i + 1}.jpg`, // Just placeholders, will fallback
    alt: `活動写真 ${i + 1}`,
    category: i % 3 === 0 ? "match" : i % 3 === 1 ? "practice" : "event",
}));

export const GalleryGrid = ({ limit }: { limit?: number }) => {
    const images = limit ? MOCK_IMAGES.slice(0, limit) : MOCK_IMAGES;
    const [selectedImage, setSelectedImage] = useState<typeof MOCK_IMAGES[0] | null>(null);

    // Fallback for placeholder color if image missing
    const getPlaceholderColor = (index: number) => {
        const colors = ["bg-red-100", "bg-blue-100", "bg-green-100", "bg-yellow-100", "bg-purple-100"];
        return colors[index % colors.length];
    };

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {images.map((img, idx) => (
                    <div
                        key={img.id}
                        className={`aspect-square rounded-xl overflow-hidden cursor-pointer relative group ${getPlaceholderColor(idx)}`}
                        onClick={() => setSelectedImage(img)}
                    >
                        {/* Real implementation would use Next/Image */}
                        <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-xl group-hover:scale-105 transition-transform duration-500">
                            Photo {idx + 1}
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <span className="text-white font-bold drop-shadow-md">拡大</span>
                        </div>
                    </div>
                ))}
            </div>

            <Modal isOpen={!!selectedImage} onClose={() => setSelectedImage(null)}>
                {selectedImage && (
                    <div className="bg-white p-2 rounded-lg">
                        <div className={`aspect-video w-full rounded ${getPlaceholderColor(selectedImage.id)} flex items-center justify-center text-4xl text-gray-300`}>
                            {selectedImage.alt}
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};
