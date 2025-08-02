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
            console.error("Unexpected response structure:", JSON.stringify(data));
            throw new Error("Attachments not found in response");
        }

        // Find the PDF attachment
        const pdfAttachment = data.attachments.find(attachment => attachment.title.startsWith("nabidka_") && attachment.title.endsWith(".pdf"));

        if (!pdfAttachment) {
            throw new Error("PDF attachment not found.");
        }

        const pdfTitle = pdfAttachment.title;

        // Fetch the PDF content instead of redirecting
        const pdfResponse = await fetch(pdfAttachment.url);

        if (!pdfResponse.ok) {
            throw new Error("Failed to fetch PDF.");
        }

        const pdfBuffer = await pdfResponse.arrayBuffer();

        // Return the PDF as a download
        return new NextResponse(pdfBuffer, {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": `attachment; filename="${pdfTitle}"`
            }
        });
    } catch (error) {
        return NextResponse.json({ error: error }, { status: 500 });
    }
}