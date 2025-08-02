"use client";

import { ReactNode } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Contacts from "@/components/Contacts"
import { Heading } from "@/components/Headings";
import Footer from "@/components/Footer";
import { library } from "@fortawesome/fontawesome-svg-core";
import { far } from "@fortawesome/pro-regular-svg-icons";
library.add(far);

interface QuoteProps {
    quoteId: string;
    language: "cs" | "en";
    requiredEmail: string;
    title: string;
    subtitle: string;
    contacts: string[];
    children: ReactNode;
}

export default function Quote({ quoteId, language, requiredEmail, title, subtitle, contacts, children }: QuoteProps) {
    const numberOfContacts: number = contacts.length;
    let contactsHeading = "";

    switch (language) {
        case "cs":
            if (numberOfContacts === 1) {
                contactsHeading = "Kontaktní osoba";
            } else {
                contactsHeading = "Kontaktní osoby";
            }
            break;
        case "en":
            if (numberOfContacts === 1) {
                contactsHeading = "Contact person";
            } else {
                contactsHeading = "Contact persons";
            }
            break;
    }

    return (
        <main>
            <Header
                id={quoteId}
                requiredEmail={requiredEmail}
                language={language}
            />
            <Hero
                id={quoteId}
                title={title}
                subtitle={subtitle}
                language={language}
            />
            {children}
            <Section>
                <Heading level={2}>{contactsHeading}</Heading>
                <Contacts contacts={contacts} language={language} />
            </Section>
            <Footer />
        </main>
    );
}