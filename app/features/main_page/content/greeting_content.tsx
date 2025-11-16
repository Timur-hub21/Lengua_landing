"use client";

import { ICONS } from "@/constants/icons";
import { TEXT_STYLES } from "@/constants/text_styles";
import CustomButton from "@/components/buttons/CustomButton";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function GreetingContent() {
    const [snackbarVisible, setSnackbarVisible] = useState(false);

    const handleButtonClick = () => {
        setSnackbarVisible(true);
        setTimeout(() => setSnackbarVisible(false), 4000); // исчезает через 4 сек
    };

    return (
        <>
            {/* Основной блок с SVG */}
            <div className="relative flex flex-col items-center" style={{ height: "417px" }}>
                <img
                    src={ICONS.titleScreens}
                    alt="Title screens"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[566px] h-[417px] object-contain pointer-events-none select-none"
                />

                <div
                    className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center text-center"
                    style={{ top: "338.5px" }}
                >
                    <h1
                        className={`${TEXT_STYLES.heavy72} text-[#0F0F0F]`}
                        style={{ lineHeight: "54px", whiteSpace: "nowrap" }}
                    >
                        Учи <span className="text-[#00D168]">языки</span> как с другом
                    </h1>
                    <p
                        className={`${TEXT_STYLES.regular24} text-[#868686]`}
                        style={{ marginTop: "36px", whiteSpace: "nowrap" }}
                    >
                        Изучение языков с AI-тьютором, в твоем стиле общения.
                    </p>
                </div>
            </div>

            {/* Кнопки */}
            <div className="flex gap-[12px] justify-center mt-[72px]">
                <CustomButton
                    title="Скачать Lengua"
                    color="#0F0F0F"
                    width="220px"
                    icon={<img src={ICONS.downloadCloud} alt="Облако" className="w-5 h-5" />}
                    onClick={handleButtonClick}
                />

                <CustomButton
                    title="Опробовать"
                    color="#00D168"
                    width="220px"
                    icon={<img src={ICONS.gameController} alt="Контроллер" className="w-5 h-5" />}
                    onClick={handleButtonClick}
                />
            </div>

            {/* Snackbar */}
            <AnimatePresence>
                {snackbarVisible && (
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 50, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-[#2F2F2F] text-white px-6 py-4 rounded-lg shadow-lg z-50 text-center"
                    >
                        Lengua8 сейчас в разработке! 🚀<br />
                        Скоро выйдет, и вас ждёт множество интересных функций.
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
