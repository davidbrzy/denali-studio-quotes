"use client";

import Image from "next/image";
import { ReactNode, useState, useEffect } from "react";
import Container from "./Container";

interface Contact {
    picture: string;
    name: string;
    position: string;
    email: string;
    phone: string;
}

interface IntroProfile {
    id: string;
    className?: string;
}

function IntroProfile({ id, className }: IntroProfile) {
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

    return (
        <Image
            src={contact.picture}
            alt={contact.name}
            width={0}
            height={0}
            sizes="100vw"
            className={`w-20 h-20 max-w-[none] rounded-full aspect-ratio object-cover border-[5px] border-[#f0f4f7] ${className}`}
        />
    )
}

export function IntroProfiles({ assignees }: { assignees: string[] }) {
    return (
        <div className="flex flex-nowrap relative left-[-5px]">
            {assignees.map((assignee, index) => (
                <div key={index} className="w-16">
                    <IntroProfile id={assignee} />
                </div>
            ))}
        </div>
    )
}

export function IntroText({ children }: { children: ReactNode }) {
    return <div className="space-y-4">{children}</div>
}

export function Intro({ children }: { children: ReactNode }) {
    return (
        <div id="intro" className="bg-[#f0f4f7] py-24 lg:py-28 xl:py-32">
            <Container className="space-y-6">{children}</Container>
        </div>
    )
}