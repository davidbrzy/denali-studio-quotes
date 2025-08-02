"use client";

import { useState, useEffect } from "react";
import printJS from "print-js";
import Button from "./Button";
import IconButton from "./IconButton";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

interface HeaderButtonsProps {
    id: string;
    language: "cs" | "en";
}

export default function HeaderButtons({ id, language }: HeaderButtonsProps) {
    const [pdfExists, setPdfExists] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [showCopiedDialog, setShowCopiedDialog] = useState<boolean>(false);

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

    // Handle copy link functionality
    function handleCopyLink() {
        // Create shareable link URL
        const shareableUrl = `${window.location.origin}/${id}`;

        // Copy to clipboard
        navigator.clipboard.writeText(shareableUrl)
            .then(() => {
                setShowCopiedDialog(true);
            })
            .catch(err => {
                console.error('Failed to copy: ', err);
            });
    };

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
            <IconButton
                hierarchy="secondary"
                icon="link"
                onClick={handleCopyLink}
            />
            <div className="hidden sm:flex sm:gap-x-4">
                <IconButton
                    hierarchy="secondary"
                    icon="download"
                    href={`/api/download-pdf?id=${id}`}
                    targetblank={true}
                />
                <IconButton
                    hierarchy="secondary"
                    icon="print"
                    onClick={handlePrint}
                />
            </div>

            {/* Copied Link Dialog */}
            <Dialog open={showCopiedDialog} onOpenChange={setShowCopiedDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {language === "cs" ? "Odkaz byl zkopírován" : "The link has been copied"}
                        </DialogTitle>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            hierarchy="primary"
                            text="OK"
                            onClick={() => setShowCopiedDialog(false)}
                        />
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}