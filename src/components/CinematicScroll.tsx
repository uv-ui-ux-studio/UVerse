import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

const TOTAL_FRAMES = 256;
const ZOOM_FACTOR = 1.0;

export function CinematicScroll({ scrollContainerRef }: { scrollContainerRef?: React.RefObject<HTMLElement> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loadedProgress, setLoadedProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameIndex = useRef(0);
  const requestRef = useRef<number>(null);

  // 1. Preload frames
  useEffect(() => {
    let loadedCount = 0;
    const frames: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
      img.onload = () => {
        loadedCount++;
        setLoadedProgress(Math.floor((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) {
          setIsLoaded(true);
        }
      };
      // Important to push to array so they are ordered by index
      frames[i - 1] = img;
    }
    framesRef.current = frames;
  }, []);

  // 2. Draw Frame to Canvas with Object-Fit Cover + Zoom
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = framesRef.current[index];
    if (!img || !img.complete) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width;
    const ih = img.height;

    // Calculate aspect ratios
    const canvasRatio = cw / ch;
    const imgRatio = iw / ih;

    let drawWidth, drawHeight, offsetX, offsetY;

    // Simulate object-fit: cover
    if (canvasRatio > imgRatio) {
      drawWidth = cw;
      drawHeight = cw / imgRatio;
      offsetX = 0;
      offsetY = (ch - drawHeight) / 2;
    } else {
      drawWidth = ch * imgRatio;
      drawHeight = ch;
      offsetX = (cw - drawWidth) / 2;
      offsetY = 0;
    }

    // Apply Zoom factor
    const zoomedWidth = drawWidth * ZOOM_FACTOR;
    const zoomedHeight = drawHeight * ZOOM_FACTOR;
    
    // Recenter
    const zoomOffsetX = offsetX - (zoomedWidth - drawWidth) / 2;
    const zoomOffsetY = offsetY - (zoomedHeight - drawHeight) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, zoomOffsetX, zoomOffsetY, zoomedWidth, zoomedHeight);
  }, []);

  // Ensure canvas matches screen and redraw on resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        drawFrame(currentFrameIndex.current);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Init setup
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame, isLoaded]);

  // 3. Scroll to Frame Mapping
  useEffect(() => {
    const handleScroll = () => {
      // Calculate fraction
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = window.scrollY / maxScroll;
      
      // Map to frame index (0 to 255)
      let rawIndex = Math.floor(scrollFraction * TOTAL_FRAMES);
      // Clamp index explicitly
      let index = Math.max(0, Math.min(TOTAL_FRAMES - 1, rawIndex));

      // Only draw if index changed
      if (index !== currentFrameIndex.current) {
        currentFrameIndex.current = index;
        if (requestRef.current !== null) {
          cancelAnimationFrame(requestRef.current);
        }
        requestRef.current = requestAnimationFrame(() => drawFrame(index));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial draw once loaded
    if (isLoaded) {
      handleScroll();
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoaded, drawFrame]);

  // 4. Interactive Mouse Parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasRef.current) return;
      
      // Calculate mouse offset from center [-1 to 1]
      const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      const mouseY = (e.clientY / window.innerHeight) * 2 - 1;

      // Reverse direction to simulate depth
      // Modest shift values so borders don't show behind scale
      const shiftX = mouseX * -20; 
      const shiftY = mouseY * -20;

      gsap.to(canvasRef.current, {
        x: shiftX,
        y: shiftY,
        duration: 0.8,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-black pointer-events-none overflow-hidden">
      {/* Loading Overlay */}
      <div 
        className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-1000 ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <div className="text-white text-3xl font-light tracking-widest mb-4">
          LOADING SYSTEM
        </div>
        <div className="text-gray-400 font-mono text-xl">
          {loadedProgress}%
        </div>
        {/* Simple Progress bar */}
        <div className="w-64 h-1 bg-gray-800 mt-6 rounded-full overflow-hidden">
           <div 
             className="h-full bg-white transition-all duration-300 rounded-full" 
             style={{ width: `${loadedProgress}%` }} 
           />
        </div>
      </div>

      <canvas 
        ref={canvasRef}
        className="w-full h-full block"
        style={{ transform: 'scale(1.05)' }} // Hide edges during parallax
      />
    </div>
  );
}
