import React from "react";


// Let's create the utility first normally, but for now I will just inline the logic or assume simple concatenation if I don't want to add clsx dependency yet.
// Actually, let's implement a simple class joiner locally or add clsx/tailwind-merge.
// For speed, I'll install clsx tailwind-merge as well.
// But for now, I'll implement Button without them or just basic template literals.

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
}

export const Button = ({
    children,
    className = "",
    variant = "primary",
    size = "md",
    ...props
}: ButtonProps) => {
    const baseStyles = "inline-flex items-center justify-center rounded-full font-bold transition-transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-primary text-white hover:bg-opacity-90 shadow-md",
        secondary: "bg-secondary text-primary hover:bg-yellow-300 shadow-md",
        outline: "border-2 border-primary text-primary hover:bg-primary/10",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
