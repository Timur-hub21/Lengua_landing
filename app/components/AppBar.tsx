"use client";

import { usePathname, useRouter } from "next/navigation";
import { ICONS } from "@/constants/icons";
import CustomButton from "@/components/buttons/CustomButton";
import { motion, AnimatePresence } from "framer-motion";
import { TEXT_STYLES } from "@/constants/text_styles";
import { useState } from "react";

export default function AppBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const tabs = [
    { title: "Главная", path: "/" },
    { title: "Продукт", path: "/features/product" },
    { title: "Отзывы", path: "/features/reviews" },
  ];

  const handleTabClick = (path: string) => {
    router.push(path);
  };

  const handleDownloadClick = () => {
    setSnackbarVisible(true);
    setTimeout(() => setSnackbarVisible(false), 4000); // через 4 сек исчезает
  };

  return (
    <div className="w-full h-[96px] bg-[#FDFDFD] flex items-center justify-center relative px-[260px] py-[12px]">
      {/* Логотип */}
      <div className="absolute left-[260px] flex items-center gap-3">
        <img src={ICONS.panda} alt="Lengua Panda" className="w-[36px] h-[36px]" />
        <span className={`${TEXT_STYLES.logo13_5} text-[#2F2F2F]`}>
          LENGUA8
        </span>
      </div>

      {/* Таб навигация по центру */}
      <div className="flex items-center gap-[48px]">
        {tabs.map((tab) => {
          const isActive = pathname === tab.path;

          return (
            <div
              key={tab.title}
              className="flex flex-col items-center cursor-pointer"
              onClick={() => handleTabClick(tab.path)}
            >
              <motion.span
                className={`${TEXT_STYLES.bold16} ${isActive ? "text-[#00D168]" : "text-[#868686]"}`}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {tab.title}
              </motion.span>

              {isActive && (
                <motion.div
                  layoutId="active-dot"
                  className="w-2 h-2 bg-[#00D168] rounded-full mt-2"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Кнопка справа */}
      <div className="absolute right-[260px]">
        <CustomButton
          title="Скачать Lengua"
          color="#0F0F0F"
          icon={<img src={ICONS.downloadCloud} alt="Download Cloud" />}
          onClick={handleDownloadClick}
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
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-[#2F2F2F] text-white px-6 py-4 rounded-lg shadow-lg z-50"
          >
            Lengua8 сейчас в разработке! 🚀<br />
            Скоро выйдет, и вас ждёт множество интересных функций.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
