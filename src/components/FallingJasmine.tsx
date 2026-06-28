import { useEffect, useRef } from 'react';

interface JasmineParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  type: 'flower' | 'petal';
  swayAmount: number;
  swaySpeed: number;
  swayValue: number;
}

export default function FallingJasmine() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: JasmineParticle[] = [];
    const maxParticles = 35; // Keep it light and elegant, not overcrowded

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const createParticle = (isInitial = false): JasmineParticle => {
      const size = Math.random() * 10 + 6; // Elegant size
      return {
        x: Math.random() * canvas.width,
        y: isInitial ? Math.random() * canvas.height : -20,
        size,
        speedY: Math.random() * 0.8 + 0.5, // Slow, romantic drift
        speedX: Math.random() * 0.4 - 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() * 0.02 - 0.01) * 0.5,
        opacity: Math.random() * 0.4 + 0.5, // Subtle and soft translucency
        type: Math.random() > 0.4 ? 'petal' : 'flower',
        swayAmount: Math.random() * 1.5 + 0.5,
        swaySpeed: Math.random() * 0.02 + 0.005,
        swayValue: Math.random() * Math.PI * 2,
      };
    };

    // Initialize initial particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    const drawPetal = (context: CanvasRenderingContext2D, size: number) => {
      context.beginPath();
      // Draw a gentle drop-shaped single jasmine petal
      context.moveTo(0, 0);
      context.quadraticCurveTo(size * 0.4, -size * 0.5, 0, -size);
      context.quadraticCurveTo(-size * 0.4, -size * 0.5, 0, 0);
      context.fillStyle = 'rgba(255, 255, 255, 0.85)';
      context.fill();
      
      // Delicate petal central vein
      context.beginPath();
      context.moveTo(0, 0);
      context.lineTo(0, -size * 0.8);
      context.strokeStyle = 'rgba(220, 215, 205, 0.3)';
      context.lineWidth = 0.5;
      context.stroke();
    };

    const drawFlower = (context: CanvasRenderingContext2D, size: number) => {
      // Jasmine flower has typically 6 to 9 delicate petals
      const petalCount = 6;
      for (let i = 0; i < petalCount; i++) {
        context.save();
        context.rotate((i * Math.PI * 2) / petalCount);
        
        context.beginPath();
        context.moveTo(0, 0);
        context.quadraticCurveTo(size * 0.3, -size * 0.4, 0, -size);
        context.quadraticCurveTo(-size * 0.3, -size * 0.4, 0, 0);
        context.fillStyle = 'rgba(255, 255, 255, 0.9)';
        context.fill();
        
        // Soft shading stroke for luxury feel
        context.strokeStyle = 'rgba(235, 230, 220, 0.3)';
        context.lineWidth = 0.5;
        context.stroke();
        
        context.restore();
      }

      // Elegant golden flower center (pistil/stamen detail)
      context.beginPath();
      context.arc(0, 0, size * 0.18, 0, Math.PI * 2);
      context.fillStyle = 'rgba(212, 163, 49, 0.85)'; // gold-500
      context.fill();

      // Inner soft halo for realism
      context.beginPath();
      context.arc(0, 0, size * 0.08, 0, Math.PI * 2);
      context.fillStyle = 'rgba(251, 245, 223, 0.9)';
      context.fill();
    };

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        // Move particle
        p.y += p.speedY;
        p.swayValue += p.swaySpeed;
        p.x += p.speedX + Math.sin(p.swayValue) * p.swayAmount * 0.2;
        p.rotation += p.rotationSpeed;

        // Reset if out of viewport
        if (p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20) {
          particles[index] = createParticle(false);
          return;
        }

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;

        if (p.type === 'flower') {
          drawFlower(ctx, p.size);
        } else {
          drawPetal(ctx, p.size);
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    updateAndDraw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
      style={{ mixBlendMode: 'normal' }}
    />
  );
}
