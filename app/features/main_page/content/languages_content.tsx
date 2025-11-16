"use client";

import { ICONS } from "@/constants/icons";
import { TEXT_STYLES } from "@/constants/text_styles";
import CustomCheckBox from "@/components/buttons/CustomCheckBox";

export default function LanguagesContent() {
    const items = [
        "Английский, испанский, французский\n и другие популярные языки;",
        "Восточные и редкие: японский, корейский,\nтурецкий, арабский;",
        "Можно изучать сразу несколько языков\nи переключаться между ними.",
    ];

    return (
        <div className="flex justify-center items-center w-full">
            <div className="flex flex-col items-start text-left">
                <h2 className={`${TEXT_STYLES.heavy36} text-[#FF4D6D] leading-[44px]`}>40+ языков</h2>
                <div className="h-[16px]" />
                <p className={`${TEXT_STYLES.regular16} text-[#868686]`}>
                    от топовых до редких, учи то, что реально хочется!
                </p>
                <div className="h-[24px]" />
                <div className="flex flex-col space-y-[24px]">
                    {items.map((text, index) => (
                        <div key={index} className="flex items-center">
                            <div className="mr-[12px]">
                                <CustomCheckBox showOnly checked />
                            </div>
                            <span className={`${TEXT_STYLES.regular16} text-[#868686] whitespace-pre-line`}>
                                {text}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
            <div className="w-[48px]" />
            <img src={ICONS.languages} alt="Languages" className="w-[313px] h-[350px] object-contain" />
        </div>
    );
}
