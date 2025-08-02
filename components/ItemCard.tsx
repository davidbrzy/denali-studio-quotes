"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";

interface ItemCard {
    iconType: string;
    icon: string;
    heading: string;
    text: string;
    price: string;
    firstYearFree?: boolean;
}

interface IconData {
    src: string;
    alt: string;
}

function FaIcon({ icon }: { icon: string }) {
    return (
        <FontAwesomeIcon
            icon={["far", icon] as IconProp}
            className="text-[#1570ef] text-2xl mb-4"
        />
    );
}

function CustomIcon({ icon }: { icon: string }) {
    const [iconData, setIconData] = useState<IconData | null>(null);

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

    if (!iconData) return null;

    return (
        <Image
            src={iconData.src}
            alt={iconData.alt}
            width={24}
            height={24}
            className="object-contain mb-4"
        />
    );
}

export default function ItemCard({ iconType, icon, heading, text, price, firstYearFree }: ItemCard) {
    return (
        <div className="rounded-xl bg-[#f9fafb] p-6  border border-[#e4e7ec]">
            {iconType === "fa" && <FaIcon icon={icon} />}
            {iconType === "custom" && <CustomIcon icon={icon} />}
            <div className="space-y-2">
                <p className="text-xl md:text-2xl font-medium">{heading}</p>
                {text && <p className="text-[#475467]">{text}</p>}
                {firstYearFree ? (
                    <>
                        <p className={"text-[#1570ef] font-medium"}>
                            <s>{price}</s>
                        </p>
                        <p className="text-[#1570ef] font-medium">Na první rok k webu zdarma</p>
                    </>
                ) : (
                    <p className={"text-[#1570ef] font-medium"}>{price}</p>
                )}
            </div>
        </div>
    );
}