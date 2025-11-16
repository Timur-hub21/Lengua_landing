"use client";

import AppBar from "@/components/AppBar";

export default function ReviewPage() {
  return (
    <main className="flex flex-col min-h-screen text-center bg-[#F0F0F0] font-[Comfortaa]">
      <AppBar />

      <div className="flex flex-col items-center justify-center flex-1 mt-24 gap-6">
        <h1 className="text-[40px] font-bold text-[#2F2F2F]">Отзывы</h1>
        <p className="text-[16px] text-[#868686] max-w-xl">
          Здесь будут отзывы пользователей о продукте. Можно добавить карточки с отзывами и рейтинги.
        </p>
        <button className="px-6 py-3 bg-[#00D168] text-white rounded font-semibold">
          Оставить отзыв
        </button>
      </div>
    </main>
  );
}
