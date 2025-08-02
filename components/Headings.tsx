"use client";

import { ReactNode, useState, useEffect } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";

interface HeadingProps {
    children: ReactNode;
    level: 2 | 3 | 4;
    icon?: string;
}

interface ToggleProps {
    title: string;
    children: React.ReactNode;
}

interface IconData {
    src: string;
    alt: string;
}

export function Heading({ children, level, icon }: HeadingProps) {
    const [iconData, setIconData] = useState<IconData | null>(null);
    const Tag = level === 2 ? "h2" : level === 3 ? "h3" : "h4";
    const textSize = level === 2 ? "text-3xl" : level === 3 ? "text-2xl" : "text-xl";

    useEffect(() => {
        if (!icon) return;

        async function fetchIcon() {
            try {
                const response = await fetch("/api/get-icon", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: icon })
                });
                if (!response.ok) {
                    throw new Error("Failed to fetch icon data.");
                }
                const data = (await response.json()) as IconData;
                setIconData(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchIcon();
    }, [icon]);

    if (iconData) {
        return (
            <div className="flex justify-start items-center gap-x-4 mb-6">
                {iconData && (
                    <div className="flex items-center">
                        <div className="w-12 h-12 p-3 bg-[#f9fafb] rounded-lg border border-[#F2F4F7] flex items-center justify-center">
                            <Image
                                src={iconData.src}
                                alt={iconData.alt}
                                width={32}
                                height={32}
                                className="object-contain"
                            />
                        </div>
                    </div>
                )}
                <Tag className={`font-sans text-black ${textSize} font-semibold`}>{children}</Tag>
            </div>
        );
    } else {
        return <Tag className={`mb-6 font-sans text-black ${textSize} font-semibold`}>{children}</Tag>;
    }
}

export function Toggle({ title, children }: ToggleProps) {
    const [isOpen, setIsOpen] = useState(false);

    function toggleOpen() {
        setIsOpen(!isOpen);
    };

    return (
        <div className="mb-4">
            <div className="flex items-start cursor-pointer" onClick={toggleOpen}>
                <div className="flex items-center gap-2 flex-shrink-0">
                    <FontAwesomeIcon
                        icon={["far", isOpen ? "caret-down" : "caret-right"] as IconProp}
                        className="text-gray-400 text-xl"
                    />
                    <p className="whitespace-nowrap"><strong>{title}</strong></p>
                </div>
            </div>
            {isOpen && (
                <div className="mt-2">
                    {children}
                </div>
            )}
        </div>
    );
}