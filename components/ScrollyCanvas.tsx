"use client";
import React, { useEffect, useRef, useState } from "react";
import { useTransform, useMotionValueEvent, MotionValue } from "framer-motion";

const TOTAL_FRAMES = 69;

interface Props {
    scrollYProgress: MotionValue<number>;
}

export default function ScrollyCanvas({ scrollYProgress }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    
    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = `/sequence/frame_${i.toString().padStart(2, '0')}_delay-0.066s.png`;
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    const renderFrame = (index: number) => {
        if (images.length === 0) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;
        
        const img = images[index];
        if (img && img.complete) {
            // Use native image resolution for the buffer
            if (canvas.width !== img.width || canvas.height !== img.height) {
                canvas.width = img.width;
                canvas.height = img.height;
            }
            
            // Draw exactly at native size
            ctx.fillStyle = "#121212";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
        }
    };

    useMotionValueEvent(currentIndex, "change", (latest) => {
        renderFrame(Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(latest))));
    });

    useEffect(() => {
        // Render initially when the first image finishes loading
        if (images[0]) {
            images[0].onload = () => {
                if (currentIndex.get() <= 0) renderFrame(0);
            };
            if (images[0].complete && currentIndex.get() <= 0) {
                renderFrame(0);
            }
        }
    }, [images]);

    return (
        <canvas 
            ref={canvasRef} 
            // object-cover and object-center completely solves scaling, crop, centering, and HiDPI resizing natively!
            className="absolute inset-0 w-full h-full object-cover object-center block"
        />
    );
}
