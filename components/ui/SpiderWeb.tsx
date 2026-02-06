"use client";

import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";

// === 核心配置 ===
const THEME_RGB = "225, 29, 72"; // 你的品牌红

// 伪噪点函数
const noise = (x: number, y: number) => {
  return (
    Math.sin(x * 0.01 + y * 0.01) +
    Math.sin(x * 0.033 + y * 0.033) * 0.5 +
    Math.sin(x * 0.059 + y * 0.059) * 0.25
  ) / 1.75;
};

interface Point {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
}

export interface SpiderWebRef {
  triggerCapture: () => void;
}

interface SpiderWebProps {
  theme?: 'dark' | 'light';
}

const SpiderWeb = forwardRef<SpiderWebRef, SpiderWebProps>(({ theme = 'light' }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captureRef = useRef(false);

  useImperativeHandle(ref, () => ({
    triggerCapture: () => {
      captureRef.current = true;
      setTimeout(() => {
        captureRef.current = false;
      }, 500);
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const mouse = { x: -1000, y: -1000 };
    let time = 0;

    const points: Point[][] = [];
    
    // 物理参数配置
    const config = {
      lineGap: 36,         // 线条横向间距
      segmentSize: 18,     // 线条纵向精度
      stiffness: 0.12,     // 回弹拉力 (稍大一点，让吸附感更紧致)
      damping: 0.9,        // 阻尼 (0.9 比较平衡，不会晃太久)
      interactionRadius: 250, // 增大交互范围，让吸附效果更明显
      noiseSpeed: 0.002,   
      noiseAmplitude: 12,  
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.scale(dpr, dpr);

      initPoints();
    };

    const initPoints = () => {
      points.length = 0;
      const numLines = Math.ceil(width / config.lineGap) + 4;
      const numSegments = Math.ceil(height / config.segmentSize) + 4;
      const xOffset = (width - (numLines * config.lineGap)) / 2;

      for (let i = 0; i < numLines; i++) {
        const linePoints: Point[] = [];
        const baseX = xOffset + i * config.lineGap;

        for (let j = 0; j < numSegments; j++) {
          const baseY = (j - 2) * config.segmentSize;
          linePoints.push({
            x: baseX,
            y: baseY,
            baseX: baseX,
            baseY: baseY,
            vx: 0,
            vy: 0
          });
        }
        points.push(linePoints);
      }
    };

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // 线条颜色：浅色模式下也是用极淡的红色，呼应主题
      const lineAlpha = theme === 'dark' ? 0.15 : 0.25;
      const lineColor = theme === 'dark' 
          ? `rgba(255, 255, 255, ${lineAlpha})`
          : `rgba(${THEME_RGB}, ${lineAlpha})`;

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;

      time += config.noiseSpeed;

      points.forEach((line) => {
        if (line.length > 0) {
            ctx.beginPath();
            ctx.moveTo(line[0].x, line[0].y);
            
            for (let i = 0; i < line.length - 1; i++) {
                const p0 = line[i];
                const p1 = line[i + 1];
                
                const midX = (p0.x + p1.x) / 2;
                const midY = (p0.y + p1.y) / 2;
                ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);

                // --- 物理计算 ---
                
                // 1. 基础飘动
                const noiseVal = noise(p0.baseX + time * 20, p0.baseY * 0.05 - time * 60);
                const targetX = p0.baseX + noiseVal * config.noiseAmplitude;

                // 2. 鼠标吸附力 (Attraction)
                const dx = mouse.x - p0.x;
                const dy = mouse.y - p0.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < config.interactionRadius) {
                    // 力度计算：距离越近吸力越强，但不要强到崩坏
                    const force = (1 - dist / config.interactionRadius);
                    const power = force * force; // 指数级增强，中心吸力强
                    
                    // 【核心修改】：这里使用 += (加号)，表示将点拉向鼠标
                    // 乘以一个系数，调整吸附的手感。
                    p0.vx += (dx * power * 0.08); 
                    p0.vy += (dy * power * 0.08); 
                }

                // 3. 点击/捕获时的特殊震动
                if (captureRef.current) {
                    const cx = width / 2;
                    const cy = height / 2;
                    const angle = Math.atan2(cy - p0.y, cx - p0.x);
                    // 瞬间产生一个强力吸附
                    p0.vx += Math.cos(angle) * 4;
                    p0.vy += Math.sin(angle) * 4;
                }

                // 4. 弹簧回归
                const baseDx = targetX - p0.x;
                const baseDy = p0.baseY - p0.y;
                
                p0.vx += baseDx * config.stiffness;
                p0.vy += baseDy * config.stiffness;
                p0.vx *= config.damping;
                p0.vy *= config.damping;

                p0.x += p0.vx;
                p0.y += p0.vy;
            }
            
            const lastP = line[line.length - 1];
            ctx.lineTo(lastP.x, lastP.y);
            ctx.stroke();
        }
      });

      // === 绘制优化后的光晕红点 ===
      if (mouse.x > -100 && mouse.x < width + 100) {
        
        // 1. 宽范围的柔光层 (Atmosphere)
        // 关键：从低透明度红色 -> 零透明度红色 (而不是黑色)
        const glowRadius = 30; // 光晕半径
        const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 8, mouse.x, mouse.y, glowRadius);
        gradient.addColorStop(0, `rgba(${THEME_RGB}, 0.3)`); // 核心处30%透明度
        gradient.addColorStop(1, `rgba(${THEME_RGB}, 0)`);   // 边缘处0%透明度
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // 2. 核心实心点
        ctx.fillStyle = `rgb(${THEME_RGB})`; 
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2); 
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };

    const handleMouseLeave = () => {
        mouse.x = -1000;
        mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10"
      style={{ touchAction: 'none' }} 
    />
  );
});

SpiderWeb.displayName = "SpiderWeb";
export default SpiderWeb;
