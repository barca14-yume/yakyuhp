import React from "react";

interface SectionProps {
    id?: string;
    title?: string;
    subtitle?: string; // English subtitle or decoration
    children: React.ReactNode;
    checkered?: boolean; // Background pattern option
    className?: string;
}

export const Section = ({
    id,
    title,
    subtitle,
    children,
    checkered = false,
    className = ""
}: SectionProps) => {
    return (
        <section
            id={id}
            className={`py-16 md:py-24 ${checkered ? "bg-gray-soft" : "bg-white"} ${className}`}
        >
            <div className="container mx-auto px-4">
                {(title || subtitle) && (
                    <div className="mb-12 text-center">
                        {subtitle && (
                            <span className="block text-primary/60 font-bold tracking-widest text-sm uppercase mb-2">
                                {subtitle}
                            </span>
                        )}
                        {title && (
                            <h2 className="text-3xl md:text-4xl font-bold text-primary relative inline-block">
                                {title}
                                {/* Decoration line simulating baseball stitch or underline */}
                                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-1 bg-secondary rounded-full"></span>
                            </h2>
                        )}
                    </div>
                )}
                {children}
            </div>
        </section>
    );
};
