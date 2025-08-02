import { NextRequest, NextResponse } from "next/server";

interface BodyProps {
    id: string;
    name: string;
    email: string;
}

export async function POST(req: NextRequest) {
    const clickUpApiKey = process.env.CLICKUP_API_KEY as string;

    if (req.method === "POST") {
        try {
            const { id, name, email }: BodyProps = await req.json();

            if (!id || !name || !email) {
                return NextResponse.json(
                    { message: "Prosím vyplňte všechna pole." },
                    { status: 400 }
                );
            }

            const statusUpdate = await fetch(`https://api.clickup.com/api/v2/task/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": clickUpApiKey
                },
                body: JSON.stringify({ "status": "accepted" })
            });

            if (!statusUpdate.ok) throw new Error("Došlo k chybě při zpracování požadavku.");

            const comment = await fetch(`https://api.clickup.com/api/v2/task/${id}/comment`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": clickUpApiKey
                },
                body: JSON.stringify({
                    "comment_text": "Nabídku přijal/a " + name + " (" + email + ").",
                    "notify_all": true
                })
            });

            if (!comment.ok) {
                throw new Error("Došlo k chybě při zpracování požadavku.");
            }

            return NextResponse.json(
                { message: "Nabídka byla úspěšně přijata." },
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