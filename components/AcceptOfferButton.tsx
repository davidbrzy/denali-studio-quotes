"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faCircleCheck, faXmarkCircle } from "@fortawesome/pro-regular-svg-icons";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

interface AcceptOfferButtonProps {
    id: string;
    requiredEmail: string;
    language: string;
}

function RequiredAsterisk() {
    return <span className="text-red-500">*</span>;
}

export default function AcceptOfferButton({ id, requiredEmail, language }: AcceptOfferButtonProps) {
    const [offerStatus, setOfferStatus] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isChecking, setIsChecking] = useState(true);
    const [showConfirm, setShowConfirm] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [formError, setFormError] = useState("");

     // Access search params to check for auto-open parameter
     const searchParams = useSearchParams();

    const checkStatus = useCallback(async () => {
        try {
            const response = await fetch("/api/offer-status", {
                "method": "POST",
                "headers": { "Content-Type": "application/json" },
                "body": JSON.stringify({ id })
            });

            if (!response.ok) {
                throw new Error("Došlo k chybě při zpracování požadavku.");
            }

            const data = await response.json();

            setOfferStatus(data.offerStatus);
        } catch (error) {
            console.error(error);
        } finally {
            setIsChecking(false);
        }
    }, [id]);

    async function handleAccept() {
        if (!name || !email || !isAuthorized) {
            switch (language) {
                case "cs":
                    setFormError("Vyplňte prosím všechna pole.");
                    return;
                case "en":
                    setFormError("Please fill in all fields.");
                    return;
            }
        }

        if (email !== requiredEmail) {
            switch (language) {
                case "cs":
                    setFormError("Zadaná e-mailová adresa neodpovídá e-mailové adrese, na kterou byla nabídka poslána.");
                    return;
                case "en":
                    setFormError("The entered email address does not match the email address to which the offer was sent.");
                    return;
            }
        }

        try {
            setIsLoading(true);

            const response = await fetch("/api/accept-offer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: id,
                    name: name,
                    email: email
                })
            });

            if (!response.ok) throw new Error("Došlo k chybě při zpracování požadavku.");

            setShowConfirm(false);

            await new Promise(resolve => setTimeout(resolve, 300));

            setOfferStatus("accepted");
            setShowSuccess(true);
        } catch (error) {
            console.error(error);
            alert("Došlo k chybě při zpracování požadavku.");
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        checkStatus();
        
        // Check if we should auto-open the dialog
        const shouldAccept = searchParams.get("accept");
        if (shouldAccept === "true" && offerStatus !== "accepted" && offerStatus !== "rejected") {
            setShowConfirm(true);
        }
    }, [checkStatus, searchParams, offerStatus]);

    if (isChecking) return null;

    if (offerStatus === "rejected") {
        return (
            <button className="flex items-center gap-x-2.5 px-3.5 py-2.5 rounded-lg bg-red-700 border-red-700 !cursor-default">
                <FontAwesomeIcon
                    icon={faXmarkCircle as IconProp}
                    className="fa-fw text-white"
                />
                <span className="font-sans font-semibold text-white">
                    {language === "cs" && <>Nabídka odmítnuta</>}
                    {language === "en" && <>Quote rejected</>}
                </span>
            </button>
        );
    }

    if (offerStatus === "accepted") {
        return (
            <>
                <button className="flex items-center gap-x-2.5 px-3.5 py-2.5 rounded-lg bg-green-700 border-green-700 !cursor-default">
                    <FontAwesomeIcon
                        icon={faCircleCheck as IconProp}
                        className="fa-fw text-white"
                    />
                    <span className="font-sans font-semibold text-white">
                        {language === "cs" && <>Nabídka přijata</>}
                        {language === "en" && <>Quote accepted</>}
                    </span>
                </button>
                <Dialog
                    open={showSuccess}
                    onOpenChange={setShowSuccess}
                >
                    <DialogContent>
                        <DialogHeader>
                            {language === "cs" && (
                                <>
                                    <DialogTitle>Nabídka byla přijata</DialogTitle>
                                    <DialogDescription>Nabídka byla úspěšně přijata. Brzy se Vám ozveme s dalšími informacemi.</DialogDescription>
                                    <DialogDescription>Děkujeme Vám za důvěru. Těšíme se na spolupráci!</DialogDescription>
                                </>
                            )}
                            {language === "en" && (
                                <>
                                    <DialogTitle>The Quote has been Accepted</DialogTitle>
                                    <DialogDescription>The quote has been successfully accepted. We will contact you soon with further information.</DialogDescription>
                                    <DialogDescription>Thank you for your trust. We look forward to working with you!</DialogDescription>
                                </>
                            )}
                        </DialogHeader>
                        <DialogFooter>
                            <Button
                                variant="default"
                                onClick={() => setShowSuccess(false)}
                                className="bg-blue hover:bg-blueHover"
                            >
                                OK
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </>
        );
    }

    return (
        <>
            {!isLoading && (
                <button
                    onClick={() => setShowConfirm(true)}
                    disabled={isLoading}
                    className="h-[2.875rem] flex items-center gap-x-2.5 px-3.5 rounded-lg bg-blue border-blue transition-colors hover:bg-blueHover hover:border-blueHover disabled:opacity-50"
                >
                    <FontAwesomeIcon
                        icon={faCircleCheck as IconProp}
                        className="fa-fw text-white"
                    />
                    <span className="font-sans font-semibold text-white">
                        {language === "cs" && <>Přijmout nabídku</>}
                        {language === "en" && <>Accept the Quote</>}
                    </span>
                </button>
            )}

            <Dialog
                open={showConfirm}
                onOpenChange={setShowConfirm}
            >
                <DialogContent>
                    <DialogHeader>
                        {language === "cs" && (
                            <>
                                <DialogTitle>Přijetí cenové nabídky</DialogTitle>
                                <DialogDescription>Pro přijetí nabídky prosím vyplňte následující údaje.</DialogDescription>
                            </>
                        )}
                        {language === "en" && (
                            <>
                                <DialogTitle>Acceptance of the quote</DialogTitle>
                                <DialogDescription>To accept the offer, please fill in the following details.</DialogDescription>
                            </>
                        )}
                    </DialogHeader>
                    <div className="space-y-4">
                        <Label
                            htmlFor="name"
                            className="cursor-pointer"
                        >
                            {language === "cs" && <>Jméno a příjmení oprávněné osoby <RequiredAsterisk /></>}
                            {language === "en" && <>Full name of the authorized person <RequiredAsterisk /></>}
                        </Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1"
                        />
                        <Label
                            htmlFor="email"
                            className="cursor-pointer"
                        >
                            {language === "cs" && <>E-mailová adresa, na kterou byla nabídka poslána <RequiredAsterisk /></>}
                            {language === "en" && <>Email address to which the quote was sent <RequiredAsterisk /></>}
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1"
                        />
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="authorized_person"
                                checked={isAuthorized}
                                onCheckedChange={(checked: boolean) => setIsAuthorized(checked as boolean)}
                                className="cursor-pointer"
                            />
                            <Label
                                htmlFor="authorized_person"
                                className="text-sm text-black cursor-pointer"
                            >
                                {language === "cs" && <>Potvrzuji, že jsem osoba oprávněná k přijetí této nabídky. <RequiredAsterisk /></>}
                                {language === "en" && <>I confirm that I am the person authorized to accept this quote. <RequiredAsterisk /></>}
                            </Label>
                        </div>
                        {formError && <p className="text-sm text-red-500">{formError}</p>}
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setShowConfirm(false)}
                        >
                            {language === "cs" && <>Zrušit</>}
                            {language === "en" && <>Cancel</>}
                        </Button>
                        <Button
                            variant="default"
                            onClick={handleAccept}
                            className="bg-blue border-blue transition-colors hover:bg-blueHover hover:border-blueHover"
                        >
                            {language === "cs" && <>Přijmout</>}
                            {language === "en" && <>Accept</>}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}