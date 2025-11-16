"use client";

import React, { useRef, useEffect, useState } from "react";
import CustomReviewTile from "@/components/tiles/CustomReviewTile";
import { TEXT_STYLES } from "@/constants/text_styles";

const reviewsTop = [
    { name: "Noah", country: "Spain", review: "Отличный сервис! Я учу языки каждый день и вижу реальный прогресс. Занятия мотивируют и дают уверенность в своих знаниях. Очень удобно и эффективно для самостоятельного обучения.", rating: 5 },
    { name: "Clara", country: "France", review: "Каждое занятие мотивирует и реально помогает учить французский. Приятный интерфейс, интересные задания и постоянная обратная связь. Уже через пару недель заметила явный прогресс.", rating: 5 },
    { name: "Lucas", country: "Denmark", review: "Занятия интересные, прогресс заметен буквально через неделю. AI-тьютор подбирает задания под мой уровень, что делает обучение комфортным. Очень рекомендую!", rating: 5 },
    { name: "James", country: "Poland", review: "Сервис удобный, хотелось бы больше разговорных упражнений. Иногда задания повторяются, но в целом помогает развивать навыки. Хороший вариант для самостоятельного изучения.", rating: 4 },
    { name: "Emma", country: "Italy", review: "Интерфейс интуитивный, задания увлекательные и мотивируют. Приятно учиться без ощущения давления. Каждый день новые полезные упражнения.", rating: 5 },
    { name: "Mia", country: "Portugal", review: "Хороший сервис, но хотелось бы больше интерактива. Иногда ощущается однообразие заданий, но в целом обучение эффективное. С удовольствием продолжаю использовать.", rating: 4 },
    { name: "Sophia", country: "Germany", review: "Интересные задания, понятные объяснения и реальный прогресс. Сервис помогает закреплять материал и расширять словарный запас. Занятия проходят легко и увлекательно.", rating: 5 },
    { name: "Elijah", country: "Netherlands", review: "AI-тьютор точно подбирает задания под мой уровень. Очень удобно для самостоятельного изучения. Занятия разнообразные, прогресс заметен быстро.", rating: 5 },
    { name: "Amelia", country: "Ireland", review: "В целом нравится, но мотивацию можно усилить. Приятный интерфейс и полезные упражнения, но хотелось бы больше интерактива. Занятия полезные и интересные.", rating: 4 },
    { name: "Isabella", country: "Belgium", review: "Учиться приятно и легко, каждое занятие продуктивное. Программа мотивирует возвращаться к обучению каждый день. Отличный инструмент для практики.", rating: 5 },
    { name: "Oliver", country: "Sweden", review: "Рекомендую всем: занятия структурированные и эффективные. AI-тьютор делает обучение увлекательным. Увидел значительный прогресс за короткое время.", rating: 5 },
    { name: "Ava", country: "Norway", review: "Очень удобно для ежедневной практики, прогресс заметен быстро. Сервис предлагает интересные задания и интерактивные упражнения. Учить язык стало легко и приятно.", rating: 5 },
    { name: "Ethan", country: "Finland", review: "Иногда повторяются материалы, но в целом удобно. Занятия помогают закреплять знания и расширять словарный запас. Удобный и практичный инструмент для изучения языков.", rating: 4 },
    { name: "Liam", country: "UK", review: "AI-тьютор быстро улучшает разговорный английский, очень удобно. Задания интересные и полезные, прогресс ощущается после нескольких дней. Рекомендую!", rating: 5 },
];

const reviewsBottom = [
    { name: "Jack", country: "Netherlands", review: "Занятия мотивируют и помогают регулярно учить язык. Интересные задания и полезная обратная связь. Прогресс виден уже через пару недель.", rating: 5 },
    { name: "Charlotte", country: "France", review: "AI-тьютор реально помогает улучшать французский каждый день. Удобный интерфейс и разнообразные задания. Результаты заметны быстро и это мотивирует.", rating: 5 },
    { name: "Ella", country: "Norway", review: "Удобный интерфейс и эффективная практика каждый день. Сервис помогает расширять словарный запас и улучшать грамматику. Очень довольна результатами.", rating: 5 },
    { name: "Alexander", country: "Spain", review: "Теперь учить испанский стало интересным и эффективным. Интерактивные задания помогают закреплять знания. Занятия легко включить в повседневную жизнь.", rating: 5 },
    { name: "Grace", country: "Portugal", review: "В целом удобно, но некоторые материалы повторяются. Занятия полезные, но хотелось бы больше разнообразия. Приятный сервис.", rating: 4 },
    { name: "Daniel", country: "Denmark", review: "Неплохо, но хотелось бы больше практических упражнений. Сервис помогает закреплять материал и развивать навыки. Удобно и эффективно.", rating: 4 },
    { name: "Sebastian", country: "Sweden", review: "Прогресс виден уже через несколько занятий, супер! Отличная методика и интересные задания. Очень удобно и мотивирующе.", rating: 5 },
    { name: "Leo", country: "Finland", review: "Приятный сервис, но хотелось бы больше интерактивных заданий. Несмотря на это, занятия полезные и интересные. Помогает улучшать навыки.", rating: 4 },
    { name: "Henry", country: "UK", review: "Очень удобно и быстро учить английский, задания мотивируют. Программа подбирает материалы под мой уровень. Результаты впечатляют.", rating: 5 },
    { name: "Amelia", country: "Italy", review: "Задания идеально соответствуют уровню, рекомендую. Прогресс заметен уже через несколько дней. Очень удобный сервис для изучения языка.", rating: 5 },
    { name: "Chloe", country: "Belgium", review: "Учиться легко и интересно, сервис отличный. Занятия увлекательные и полезные. Рекомендую всем, кто хочет прогрессировать.", rating: 5 },
    { name: "Luna", country: "Germany", review: "Очень удобно, задания мотивируют продолжать обучение. Прогресс ощущается уже через неделю. Отличный инструмент для самостоятельного изучения.", rating: 5 },
];

