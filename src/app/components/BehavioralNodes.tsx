import { useEffect, useRef, useState, useCallback } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  label: string;
  quadrant: number;
}

const QUADRANT_COLORS = [
  'rgba(139, 92, 246, 0.8)',   // Control - purple
  'rgba(59, 130, 246, 0.7)',   // Affiliate - blue
  'rgba(16, 185, 129, 0.7)',   // Retreat - emerald
  'rgba(245, 158, 11, 0.7)',   // Awareness - amber
];

const QUADRANT_LABELS = ['Control', 'Affiliate', 'Retreat', 'Awareness'];

const QUADRANT_GLOWS = [
  'rgba(139, 92, 246, 0.3)',
  'rgba(59, 130, 246, 0.25)',
  'rgba(16, 185, 129, 0.25)',
  'rgba(245, 158, 11, 0.25)',
];

export function BehavioralNodes() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const nodesRef = useRef<Node[]>([]);
  const animRef = useRef<number>(0);
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 });

  const initNodes = useCallback((w: number, h: number) => {
    const nodes: Node[] = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const quadrant = i % 4;
      const cx = quadrant < 2 ? w * 0.35 : w * 0.65;
      const cy = quadrant % 2 === 0 ? h * 0.35 : h * 0.65;
      const spread = Math.min(w, h) * 0.28;
      const baseRadius = 3 + Math.random() * 4;
      nodes.push({
        x: cx + (Math.random() - 0.5) * spread,
        y: cy + (Math.random() - 0.5) * spread,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: baseRadius,
        baseRadius,
        color: QUADRANT_COLORS[quadrant],
        label: QUADRANT_LABELS[quadrant],
        quadrant,
      });
    }
    nodesRef.current = nodes;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
      setDimensions({ w: rect.width, h: rect.height });
      if (nodesRef.current.length === 0 || Math.abs(rect.width - dimensions.w) > 50) {
        initNodes(rect.width, rect.height);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [initNodes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.w === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w, h } = dimensions;
    const connectionDist = Math.min(w, h) * 0.22;
    const mouseDist = 120;

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      const nodes = nodesRef.current;
      const mouse = mouseRef.current;

      // Update positions
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce
        if (node.x < 20 || node.x > w - 20) node.vx *= -1;
        if (node.y < 20 || node.y > h - 20) node.vy *= -1;

        // Mouse interaction
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouseDist) {
          const factor = 1 - dist / mouseDist;
          node.radius = node.baseRadius + factor * 6;
        } else {
          node.radius += (node.baseRadius - node.radius) * 0.05;
        }
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.15;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = a.quadrant === b.quadrant
              ? a.color.replace(/[\d.]+\)$/, `${alpha})`)
              : `rgba(255,255,255,${alpha * 0.5})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        // Glow
        if (node.radius > node.baseRadius + 1) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = QUADRANT_GLOWS[node.quadrant];
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();
      }

      // Draw quadrant labels (subtle)
      ctx.textAlign = 'center';
      ctx.font = '11px system-ui, sans-serif';
      const positions = [
        { x: w * 0.25, y: h * 0.18 },
        { x: w * 0.25, y: h * 0.82 },
        { x: w * 0.75, y: h * 0.18 },
        { x: w * 0.75, y: h * 0.82 },
      ];
      QUADRANT_LABELS.forEach((label, i) => {
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.fillText(label, positions[i].x, positions[i].y);
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [dimensions]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -1000, y: -1000 };
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 w-full h-full cursor-crosshair"
    />
  );
}
