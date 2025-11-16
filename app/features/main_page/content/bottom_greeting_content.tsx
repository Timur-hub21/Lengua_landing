import { TEXT_STYLES } from "@/constants/text_styles";
import { ICONS } from "@/constants/icons";

export default function GreetingContent() {
    return (
        <div className="flex justify-center items-center w-full">

            {/* Left Column */}
            <div className="flex flex-col items-start text-left">

                <div className={`leading-tight ${TEXT_STYLES.heavy72}`}>
                    <span className="text-[#2F2F2F]">Скачивай </span>
                    <span className="text-[#00D168]">Lengua8</span>
                    <br />
                    <span className="text-[#2F2F2F]">прямо сейчас!</span>
                </div>

                <div className="h-12" />

                <p className={`${TEXT_STYLES.regular24}`}>
                    Всего 15 минут в день — и твой английский станет увереннее.
                </p>

                <div className="h-12" />

                <p className={`${TEXT_STYLES.regular24}`}>
                    Самое главное бесплатно
                </p>

                <div className="h-12" />

                {/* Buttons */}
                <div className="flex flex-row gap-6">
                    <button className="w-[120px] h-[40px] bg-gray-200 rounded-lg" />
                    <button className="w-[120px] h-[40px] bg-gray-200 rounded-lg" />
                </div>

            </div>

            <div className="w-[53px]" />

            {/* Panda */}
            <img
                src={ICONS.greetingPanda}
                width={445}
                height={445}
                alt="Greeting Panda"
            />
        </div>
    );
}
