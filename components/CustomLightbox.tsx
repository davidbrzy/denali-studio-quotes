import React, { useState } from "react";
import Lightbox, { SlideImage, RenderSlideProps } from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import Image from "next/image";

interface CustomLightboxProps {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
}

export default function CustomLightbox({ src, alt, width, height, className }: CustomLightboxProps) {
    const [open, setOpen] = useState(false);
    const slides = [
        {
            src,
            alt,
            width,
            height,
        },
    ];

    return (
        <>
            <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                className={className}
                onClick={() => setOpen(true)}
                style={{ cursor: "pointer" }}
            />
            <Lightbox
                open={open}
                close={() => setOpen(false)}
                slides={slides}
                render={{
                    slide: (props: RenderSlideProps<SlideImage>) => (
                        <Image
                            src={props.slide.src || ""}
                            alt={props.slide.alt || ""}
                            width={props.slide.width || 1920}
                            height={props.slide.height || 1080}
                        />
                    ),
                }}
                plugins={[Zoom]}
                zoom={{ maxZoomPixelRatio: 2 }}
                carousel={{ finite: slides.length <= 1 }}
            />
        </>
    );
}