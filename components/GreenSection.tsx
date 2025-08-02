import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import Container from "@/components/Container";

export default function GreenSection({ icon }: { icon?: string }) {
    return (
        <div className="bg-green-700 text-white py-1">
            <Container>
                <div className="max-w-[90em] mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        {icon && <FontAwesomeIcon icon={["far", icon] as IconProp} className="mr-2 text-xl" />}
                        <p>Netiskněte, sdílejte odkaz! Pojďme společně chránit životní prostředí!</p>
                    </div>
                </div>
            </Container>
        </div>
    );
}