import React from 'react';

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    buttonText?: string;
    isLoading?: boolean;
}

export default function CustomButton({ buttonText, isLoading, children, className, ...props }: CustomButtonProps) {
    return (
        <button
            {...props}
            disabled={isLoading || props.disabled}
            className={`group relative flex items-center justify-center transition-all cursor-pointer ${
                className ? className : "w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-thin text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 disabled:bg-slate-400 min-h-[44px]"
            }`}
        >
            {isLoading ? (
                <div className="h-4 w-4 animate-spin rounded-full border border-white border-t-transparent" />
            ) : (
                <>
                    {children}
                    {buttonText && <span className={children ? "ml-2" : ""}>{buttonText}</span>}
                </>
            )}
        </button>
    );
}