import { NextRequest, NextResponse } from "next/server";

interface Attachments {
    attachments: Array<{
        title: string;
        url: string;
    }>;
}

export async function GET(req: NextRequest) {
    const clickUpApiKey = process.env.CLICKUP_API_KEY as string;
    const taskId = req.nextUrl.searchParams.get("id");

    if (!taskId) {
        return NextResponse.json({ error: "Missing task ID" }, { status: 400 });
    }

    try {
        // Fetch task to get attachment info
        const taskResponse = await fetch(`https://api.clickup.com/api/v2/task/${taskId}/`, {
            headers: {
                "Content-Type": "application/json",
                Authorization: clickUpApiKey,
            },
        });

        if (!taskResponse.ok) {
            throw new Error("Failed to find task");
        }

        const data = await taskResponse.json() as Attachments;
        const pdfAttachment = data.attachments?.find(
            (a) => a.title.startsWith("nabidka_") && a.title.endsWith(".pdf")
        );

        if (!pdfAttachment) {
            throw new Error("PDF not found");
        }

        // Fetch the PDF from ClickUp
        const pdfResponse = await fetch(pdfAttachment.url);
        const pdfBuffer = await pdfResponse.arrayBuffer();

        // Serve it with headers that allow it to be printed
        return new NextResponse(pdfBuffer, {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": "inline",
                "Access-Control-Allow-Origin": "*"
            },
        });
    } catch (error) {
        return NextResponse.json({ error: error }, { status: 500 });
    }
}