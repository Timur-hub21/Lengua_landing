"use client";

import { ICONS } from "@/constants/icons";
import { TEXT_STYLES } from "@/constants/text_styles";

export default function AiTutorContent() {
    const messages = [
        { author: "Студент", message: "I go street with my friend yesterday." },
        { author: "AI-Тьютор", message: "Almost perfect! You can say: 'I went out with my friend yesterday'." },
        { author: "Студент", message: "Ah, went out... not go street?" },
        { author: "AI-Тьютор", message: "🔥That's it! Smooth and natural!" },
        { author: "Студент", message: "I went out with my friend yesterday." },
        { author: "AI-Тьютор", message: "Yes! 'Go out' is the natural phrase. Try it again?" },
    ];

    return (
        <div className="flex justify-center items-center w-full">
            <div className="flex flex-col space-y-[8px] w-[339px]">
                {messages.map((msg, i) => {
                    const isStudent = msg.author === "Студент";
                    const alignmentClass = isStudent
                        ? "ml-0 mr-[48px] self-start"
                        : "ml-[48px] mr-0 self-end";

                    return (
                        <div
                            key={i}
                            className={`flex flex-col rounded-[10px] border-[1.5px] border-[#D2D2D2] bg-transparent p-[12px] w-fit max-w-full ${alignmentClass}`}
                        >
                            <span
                                className={`${TEXT_STYLES.bold14} text-left`}
                                style={{ color: isStudent ? "#006FD1" : "#00D168" }}
                            >
                                {msg.author}
                            </span>
                            <p
                                className={`${TEXT_STYLES.regular14} text-left break-words`}
                                style={{ color: "#868686", lineHeight: "1" }}
                            >
                                {msg.message}
                            </p>
                        </div>
                    );
                })}
            </div>

            <div className="w-[36px]" />

            <img
                src={ICONS.learnWithTutor}
                alt="Learn with tutor"
                className="w-[225px] h-[450px] object-contain"
            />

            <div className="w-[36px]" />

            <div className="flex flex-col items-start">
                <div className="flex gap-1">
                    <div className="px-[12px] py-[2px] rounded-[100px] border-[1.5px] border-[#006FD1] text-[#006FD1] text-[16px] font-reg16">быстро</div>
                    <div className="px-[12px] py-[2px] rounded-[100px] border-[1.5px] border-[#006FD1] text-[#006FD1] text-[16px] font-reg16">комфортно</div>
                    <div className="px-[12px] py-[2px] rounded-[100px] bg-[#006FD1] text-[#FFFFFF] text-[16px] font-reg16 mt-[1.5px]">бесплатно</div>
                </div>

                <div className="h-[24px]" />

                <div className="text-left">
                    <span className="font-sf-rounded font-extrabold text-[48px] leading-[56px] text-[#2F2F2F]">Обучение с</span>
                    <span className="block font-sf-rounded font-extrabold text-[48px] leading-[56px] text-[#00D168]">AI-тьютор</span>
                </div>

                <div className="h-[24px]" />

                <div className="text-left text-[16px] font-reg16 text-[#868686]">
                    Неважно, интроверт ты или нет<br />
                    - практика становится комфортной.
                </div>
            </div>
        </div>
    );
}
