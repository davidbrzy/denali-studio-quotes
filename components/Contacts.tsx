import Contact from "./Contact";

export default function Contacts({ contacts, language }: { contacts: string[], language: string }) {
    return (
        <div className="flex flex-wrap gap-6">
            {contacts.map((contact) => (
                <Contact key={contact} id={contact} language={language} />
            ))}
        </div>
    )
}