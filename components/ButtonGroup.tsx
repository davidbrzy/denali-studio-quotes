import Button from "./Button";

interface ButtonGroupProps {
    buttons: {
        hierarchy: "primary" | "secondary" | "tertiary";
        icon?: string;
        text: string;
        href?: string;
    }[];
}

export default function ButtonGroup({ buttons }: ButtonGroupProps) {
    return (
        <div className="flex flex-wrap gap-3">
            {buttons.map((button, index) => (
                <Button
                    key={index}
                    hierarchy={button.hierarchy}
                    isIcon={true}
                    icon={button.icon}
                    text={button.text}
                    href={button.href}
                    targetblank={true}
                />
            ))}
        </div>
    );
}