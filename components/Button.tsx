import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";

interface ButtonProps {
    hierarchy: "primary" | "secondary" | "tertiary";
    isIcon?: boolean;
    icon?: string;
    text?: string;
    href?: string;
    targetblank?: boolean;
    onClick?: () => void;
}

export default function Button({
    hierarchy,
    isIcon = false,
    icon,
    text,
    href,
    targetblank = false,
    onClick
}: ButtonProps) {
    let bgColor = "";
    let borderColor = "";
    let textColor = "";

    switch (hierarchy) {
        case "primary":
            bgColor = "bg-[#1570ef]";
            borderColor = "border-[#1570ef]";
            textColor = "text-white";
            break;
        case "secondary":
            bgColor = "bg-white";
            borderColor = "border-[#d0d5dd]";
            textColor = "text-[#023740]";
            break;
    }

    const className = `h-[2.875rem] inline-flex items-center gap-x-2.5 px-3.5 rounded-lg ${bgColor} border ${borderColor} ${textColor} cursor-pointer`;

    if (href) {
        return (
            <a
                href={href}
                className={className}
                {...(targetblank && {
                    target: "_blank",
                    rel: "noopener noreferrer"
                })}
            >
                {isIcon && (
                    <FontAwesomeIcon icon={["far", icon] as IconProp} className="fa-fw" />
                )}
                {text}
            </a>
        );
    }

    return (
        <button
            className={className}
            onClick={onClick}
        >
            {isIcon && (
                <FontAwesomeIcon icon={["far", icon] as IconProp} className="fa-fw" />
            )}
            {text}
        </button>
    );
}