const ReviewsContent: React.FC = () => {
    const topRef = useRef<HTMLDivElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);
    const spacing = 250;

    const [modalReview, setModalReview] = useState<null | typeof reviewsTop[0]>(null);

    useEffect(() => {
        const speed = 0.15;

        let topX = 0;
        const animateTop = () => {
            const container = topRef.current;
            if (!container) return;
            topX -= speed;
            const totalWidth = container.scrollWidth / 2 + spacing;
            if (Math.abs(topX) >= totalWidth) topX = 0;
            container.style.transform = `translateX(${topX}px)`;
            requestAnimationFrame(animateTop);
        };
        animateTop();

        let bottomX = 0;
        const animateBottom = () => {
            const container = bottomRef.current;
            if (!container) return;
            bottomX += speed;
            const totalWidth = container.scrollWidth / 2 + spacing;
            if (bottomX >= totalWidth) bottomX = 0;
            container.style.transform = `translateX(${-bottomX}px)`;
            requestAnimationFrame(animateBottom);
        };
        animateBottom();
    }, []);

    return (
        <div className="w-full overflow-hidden py-4 flex flex-col items-center">
            {/* Заголовки */}
            <div className="flex flex-col items-center leading-[72px]">
                <h2 className={`${TEXT_STYLES.heavy72} text-[#00D168] header-animate`}>Ты не один...</h2>
                <h2 className={`${TEXT_STYLES.heavy72} text-[#2F2F2F] ml-[60px] header-animate`}>нас тысячи!</h2>
            </div>


            <div className="h-[80px]" />

            {/* Верхний список */}
            <div className="relative w-full overflow-hidden py-[12px]">
                <div ref={topRef} className="flex items-center gap-[24px] whitespace-nowrap will-change-transform">
                    {reviewsTop.map((r, i) => (
                        <CustomReviewTile key={`top-a-${i}`} {...r} onClick={() => setModalReview(r)} />
                    ))}
                    <div style={{ width: spacing, flexShrink: 0 }} />
                    {reviewsTop.map((r, i) => (
                        <CustomReviewTile key={`top-b-${i}`} {...r} onClick={() => setModalReview(r)} />
                    ))}
                </div>
            </div>

            <div className="h-[24px]" />

            {/* Нижний список */}
            <div className="relative w-full overflow-hidden py-[12px]">
                <div ref={bottomRef} className="flex items-center gap-[24px] whitespace-nowrap will-change-transform">
                    {reviewsBottom.map((r, i) => (
                        <CustomReviewTile key={`bottom-a-${i}`} {...r} onClick={() => setModalReview(r)} />
                    ))}
                    <div style={{ width: spacing, flexShrink: 0 }} />
                    {reviewsBottom.map((r, i) => (
                        <CustomReviewTile key={`bottom-b-${i}`} {...r} onClick={() => setModalReview(r)} />
                    ))}
                </div>
            </div>

            {/* Модалка */}
            {modalReview && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-[400px] max-w-[90%] relative border-[2px] border-[#00D168]">
                        <button
                            className="absolute top-2 right-2 text-gray-500 hover:text-black"
                            onClick={() => setModalReview(null)}
                        >
                            ✕
                        </button>

                        {/* Имя, страна, рейтинг */}
                        <div className="flex items-center gap-2 mb-4">
                            <span className={`${TEXT_STYLES.bold14}`}>
                                {modalReview.name}, {modalReview.country}
                            </span>
                            <div className="flex gap-[2px]">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <svg
                                        key={i}
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill={i < modalReview.rating ? "#FFD900" : "none"} // закрашиваемые и пустые звезды
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M12 .587l3.668 7.431L24 9.748l-6 5.853L19.335 24 12 19.897 4.665 24 6 15.601 0 9.748l8.332-1.73L12 .587z"
                                            stroke="#FFD900"
                                            strokeWidth={i < modalReview.rating ? 0 : 1} // пустые звезды с бордером
                                            strokeLinejoin="round"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                ))}
                            </div>
                        </div>


                        {/* Полный отзыв */}
                        <p className={`${TEXT_STYLES.regular14} text-[#868686] whitespace-pre-line`}>
                            {modalReview.review}
                        </p>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ReviewsContent;
