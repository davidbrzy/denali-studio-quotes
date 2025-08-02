import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";

interface IconButtonProps {
    hierarchy: "primary" | "secondary";
    icon: string;
    href?: string;
    targetblank?: boolean;
    onClick?: () => void;
}

export default function IconButton({ hierarchy, icon, href, targetblank = false, onClick }: IconButtonProps) {
    let bgColor;
    let borderColor;
    let iconColor;

    switch (hierarchy) {
        case "primary":
            bgColor = "bg-[#1570ef]";
            borderColor = "border-[#1570ef]";
            iconColor = "text-white";
            break;
        case "secondary":
            bgColor = "bg-white";
            borderColor = "border-[#d0d5dd]";
            iconColor = "text-[#023740]";
            break;
    }

    const className = `w-[2.875rem] h-[2.875rem] flex items-center justify-center rounded-lg ${bgColor} border ${borderColor} ${iconColor} cursor-pointer`;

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
                <FontAwesomeIcon icon={["far", icon] as IconProp} className="fa-fw" />
            </a>
        );
    }

    return (
        <button
            className={className}
            onClick={onClick}
        >
            <FontAwesomeIcon icon={["far", icon] as IconProp} className="fa-fw" />
        </button>
    );
}