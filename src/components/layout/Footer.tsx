import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { ExternalLink, Instagram, Facebook } from "lucide-react";

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {/* Team Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            {siteConfig.name}
                        </h3>
                        <p className="text-white/80 text-sm leading-relaxed mb-6">
                            {siteConfig.description}
                        </p>
                        <div className="flex gap-4">
                            {siteConfig.sns?.instagram && (
                                <a
                                    href={siteConfig.sns.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <Instagram size={20} />
                                </a>
                            )}
                            {siteConfig.sns?.facebook && (
                                <a
                                    href={siteConfig.sns.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <Facebook size={20} />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-secondary">メニュー</h4>
                        <ul className="space-y-3">
                            {siteConfig.nav.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        href={item.path}
                                        className="text-white/80 hover:text-white hover:underline decoration-secondary underline-offset-4 transition-all"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/privacy" className="text-white/80 hover:text-white hover:underline decoration-secondary underline-offset-4 transition-all">
                                    プライバシーポリシー
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact / Access */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 text-secondary">活動場所・連絡先</h4>
                        <ul className="space-y-4 text-sm text-white/90">
                            <li>
                                <span className="block font-bold opacity-70 text-xs mb-1">活動場所</span>
                                {siteConfig.contact.location}<br />
                                <span className="opacity-60 text-xs">{siteConfig.contact.address}</span>
                            </li>
                            <li>
                                <span className="block font-bold opacity-70 text-xs mb-1">お問い合わせ</span>
                                <Link href="/contact" className="inline-flex items-center gap-1 hover:text-secondary group">
                                    お問い合わせフォーム
                                    <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-white/50">
                    &copy; {currentYear} {siteConfig.name}. All rights reserved.
                </div>
            </div>
        </footer>
    );
};
