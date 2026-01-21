"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site"; // Assuming alias @ maps to src
import { Button } from "@/components/ui/Button";
import { Menu, X } from "lucide-react";

export const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
            <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    {/* TODO: Add Logo Image here */}
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold relative overflow-hidden">
                        <span className="z-10">JP</span>
                        {/* Stitch motif */}
                        <div className="absolute top-0 right-0 w-4 h-4 border-l-2 border-b-2 border-white/50 rounded-bl-full"></div>
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-r-2 border-t-2 border-white/50 rounded-tr-full"></div>
                    </div>
                    <span className="text-lg md:text-xl font-bold text-primary tracking-tight">
                        <span className="hidden md:inline">{siteConfig.name}</span>
                        <span className="md:hidden">{siteConfig.shortName}</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {siteConfig.nav.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`text-sm font-bold transition-colors ${item.isCta
                                    ? ""
                                    : "text-gray-600 hover:text-primary"
                                }`}
                        >
                            {item.isCta ? (
                                <Button size="sm" variant="secondary">{item.name}</Button>
                            ) : (
                                item.name
                            )}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-600 hover:text-primary transition-colors"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-100 shadow-xl p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
                    {siteConfig.nav.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`py-3 px-4 rounded-lg text-center font-bold ${item.isCta
                                    ? "bg-secondary text-primary"
                                    : "text-gray-700 hover:bg-gray-50"
                                }`}
                            onClick={() => setIsOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
};
