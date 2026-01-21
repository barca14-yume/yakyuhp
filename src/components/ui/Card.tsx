import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export const Card = ({ children, className = "", hoverEffect = true }: CardProps) => {
    return (
        <div
            className={`
        bg-white rounded-2xl p-6 shadow-sm border border-gray-100
        ${hoverEffect ? "transition-all duration-300 hover:shadow-lg hover:-translate-y-1" : ""}
        ${className}
      `}
        >
            {children}
        </div>
    );
};
