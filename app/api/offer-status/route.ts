import { NextRequest, NextResponse } from "next/server";

interface Status {
    status: {
        status: string;
    }
}

export async function POST(req: NextRequest) {
    const clickUpApiKey: string = process.env.CLICKUP_API_KEY as string;

    if (req.method === "POST") {
        try {
            const { id }: { id: string } = await req.json();

            const response = await fetch(`https://api.clickup.com/api/v2/task/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": clickUpApiKey
                }
            });

            if (!response.ok) {
                throw new Error("Došlo k chybě při zpracování požadavku.");
            }

            const data = (await response.json()) as Status;
            const status: string = data.status.status;

            return NextResponse.json(
                { offerStatus: status },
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
        )
    }
}