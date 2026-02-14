import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const clsx = (...classes: (string | undefined | false)[]) => classes.filter(Boolean).join(' ');

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    className,
    variant = 'primary',
    icon = false,
    ...props
}) => {
    const baseStyles = "rounded-full px-6 py-2 transition-all duration-300 flex items-center justify-center gap-2 font-medium";

    const variants = {
        primary: "bg-black text-white hover:bg-gray-800",
        secondary: "bg-[#d1fae5] text-teal-900 override-shadow hover:bg-[#a7f3d0]", // Light mint green
        outline: "border border-gray-300 bg-transparent hover:bg-gray-50",
        ghost: "bg-transparent hover:bg-gray-100",
    };

    return (
        <button
            className={clsx(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
            {icon && <ArrowUpRight size={18} />}
        </button>
    );
};
