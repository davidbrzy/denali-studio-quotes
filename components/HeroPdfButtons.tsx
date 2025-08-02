"use client";

import { useState, useEffect } from "react";
import printJS from "print-js";
import Button from "./Button";

interface HeroPdfButtonsProps {
    id: string;
    language: "cs" | "en";
}

export default function HeroPdfButtons({ id, language }: HeroPdfButtonsProps) {
    const [pdfExists, setPdfExists] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        async function checkPdf() {
            try {
                // Use absolute URL with origin for API routes
                const pdfResponse = await fetch(`/api/check-pdf?id=${id}`, {
                    method: "GET",
                });

                if (pdfResponse.ok) {
                    const data = await pdfResponse.json();
                    setPdfExists(data.exists);
                }
            } catch (error) {
                console.error("Error checking PDF:", error);
            } finally {
                setIsLoading(false);
            }
        }

        checkPdf();
    }, [id]);

    // Proper onClick handler function
    function handlePrint() {
        printJS({
            printable: `/api/print-pdf?id=${id}`,
            type: "pdf"
        });
    };

    if (isLoading) return null;
    if (!pdfExists) return null;

    return (
        <>
            <Button
                hierarchy="secondary"
                isIcon={true}
                icon="download"
                text={language === "cs" ? "Stáhnout PDF" : "Download PDF"}
                href={`/api/download-pdf?id=${id}`}
                targetblank={true}
            />
            <Button
                hierarchy="secondary"
                isIcon={true}
                icon="print"
                text={language === "cs" ? "Vytisknout" : "Print"}
                onClick={handlePrint}
            />
        </>
    );
}