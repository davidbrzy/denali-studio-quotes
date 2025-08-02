import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

interface CardProps {
    icon?: string;
    text: string;
}

export default function Card({ icon, text }: CardProps) {
    return (
        <div className={`${icon && "grid grid-cols-1 grid-rows-[1fr_auto] gap-y-5"} rounded-lg bg-[#f9fafb] p-6`}>
            {icon && <FontAwesomeIcon icon={["far", icon] as IconProp} className="text-[#1570ef] text-2xl" />}
            <p className="text-xl md:text-2xl font-medium">{text}</p>
        </div>
    );
}