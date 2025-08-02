"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface Contact {
    picture: string;
    name: string;
    position: string;
    email: string;
    phone: string;
}

export default function Contact({ id, language }: { id: string, language: string }) {
    const [contact, setContact] = useState<Contact | null>(null);

    useEffect(() => {
        if (!id) return;

        async function fetchContact() {
            try {
                const response = await fetch("/api/get-contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ initials: id })
                });
                if (!response.ok) {
                    throw new Error("Failed to fetch contact data.");
                }
                const data = (await response.json()) as Contact;
                setContact(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchContact();
    }, [id]);

    if (!contact) return;

    // Remove whitespace from the phone number
    const phoneFormatted = contact.phone.replace(/\s/g, '');

    return (
        <div className="w-full sm:w-96 flex rounded-xl bg-[#f9fafb] overflow-hidden">
            <div className="h-full relative aspect-square">
                <Image
                    src={contact.picture}
                    alt={contact.name}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="h-full w-full object-cover absolute top-0 left-0"
                />
            </div>
            <div className="p-3 space-y-3">
                <div>
                    <h3 className="!text-[#344054] !text-base !font-semibold !mb-0">{contact.name}</h3>
                    <p className="text-[#667085] text-sm">
                        {language === "cs" && contact.position}
                    </p>
                </div>
                <div className="space-y-1.5">
                    <p><a href={`mailto:${contact.email}`} className="text-[#175cd3] text-sm font-semibold">{contact.email}</a></p>
                    <p><a href={`tel:${phoneFormatted}`} className="text-[#175cd3] text-sm font-semibold">{contact.phone}</a></p>
                </div>
            </div>
        </div>
    );
}