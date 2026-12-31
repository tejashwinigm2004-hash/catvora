import { useRef } from 'react';

const NS = 'http://www.w3.org/2000/svg';
const rand = (min, max) => min + Math.random() * (max - min);

// Splits a w×h pane into jagged pieces radiating from the impact point (x, y)
function makeShards(w, h, x, y) {
  const border = [];
  const corners = [[0, 0], [w, 0], [w, h], [0, h]];
  corners.forEach(([ax, ay], i) => {
    const [bx, by] = corners[(i + 1) % 4];
    [0, rand(0.25, 0.45), rand(0.6, 0.8)].forEach((t) =>
      border.push([ax + (bx - ax) * t, ay + (by - ay) * t]));
  });

  const mids = border.map(([px, py]) => {
    const t = rand(0.3, 0.55);
    return [x + (px - x) * t, y + (py - y) * t];
  });

  return border.flatMap((a, i) => {
    const j = (i + 1) % border.length;
    return [
      [[x, y], mids[i], mids[j]],
      [mids[i], a, border[j], mids[j]],
    ];
  });
}

export default function GlassShatter({ children, className = '', style }) {
  const svgRef = useRef(null);
  const busy = useRef(false);

  const shatter = async (e) => {
    if (busy.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    busy.current = true;

    const svg = svgRef.current;
    const box = e.currentTarget.getBoundingClientRect();
    const w = box.width;
    const h = box.height;
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

    const animations = makeShards(w, h, x, y).map((points) => {
      const shard = document.createElementNS(NS, 'polygon');
      shard.setAttribute('points', points.join(' '));
      shard.setAttribute('fill', `rgba(225, 242, 255, ${rand(0.2, 0.55)})`);
      shard.setAttribute('stroke', 'rgba(255, 255, 255, 0.95)');
      shard.setAttribute('stroke-width', '1.2');
      shard.style.transformBox = 'fill-box';
      shard.style.transformOrigin = 'center';
      shard.style.filter = 'drop-shadow(0 2px 3px rgba(40, 60, 100, 0.25))';
      svg.appendChild(shard);

      const cx = points.reduce((s, p) => s + p[0], 0) / points.length;
      const cy = points.reduce((s, p) => s + p[1], 0) / points.length;
      const dx = (cx - x) * rand(0.5, 1.1);
      const dy = (cy - y) * rand(0.5, 1.1) + rand(30, 90); // gravity

      return shard.animate(
        [
          { transform: 'translate(0, 0) rotate(0deg)', opacity: 0 },
          { transform: 'translate(0, 0) rotate(0deg)', opacity: 1, offset: 0.08 },
          // brief hold so the cracks can be seen before it breaks apart
          { transform: 'translate(0, 0) rotate(0deg)', opacity: 1, offset: 0.25 },
          { transform: `translate(${dx}px, ${dy}px) rotate(${rand(-90, 90)}deg)`, opacity: 0 },
        ],
        { duration: 900, easing: 'cubic-bezier(0.3, 0, 0.6, 1)', fill: 'forwards' },
      );
    });

    await Promise.allSettled(animations.map((a) => a.finished));
    svg.replaceChildren();
    busy.current = false;
  };

  return (
    <div className={`relative ${className}`} style={style} onPointerEnter={shatter}>
      {children}
      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
      />
    </div>
  );
}