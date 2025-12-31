import React from 'react';

export function Button({
    children,
    color = "white",
    size = "default",
    className = "",
    onClick,
    disabled = false,
    ...props
}) {
    const baseClasses =
        "inline-flex items-center justify-center rounded-full hover:cursor-pointer font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none";

    const sizes = {
        default: "h-10 py-2 px-4 text-xs md:text-sm",
        sm: "h-8 px-3 md:text-md text-base",
        lg: "h-12 px-8 md:text-md text-base",
        icon: "h-10 w-10 md:text-md text-base",
    };

    return (
        <button
            className={`${baseClasses} ${sizes[size]} ${className}`}
            style={{
                backgroundColor: color,
                border: "none",
                ...(props.disabled && { opacity: 0.5, pointerEvents: "none" }),
            }}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}