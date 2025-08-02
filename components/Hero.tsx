import Container from "./Container";
import HeroPdfButtons from "./HeroPdfButtons";

// Font Awesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { library } from "@fortawesome/fontawesome-svg-core";
import { far } from "@fortawesome/pro-regular-svg-icons";
library.add(far);

interface HeroProps {
    id: string;
    title: string;
    subtitle: string;
    text?: string;
    language: "cs" | "en";
}

export default function Hero({ id, title, subtitle, text, language }: HeroProps) {
    let buttonText = "";

    switch (language) {
        case "cs":
            buttonText = "Přečíst nabídku";
            break;
        case "en":
            buttonText = "Read the quote";
            break;
    }

    function scrollToElement(id: string) {
        const element = document.getElementById(id);
        // Scroll to element with offset of -5rem
        if (element) {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition - 3.75 * 16;
            window.scrollBy({ top: offsetPosition, behavior: "smooth" });
        }
    }

    return (
        <div className="py-24 lg:py-28 xl:py-32">
            <Container className="space-y-9">
                <div className="space-y-1.5">
                    <p className="text-[#344054] font-medium">{subtitle}</p>
                    <h1 className="font-sans text-black text-5xl font-semibold">{title}</h1>
                </div>
                {text && <p className="max-w-2xl text-[#344054]">{text}</p>}
                <div className="flex flex-wrap justify-start gap-4">
                    <button
                        className="flex items-center gap-x-2.5 px-3.5 py-2.5 rounded-lg bg-white border border-[#d0d5dd] cursor-pointer"
                        onClick={() => scrollToElement("intro")}
                    >
                        <FontAwesomeIcon icon={["far", "arrow-down"] as IconProp} className="text-[#023740]" />
                        <span className="font-sans font-semibold text-[#023740]">{buttonText}</span>
                    </button>
                    <div className="flex flex-wrap gap-4 sm:hidden">
                        <HeroPdfButtons id={id} language={language} />
                    </div>
                </div>
            </Container>
        </div>
    )
}