import React, { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

interface CustomInputTypes {
    type: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    inputId: string;
    placeholder: string;
    label?: string;
    fullWidth?: boolean;
}

export default function CustomInput({
    type,
    name,
    value,
    onChange,
    inputId,
    placeholder,
    label,
    fullWidth = true
}: CustomInputTypes) {
    const [showPassword, setShowPassword] = useState(false);

    const isPasswordType = type === 'password';
    const inputType = isPasswordType && showPassword ? 'text' : type;

    return (
        <div className={`relative ${fullWidth ? 'w-full' : 'w-auto'}`}>
            {label && (
                <label
                    className="absolute -top-6 left-1 text-[11px] font-medium tracking-wider text-slate-500 uppercase font-sans"
                    htmlFor={inputId}
                >
                    {label}
                </label>
            )}

            <div className="relative w-full">
                <input
                    id={inputId}
                    name={name}
                    type={inputType}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full rounded-xl border border-slate-200 bg-white py-3 text-sm text-slate-900 placeholder-slate-400 font-sans transition-all focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 ${isPasswordType ? 'pl-4 pr-11' : 'px-4'
                        }`}
                />

                {isPasswordType && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
                    >
                        {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                    </button>
                )}
            </div>
        </div>
    );
}