import ButtonGroup from "./ButtonGroup";

export default function ReferencesAndOurApproach() {
    return (
        <ButtonGroup
            buttons={[
                {
                    hierarchy: "primary",
                    icon: "message-quote",
                    text: "Přehled referencí",
                    href: "https://denali.cz/reference/"
                },
                {
                    hierarchy: "secondary",
                    icon: "mug-hot",
                    text: "Náš přístup k projektům",
                    href: "https://denali.cz/nas-pristup/",
                }
            ]}
        />
    );
}