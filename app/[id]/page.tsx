import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

// Import your MDX components
import Quote from "@/components/Quote";
import { Intro, IntroProfiles, IntroText } from "@/components/Intro";
import Section from "@/components/Section";
import { Heading } from "@/components/Headings";
import Hover from "@/components/Hover";
import Pic from "@/components/Pic";
import Card from "@/components/Card";
import Cards from "@/components/Cards";
import ItemCards from "@/components/ItemCards";
import ItemCard from "@/components/ItemCard";
import { PriceSection, PriceBox, PriceContent } from "@/components/Price";
import ReferencesAndOurApproach from "@/components/ReferencesAndOurApproach";
import ButtonGroup from "@/components/ButtonGroup";
import Container from "@/components/Container";
import { AccordionSection, AccordionItem } from "@/components/Accordion";
import AccordionList from "@/components/AccordionList";

interface Assignee {
    initials: string;
}

interface CustomField {
    id: string;
    value: string | Array<{
        id: string;
        name: string;
    }>;
}

interface Attachment {
    extension: string;
    url: string;
}

interface ClickUpTaskProps {
    id: string;
    name: string;
    status: string;
    assignees: Assignee[];
    custom_fields: CustomField[];
    attachments: Attachment[];
}

// Mapping for MDX to use your custom components in MDX files
const mdxComponents = {
    Quote,
    Intro,
    IntroProfiles,
    IntroText,
    Section,
    Heading,
    Hover,
    Pic,
    Card,
    Cards,
    ItemCards,
    ItemCard,
    PriceSection,
    PriceBox,
    PriceContent,
    ReferencesAndOurApproach,
    ButtonGroup,
    Container,
    AccordionSection,
    AccordionItem,
    AccordionList
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const id = (await params).id;
    const clickUpApiKey: string = process.env.CLICKUP_API_KEY as string;
    if (!clickUpApiKey) {
        return {
            title: "Not Found",
        };
    }

    // Fetch the task data from ClickUp using the dynamic id
    const taskResponse = await fetch(
        `https://api.clickup.com/api/v2/task/${id}`,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: clickUpApiKey,
            },
            cache: "no-store",
        }
    );

    if (!taskResponse.ok) {
        return {
            title: "Not Found",
        };
    }

    const taskData = (await taskResponse.json()) as { name: string };
    return {
        title: `${taskData.name} - Denali studio`,
    };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const id: string = (await params).id;

    const clickUpApiKey: string = process.env.CLICKUP_API_KEY as string;
    const languageCustomFieldId: string = process.env.CLICKUP_LANGUAGE_CUSTOM_FIELD_ID as string;
    const requiredEmailCustomFieldId: string = process.env.CLICKUP_REQUIRED_EMAIL_CUSTOM_FIELD_ID as string;
    const subtitleCustomFieldId: string = process.env.CLICKUP_SUBTITLE_CUSTOM_FIELD_ID as string;
    const companiesCustomFieldId: string = process.env.CLICKUP_COMPANIES_CUSTOM_FIELD_ID as string;
    const companyLegalNameCustomFieldId: string = process.env.CLICKUP_COMPANY_LEGAL_NAME_CUSTOM_FIELD_ID as string;

    if (!clickUpApiKey) {
        console.error("ClickUp API token is missing");
        return notFound();
    }

    // Fetch the task data from ClickUp using the dynamic id
    const taskResponse = await fetch(`https://api.clickup.com/api/v2/task/${id}`, {
        headers: {
            "Content-Type": "application/json",
            Authorization: clickUpApiKey,
        },
        cache: "no-store",
    });

    if (!taskResponse.ok) {
        console.error("Failed to fetch ClickUp task with id:", id);
        return notFound();
    }

    const taskData = (await taskResponse.json()) as ClickUpTaskProps;
    const title: string = taskData.name;
    const assignees = taskData.assignees;
    const attachments = taskData.attachments;

    let language: "cs" | "en" = "cs";
    let requiredEmail: string = "";
    let subtitle: string = "";
    const contacts: string[] = [];

    // Process assignees
    assignees.forEach(assignee => {
        const initials = assignee.initials.toLowerCase();
        contacts.push(initials);
    });

    const languageField: CustomField | undefined = taskData.custom_fields.find((field: CustomField) => field.id === languageCustomFieldId);
    const subtitleField: CustomField | undefined = taskData.custom_fields.find((field: CustomField) => field.id === subtitleCustomFieldId);
    const companiesField: CustomField | undefined = taskData.custom_fields.find((field: CustomField) => field.id === companiesCustomFieldId);

    if (languageField && typeof languageField.value === "number") {
        switch (languageField.value) {
            case 0:
                language = "cs";
                break;
            case 1:
                language = "en";
                break;
        }
    }

    if (subtitleField && typeof subtitleField.value === "string") {
        subtitle = subtitleField.value;
    } else if (companiesField && Array.isArray(companiesField.value)) {
        const companyId: string = companiesField.value[0]?.id;
        if (companyId) {
            const companyResponse = await fetch(`https://api.clickup.com/api/v2/task/${companyId}`, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: clickUpApiKey,
                },
                cache: "no-store",
            });
            if (companyResponse.ok) {
                const companyData = (await companyResponse.json()) as ClickUpTaskProps;
                const companyLegalNameField: CustomField | undefined = companyData.custom_fields.find((field: CustomField) => field.id === companyLegalNameCustomFieldId);
                if (companyLegalNameField && typeof companyLegalNameField.value === "string") {
                    subtitle = "Nabídka pro " + companyLegalNameField.value;
                }
            }
        }
    }

    // Extract required email from custom fields
    const requiredEmailField: CustomField | undefined = taskData.custom_fields.find((field: CustomField) => field.id === requiredEmailCustomFieldId);
    if (requiredEmailField && typeof requiredEmailField.value === "string") {
        requiredEmail = requiredEmailField.value;
    }

    // Find the first MDX attachment
    const mdxAttachment: Attachment | undefined = attachments.find((attachment: Attachment) => attachment.extension === "mdx");
    if (!mdxAttachment) {
        console.error("No MDX attachment found for task", id);
        return notFound();
    }

    // Fetch the MDX content from the file attachment
    const mdxResponse = await fetch(mdxAttachment.url);
    if (!mdxResponse.ok) {
        console.error("Failed to fetch MDX content from:", mdxAttachment.url);
        return notFound();
    }

    // Convert the binary file to text
    const buffer = await mdxResponse.arrayBuffer();
    const mdxContent = new TextDecoder("utf-8").decode(buffer);

    // Render the page wrapped in your Quote component, injecting MDX rendered content.
    return (
        <Quote
            quoteId={id}
            language={language}
            requiredEmail={requiredEmail}
            title={title}
            subtitle={subtitle}
            contacts={contacts}
        >
            <div id="content">
                <MDXRemote
                    source={mdxContent}
                    components={mdxComponents}
                    options={{
                        mdxOptions: {
                            remarkPlugins: [remarkGfm]
                        }
                    }}
                />
            </div>
        </Quote>
    );
}