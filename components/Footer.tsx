import Container from "./Container";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="pb-8">
            <Container>
                <p className="text-[#344054]">&copy; {year} Denali studio s.r.o.</p>
            </Container>
        </footer>
    )
}