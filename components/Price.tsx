"use client";

import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface PriceBoxProps {
    language: "cs" | "en";
    price?: string;
    link?: string;
    children?: ReactNode;
    type?: string;
    value?: number;
    advance?: boolean;
    advancePercentage?: number;
    currency?: string;
    customPrice?: string;
}

interface PriceContentProps {
    language: "cs" | "en";
    children: ReactNode;
}

export function PriceBox({ language = "cs", price, link, children, type, value, advance, advancePercentage, currency, customPrice }: PriceBoxProps) {
    if (price) {
        return (
            <div className="w-full sm:max-w-[calc(33.3333%-1em)] space-y-6 rounded-xl border border-[#e4e7ec] p-6 bg-[#f9fafb]">
                <div className="space-y-1.5">
                    <p className="text-[#344054] font-medium">{price}</p>
                    <div className="text-[#475467] space-y-1.5">{children}</div>
                </div>
                {link && (
                    <div className="flex justify-start">
                        <Button
                            asChild
                            variant="default"
                            className="bg-blue border-blue transition-colors hover:bg-blueHover hover:border-blueHover"
                        >
                            <a
                                href={link}
                                target="_blank"
                                rel="noopener"
                            >
                                {language === "cs" ? "Odkaz na nabídku" : "Link to the quote"}
                            </a>
                        </Button>
                    </div>
                )}
            </div>
        );
    }

    let displayCurrency: string = "";
    let displayValue: string = "";
    let displayPrice: string = "";
    let description: ReactNode = null;

    if (type !== "custom") {
        displayCurrency = currency === "czk" ? "Kč" : currency === "eur" ? "€" : "";
        displayValue = value?.toLocaleString("cs-CZ", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
            useGrouping: true
        }) || "";

        switch (type) {
            case "fixed":
                if (language === "cs") {
                    displayPrice = `${displayValue} ${displayCurrency} bez DPH`;
                } else if (language === "en") {
                    displayPrice = `${displayValue} ${displayCurrency} excluding VAT`;
                }
                break;
            case "hourly":
                if (language === "cs") {
                    displayPrice = `${displayValue} ${displayCurrency} bez DPH/hodinu`;
                } else if (language === "en") {
                    displayPrice = `${displayValue} ${displayCurrency} excluding VAT/hour`;
                }
                break;
            case "monthly":
                if (language === "cs") {
                    displayPrice = `${displayValue} ${displayCurrency} bez DPH měsíčně`;
                } else if (language === "en") {
                    displayPrice = `${displayValue} ${displayCurrency} excluding VAT/month`;
                }
                break;
        }
    }

    if (type === "monthly" || type === "hourly" || type === "custom" && !children) {
        description = children;
    } else if (type === "fixed" && !advance && !children) {
        switch (language) {
            case "cs":
                description = <p>Vyúčtování po předání projektu</p>;
                break;
            case "en":
                description = <p>Payment upon project delivery</p>;
                break;
        }
    } else if (type === "fixed" && advance && advancePercentage && !children) {
        switch (language) {
            case "cs":
                description = (
                    <>
                        <p>Záloha {advancePercentage}% z celkové částky</p>
                        <p>Vyúčtování po předání projektu</p>
                    </>
                );
                break;
            case "en":
                description = (
                    <>
                        <p>{advancePercentage} advance payment</p>
                        <p>Payment upon project delivery</p>
                    </>
                );
                break;
        }
    } else if (children) {
        description = children;
    }

    return (
        <div className="w-full sm:max-w-[calc(33.3333%-1em)] space-y-6 rounded-xl border border-[#e4e7ec] p-6 bg-[#f9fafb]">
            <div className="space-y-1.5">
                {type === "custom" ? (
                    <>
                        {customPrice && <p className="text-[#344054] font-medium">{customPrice}</p>}
                    </>
                ) : (
                    <>
                        {displayPrice && <p className="text-[#344054] font-medium">{displayPrice}</p>}
                    </>
                )}
                <div className="text-[#475467] space-y-1.5">{description}</div>
            </div>
            {link && (
                <div className="flex justify-start">
                    <Button
                        asChild
                        variant="default"
                        className="bg-blue border-blue transition-colors hover:bg-blueHover hover:border-blueHover"
                    >
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener"
                        >
                            {language === "cs" ? "Odkaz na nabídku" : "Link to the quote"}
                        </a>
                    </Button>
                </div>
            )}
        </div>
    );
}

export function PriceContent({ language = "cs", children }: PriceContentProps) {
    return (
        <div className="space-y-1.5 pt-6">
            <h4 className="!text-[#344054] !text-base !font-medium !mb-1.5">
                {language === "cs" ? "Obsah služby:" : "Scope of service:"}
            </h4>
            <ul className="text-[#475467]">{children}</ul>
        </div>
    );
}

export function PriceSection({ children }: { children: ReactNode }) {
    return <div className="flex flex-wrap gap-6 sm:flex-nowrap">{children}</div>;
}