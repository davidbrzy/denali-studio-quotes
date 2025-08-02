import { NextRequest, NextResponse } from "next/server";

interface Attachments {
    attachments: Array<{
        title: string;
        url: string;
    }>
}

export async function GET(req: NextRequest) {
    const clickUpApiKey = process.env.CLICKUP_API_KEY as string;

    // Extract ID from query string instead of path parameter
    const taskId = req.nextUrl.searchParams.get("id");

    if (!taskId) {
        return NextResponse.json({ error: "Missing task ID" }, { status: 400 });
    }

    try {
        const response = await fetch(`https://api.clickup.com/api/v2/task/${taskId}/`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": clickUpApiKey
            }
        });

        if (!response.ok) {
            throw new Error("Failed to find the task.");
        }

        const data = await response.json() as Attachments;

        if (!data.attachments || !Array.isArray(data.attachments)) {
            return NextResponse.json({ exists: false }, { status: 200 });
        }

        // Check if the PDF attachment exists
        const pdfAttachment = data.attachments.find(attachment =>
            attachment.title.startsWith("nabidka_") && attachment.title.endsWith(".pdf")
        );

        // Simply return whether the PDF was found
        return NextResponse.json({ exists: !!pdfAttachment }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: error }, { status: 500 });
    }
}