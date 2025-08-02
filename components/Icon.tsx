import Image from "next/image";

interface IconProps {
    src: string;
    alt?: string;
}

export default function Icon({ src, alt }: IconProps) {
    return (
        <div className="flex justify-start">
            <div className="p-3 bg-[#f9fafb] rounded-lg border border-[#F2F4F7]">
                <Image
                    src={src}
                    alt={alt || "Ikona"}
                    width={32}
                    height={32}
                    className="object-contain"
                />
            </div>
        </div>
    )
}