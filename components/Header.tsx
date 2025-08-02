import Image from "next/image";
import HeaderButtons from "./HeaderButtons";
import AcceptOfferButton from "./AcceptOfferButton";

interface HeaderProps {
    id: string;
    requiredEmail: string;
    language: "cs" | "en";
}

export default function Header({ id, requiredEmail, language }: HeaderProps) {
    return (
        <header className="sticky w-screen h-[3.75rem] top-0 z-10 bg-white border-b border-[#f2f4f7]">
            <div className="max-w-7xl mx-auto h-full flex justify-between items-stretch px-4 py-2 md:px-8">
                <Image
                    src="/logo_shortened.svg"
                    alt="Logo Denali studio"
                    width={70}
                    height={16}
                    className="sm:hidden"
                />
                <Image
                    src="/logo.svg"
                    alt="Logo Denali studio"
                    width={130}
                    height={16}
                    className="hidden sm:block"
                />
                <div className="flex gap-x-4">
                    <HeaderButtons id={id} language={language} />
                    <AcceptOfferButton
                        id={id}
                        requiredEmail={requiredEmail}
                        language={language}
                    />
                </div>
            </div>
        </header>
    );
}