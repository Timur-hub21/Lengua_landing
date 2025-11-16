"use client";

import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";

interface CustomCheckBoxProps {
    checked?: boolean;
    onChange?: (value: boolean) => void;
    showOnly?: boolean;
}

export default function CustomCheckBox({
    checked: initialChecked = false,
    onChange,
    showOnly = false,
}: CustomCheckBoxProps) {
    const [checked, setChecked] = useState(initialChecked);

    const toggle = () => {
        if (showOnly) return;
        const newValue = !checked;
        setChecked(newValue);
        onChange?.(newValue);
    };

    return (
        <div
            onClick={toggle}
            className={`relative w-[24px] h-[24px] rounded-[10px] flex items-center justify-center transition-all duration-300 ${showOnly ? "cursor-default" : "cursor-pointer"
                }`}
            style={{
                border: checked ? "none" : "1.5px solid #D2D2D2",
                backgroundColor: checked ? "#FF4D6D" : "transparent",
            }}
        >
            {/* Анимация заливки */}
            <AnimatePresence>
                {checked && (
                    <motion.div
                        key="fill"
                        className="absolute inset-0 rounded-[10px] bg-[#FF4D6D]"
                        initial={{ scale: 0.3, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.3, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    />
                )}
            </AnimatePresence>

            {/* Анимация галочки */}
            <AnimatePresence>
                {checked && (
                    <motion.svg
                        key="check"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth={3}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-[16px] h-[16px] z-10"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        exit={{ pathLength: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        <motion.path d="M5 12l4 4 9-9" />
                    </motion.svg>
                )}
            </AnimatePresence>
        </div>
    );
}
