"use client";

import { useState } from "react";
import AppBar from "@/components/AppBar";
import { ICONS } from "@/constants/icons";
import { TEXT_STYLES } from "@/constants/text_styles";

import GreetingContent from "./content/greeting_content";
import DescriptionCardsContent from "./content/description_cards_content";
import AiTutorContent from "./content/ai_tutor_content";
import LanguagesContent from "./content/languages_content";
import ReviewsContent from "./content/reviews_content";
import BottomGreetingContent from "./content/bottom_greeting_content";
import FooterContent from "./content/footer_content";


export default function MainPage() {
  const generateColors = (count: number) =>
    Array.from({ length: count }, () =>
      `hsl(${Math.floor(Math.random() * 360)}, 70%, 80%)`
    );

  const [colors] = useState(generateColors(10));
  const [dialog, setDialog] = useState<{ visible: boolean; color: string; index: number } | null>(null);

  return (
    <main className="flex flex-col min-h-screen text-center bg-[#FFFFFF] overflow-y-auto relative">
      {/* Закреплённый AppBar */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
        <AppBar />
      </div>

      {/* Отступ после AppBar */}
      <div style={{ height: "205px" }} />

      {/* Блок приветствия */}
      <GreetingContent />

      {/* Отступ после приветствия */}
      <div style={{ height: "200px" }} />

      {/* Блок карточек */}
      <DescriptionCardsContent />

      {/* Отступ после карточек */}
      <div style={{ height: "160px" }} />

      {/* Блок AI-Тьютора */}
      <AiTutorContent />

      {/* Отступ после блока AI-Тьютора */}
      <div style={{ height: "160px" }} />

      {/* Блок языков */}
      <LanguagesContent />

      <div style={{ height: "160px" }} />

      <ReviewsContent />

      <div style={{ height: "160px" }} />

      <BottomGreetingContent />

      <FooterContent />

    </main>
  );
}
