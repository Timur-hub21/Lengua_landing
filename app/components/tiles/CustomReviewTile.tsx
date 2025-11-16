"use client";

import React from "react";
import { TEXT_STYLES } from "@/constants/text_styles";

interface CustomReviewTileProps {
    name: string;
    country: string;
    review: string;
    rating?: number;
    onClick?: () => void;
}

const CustomReviewTile: React.FC<CustomReviewTileProps> = ({
    name,
    country,
    review,
    rating = 5,
    onClick,
}) => {
    return (
        <div
            onClick={onClick}
            className={`
                w-[324px] h-[90px]
                bg-white
                rounded-[10px]
                border border-[#D2D2D2]
                p-[12px]
                flex flex-col justify-start items-start
                cursor-pointer
                transition-all duration-300 ease-out
                hover:-translate-y-[4px]
                hover:scale-[1.03]
                hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]
                hover:border-[#00D168]
                hover:bg-[linear-gradient(135deg,#fafafa_0%,#f3f3f3_100%)]
            `}
        >
            {/* Верхний ряд: имя, страна, рейтинг */}
            <div className="flex items-center gap-2 flex-none w-full">
                <span className={`${TEXT_STYLES.bold14}`}>
                    {name}, {country}
                </span>
                <div className="flex gap-[2px]">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                            key={i}
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill={i < rating ? "#FFD900" : "none"}
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M12 .587l3.668 7.431L24 9.748l-6 5.853L19.335 24 12 19.897 4.665 24 6 15.601 0 9.748l8.332-1.73L12 .587z"
                                stroke="#FFD900"
                                strokeWidth={i < rating ? 0 : 1} // закрашенные звезды без бордера, пустые с 1px бордером
                                strokeLinejoin="round"
                                strokeLinecap="round"
                            />
                        </svg>
                    ))}
                </div>
            </div>

            {/* Отступ */}
            <div className="h-[10px] flex-none" />

            {/* Текст отзыва */}
            <p className={`${TEXT_STYLES.regular14} text-[#868686] leading-[16px] overflow-hidden break-words whitespace-normal text-left`}>
                {review}
            </p>
        </div>
    );
};

export default CustomReviewTile;
