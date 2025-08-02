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
    const listId: string = process.env.CLICKUP_ICONS_LIST_ID as string;
    const iconSrcId: string = process.env.CLICKUP_ICON_SRC_CUSTOM_FIELD_ID as string;
    const iconAltId: string = process.env.CLICKUP_ICON_ALT_CUSTOM_FIELD_ID as string;

    if (req.method === "POST") {
        try {
            const { name }: { name: string } = await req.json();

            if (!name) {
                return NextResponse.json(
                    { message: "Missing icon name." },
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
            let icon: TaskProps | undefined;

            tasks.forEach((task: TaskProps) => {
                if (task.name === name) {
                    icon = task;
                }
            });

            if (!icon) {
                return NextResponse.json(
                    { message: "Icon not found." },
                    { status: 404 }
                );
            }

            const iconSrcField: CustomField | undefined = icon.custom_fields.find((field: CustomField) => field.id === iconSrcId);
            const iconAltField: CustomField | undefined = icon.custom_fields.find((field: CustomField) => field.id === iconAltId);

            let iconSrc: string = "", iconAlt: string = "";

            if (iconSrcField && Array.isArray(iconSrcField.value)) {
                iconSrc = iconSrcField.value[0].url;
            }

            if (iconAltField && typeof iconAltField.value === "string") {
                iconAlt = iconAltField.value;
            }

            if (!iconSrc || !iconAlt) {
                return NextResponse.json(
                    { message: "Icon data not found." },
                    { status: 404 }
                );
            }

            return NextResponse.json(
                {
                    src: iconSrc as string,
                    alt: iconAlt as string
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