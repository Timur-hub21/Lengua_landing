"use client";

import AppBar from "@/components/AppBar";

export default function ProductPage() {
  return (
    <main className="flex flex-col min-h-screen text-center bg-[#F9F9F9] font-[Comfortaa]">
      <AppBar />

      <div className="flex flex-col items-center justify-center flex-1 mt-24 gap-6">
        <h1 className="text-[40px] font-bold text-[#2F2F2F]">Страница продукта</h1>
        <p className="text-[16px] text-[#868686] max-w-xl">
          Здесь будет описание продукта, карточки товаров, изображения и кнопки покупки.
        </p>
        <button className="px-6 py-3 bg-[#00D168] text-white rounded font-semibold">
          Купить
        </button>
      </div>
    </main>
  );
}
