import { useRef, useState } from 'react';

export default function TiltCard({ children, className = '', maxTilt = 6 }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
    glowX: '50%',
    glowY: '50%',
    hovered: false,
  });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`,
      glowX: `${((x / rect.width) * 100).toFixed(1)}%`,
      glowY: `${((y / rect.height) * 100).toFixed(1)}%`,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setStyle((prev) => ({
      ...prev,
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      hovered: false,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: style.transform,
        transition: style.hovered
          ? 'transform 0.12s ease-out'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Mouse-following electric blue specular glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: style.hovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${style.glowX} ${style.glowY}, rgba(15, 133, 217, 0.12), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
