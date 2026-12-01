import React, { useEffect, useRef } from 'react';

interface PixelTrailProps {
  pixelSize?: number;
  color?: string; 
  fadeSpeed?: number;
}

export const PixelTrail: React.FC<PixelTrailProps> = ({
  pixelSize = 18,
  color = '#FF5A47',
  fadeSpeed = 0.025, 
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;


    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const pixels = new Map<string, { x: number; y: number; alpha: number }>();

    const handleMouseMove = (e: MouseEvent) => {
      const gridX = Math.floor(e.clientX / pixelSize) * pixelSize;
      const gridY = Math.floor(e.clientY / pixelSize) * pixelSize;
      const key = `${gridX},${gridY}`;

      pixels.set(key, { x: gridX, y: gridY, alpha: 1.0 });
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      pixels.forEach((pixel, key) => {
        ctx.fillStyle = color;
        ctx.globalAlpha = pixel.alpha;
        ctx.fillRect(pixel.x, pixel.y, pixelSize, pixelSize);

        pixel.alpha -= fadeSpeed;

        if (pixel.alpha <= 0) {
          pixels.delete(key);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [pixelSize, color, fadeSpeed]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
    />
  );
};

export default PixelTrail;