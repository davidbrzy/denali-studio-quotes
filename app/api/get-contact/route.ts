import { NextRequest, NextResponse } from "next/server";

interface CustomField {
    id: string;
    value: string | Array<{
        id: string;
        url: string;
    }>;
}

interface TaskProps {
    name: string;
    custom_fields: CustomField[];
}

interface TasksProps {
    tasks: TaskProps[];
}

export async function POST(req: NextRequest) {
    const clickUpApiKey: string = process.env.CLICKUP_API_KEY as string;
    const listId: string = process.env.CLICKUP_CONTACTS_LIST_ID as string;
    const initialsFieldId: string = process.env.CLICKUP_CONTACTS_INITIALS_CUSTOM_FIELD_ID as string;
    const pictureFieldId: string = process.env.CLICKUP_CONTACTS_PICTURE_CUSTOM_FIELD_ID as string;
    const positionFieldId: string = process.env.CLICKUP_CONTACTS_POSITION_CUSTOM_FIELD_ID as string;
    const emailFieldId: string = process.env.CLICKUP_CONTACTS_EMAIL_CUSTOM_FIELD_ID as string;
    const phoneFieldId: string = process.env.CLICKUP_CONTACTS_PHONE_CUSTOM_FIELD_ID as string;

    if (req.method === "POST") {
        try {
            const { initials }: { initials: string } = await req.json();

            if (!initials) {
                return NextResponse.json(
                    { message: "Missing contact initials." },
                    { status: 400 }
                );
            }

            const list = await fetch(`https://api.clickup.com/api/v2/list/${listId}/task`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": clickUpApiKey
                }
            });

            if (!list.ok) {
                const errorText = await list.text();
                throw new Error(`Failed to fetch tasks. Status: ${list.status}. Response: ${errorText}`);
            }

            const { tasks } = await list.json() as TasksProps;
            let contact: TaskProps | undefined;

            tasks.forEach((task: TaskProps) => {
                const initialsField: CustomField | undefined = task.custom_fields.find((field: CustomField) => field.id === initialsFieldId);
                if (initialsField && typeof initialsField.value === "string" && initialsField.value === initials) {
                    contact = task;
                }
            });

            if (!contact) {
                return NextResponse.json(
                    { message: "Contact not found." },
                    { status: 404 }
                );
            }

            const name: string = contact.name;
            const pictureField: CustomField | undefined = contact.custom_fields.find((field: CustomField) => field.id === pictureFieldId);
            const positionField: CustomField | undefined = contact.custom_fields.find((field: CustomField) => field.id === positionFieldId);
            const emailField: CustomField | undefined = contact.custom_fields.find((field: CustomField) => field.id === emailFieldId);
            const phoneField: CustomField | undefined = contact.custom_fields.find((field: CustomField) => field.id === phoneFieldId);

            let picture: string = "",
                position: string = "",
                email: string = "",
                phone: string = "";

            if (pictureField && Array.isArray(pictureField.value)) {
                picture = pictureField.value[0].url;
            }

            if (positionField && typeof positionField.value === "string") {
                position = positionField.value;
            }

            if (emailField && typeof emailField.value === "string") {
                email = emailField.value;
            }

            if (phoneField && typeof phoneField.value === "string") {
                phone = phoneField.value;
            }

            if (!picture || !phone) {
                return NextResponse.json(
                    { message: "Icon data not found." },
                    { status: 404 }
                );
            }

            return NextResponse.json(
                {
                    picture: picture as string,
                    name: name as string,
                    position: position as string,
                    email: email as string,
                    phone: phone as string
                },
                { status: 200 }
            );
        } catch (error) {
            return NextResponse.json(
                { message: error },
                { status: 500 }
            );
        }
    } else {
        return NextResponse.json(
            { message: "Method Not Allowed" },
            { status: 405 }
        );
    }
}