"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox, { SlideImage, RenderSlideProps } from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

interface PicProps {
    src: string;
    alt?: string;
    lightbox?: boolean;
    width?: number;
    height?: number;
}

export default function Pic({ src, alt = "", lightbox = false, width = 1920, height = 1080 }: PicProps) {
    const [open, setOpen] = useState(false);
    const slides = [{
        src,
        alt,
        width,
        height,
    }];

    if (lightbox) {
        return (
            <>
                <Image
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    className="w-full h-auto border border-[#F2F4F7] rounded-xl cursor-pointer"
                    onClick={() => setOpen(true)}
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
                    carousel={{ finite: true }}
                />
            </>
        );
    }

    return (
        <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="w-full h-auto border border-[#F2F4F7] rounded-xl"
        />
    );
}