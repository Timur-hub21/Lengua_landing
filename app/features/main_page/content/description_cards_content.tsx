"use client";

import { ICONS } from "@/constants/icons";
import { TEXT_STYLES } from "@/constants/text_styles";

export default function DescriptionCardsContent() {
    return (
        <div className="flex justify-center">
            <div className="grid grid-cols-2 gap-[12px]">
                {/* Cheap Card */}
                <div className="relative w-[324px] h-[300px]">
                    <img src={ICONS.cheapCard} alt="Cheap" className="w-full h-full object-cover rounded-md" />
                    <div className="absolute top-6 left-6 right-6 text-left">
                        <h3 className={`${TEXT_STYLES.bold28}`} style={{ color: "#008B45" }}>Дёшево</h3>
                        <p className={`${TEXT_STYLES.bold16} mt-1`} style={{ color: "#46A575", lineHeight: "16px" }}>
                            В 20x раз дешевле чем заниматься с репетитором.
                        </p>
                    </div>
                </div>

                {/* Effective Card */}
                <div className="relative w-[324px] h-[300px]">
                    <img src={ICONS.effectiveCard} alt="Effective" className="w-full h-full object-cover rounded-md" />
                    <div className="absolute top-6 left-6 right-6 text-left">
                        <h3 className={`${TEXT_STYLES.bold28}`} style={{ color: "#006FD1" }}>Эффективно</h3>
                        <p className={`${TEXT_STYLES.bold16} mt-1`} style={{ color: "#6293BE", lineHeight: "16px" }}>
                            Всего 15 минут в день.
                        </p>
                    </div>
                </div>

                {/* Comfort Card */}
                <div className="relative w-[324px] h-[300px]">
                    <img src={ICONS.comfortCard} alt="Comfort" className="w-full h-full object-cover rounded-md" />
                    <div className="absolute top-6 left-6 right-6 text-left">
                        <h3 className={`${TEXT_STYLES.bold28}`} style={{ color: "#983BA5" }}>Комфортно</h3>
                        <p className={`${TEXT_STYLES.bold16} mt-1`} style={{ color: "#B086B6", lineHeight: "16px" }}>
                            Доступ 24/7.Сможешь учиться в любое время.
                        </p>
                    </div>
                </div>

                {/* Adaptive Card */}
                <div className="relative w-[324px] h-[300px]">
                    <img src={ICONS.adaptiveCard} alt="Adaptive" className="w-full h-full object-cover rounded-md" />
                    <div className="absolute top-6 left-6 right-6 text-left">
                        <h3 className={`${TEXT_STYLES.bold28}`} style={{ color: "#6F6625" }}>Адаптивно</h3>
                        <p className={`${TEXT_STYLES.bold16} mt-1`} style={{ color: "#BDB78B", lineHeight: "16px" }}>
                            Персональное обучение,которое выбираешь ты сам.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
