"use client";

import React, { ReactNode } from "react";
import { TEXT_STYLES } from "@/constants/text_styles"; // исправленный путь

interface CustomButtonProps {
    title: string;
    icon?: ReactNode;
    color?: string;       // фон кнопки
    width?: string;       // ширина кнопки (например "220px")
    onClick?: () => void; // обработчик клика
}

export default function CustomButton({
    title,
    icon,
    color = "#00D168",
    width = "220px",
    onClick,
}: CustomButtonProps) {
    return (
        <button
            onClick={onClick}
            style={{ backgroundColor: color, width, borderRadius: 20 }}
            className={`flex items-center justify-center h-[56px] px-4 gap-[12px] text-white ${TEXT_STYLES.bold16}`}
        >
            {icon && (
                <span className="flex items-center justify-center w-8 h-8">
                    <div className="w-[32px] h-[32px] flex items-center justify-center">
                        {icon}
                    </div>
                </span>
            )}
            {title}
        </button>
    );
}
