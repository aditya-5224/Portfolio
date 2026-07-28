import React, { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, useInView, AnimatePresence } from 'motion/react';
import {
  CalendarRange,
  University,
  Sparkles,
  BookMarked,
} from "lucide-react";

/* ─── tiny helpers ─── */
const RED = '#ff5252';
const LIGHT_RED = 'rgba(255,82,82,0.08)';

/* ─── SVG graduation cap drawn in JSX so the tassel can animate ─── */
function GradCapSVG({ isHovered }) {
  return (
    <svg width="220" height="200" viewBox="0 0 220 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Board top */}
      <motion.polygon
        points="110,30 200,70 110,110 20,70"
        fill="#1a1a2e"
        stroke="#2d2d44"
        strokeWidth="2"
        animate={isHovered ? { y: -6 } : { y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      {/* Board top sheen */}
      <motion.polygon
        points="110,32 196,70 110,107 24,70"
        fill="url(#capGrad)"
        opacity="0.3"
        animate={isHovered ? { y: -6 } : { y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      {/* Left side */}
      <motion.path
        d="M20 70 L20 100 L110 140 L110 110 Z"
        fill="#141428"
        animate={isHovered ? { y: -6 } : { y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      {/* Right side */}
      <motion.path
        d="M200 70 L200 100 L110 140 L110 110 Z"
        fill="#0f0f20"
        animate={isHovered ? { y: -6 } : { y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      {/* Button on top */}
      <motion.circle
        cx="110"
        cy="30"
        r="6"
        fill={RED}
        animate={isHovered ? { y: -6, scale: 1.2 } : { y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      {/* Tassel string */}
      <motion.line
        x1="110"
        y1="30"
        x2="170"
        y2="36"
        stroke={RED}
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={isHovered ? { y: -6 } : { y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      {/* Tassel vertical drop — floats independently on hover */}
      <motion.line
        x1="170"
        y1="36"
        x2="170"
        y2="95"
        stroke={RED}
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={
          isHovered
            ? { y: [0, -18, -10, -20, -12, -16, -8, -14, -6], x: [0, 4, -3, 6, -2, 5, -4, 3, -1] }
            : { y: 0, x: 0 }
        }
        transition={
          isHovered
            ? { duration: 1.8, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }
            : { duration: 0.6, ease: 'easeOut' }
        }
      />
      {/* Tassel fringe */}
      <motion.g
        animate={
          isHovered
            ? { y: [0, -18, -10, -20, -12, -16, -8, -14, -6], x: [0, 4, -3, 6, -2, 5, -4, 3, -1] }
            : { y: 0, x: 0 }
        }
        transition={
          isHovered
            ? { duration: 1.8, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }
            : { duration: 0.6, ease: 'easeOut' }
        }
      >
        {[-6, -3, 0, 3, 6].map((offset, i) => (
          <motion.line
            key={i}
            x1={170 + offset}
            y1="95"
            x2={170 + offset + (i % 2 === 0 ? 2 : -2)}
            y2="115"
            stroke={RED}
            strokeWidth="2"
            strokeLinecap="round"
            animate={isHovered ? { y: [0, -3, 1, -2, 0], x: [0, i % 2 === 0 ? 3 : -3, 0] } : {}}
            transition={{ duration: 0.6 + i * 0.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.05 }}
          />
        ))}
      </motion.g>
      <defs>
        <linearGradient id="capGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── row info items ─── */
function InfoRow({ icon, label, value, delay }) {
  return (
    <motion.div
      className="flex items-center gap-4 py-3 border-b border-dashed"
      style={{ borderColor: 'rgba(0,0,0,0.07)' }}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <span className="text-lg flex-shrink-0" style={{ color: RED }}>{icon}</span>
      <span className="text-sm font-medium text-gray-500 w-28 flex-shrink-0">{label}</span>
      <span className="text-sm font-semibold text-gray-800">{value}</span>
    </motion.div>
  );
}

/* ─── Animated counter for "Batch" badge ─── */
function CountUp({ from, to, duration = 1.2 }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      setCount(Math.round(from + (to - from) * progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, from, to, duration]);
  return <span ref={ref}>{count}</span>;
}

/* ─── Main export ─── */
export default function Education({ education }) {
  const [capHovered, setCapHovered] = useState(false);
  const [cardHovered, setCardHovered] = useState(false);
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const edu = education?.[0] || {
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'Pranveer Singh Institute of Technology, Kanpur, Uttar Pradesh',
    year: '2025 - 2029',
  };

  /* 3-D tilt on card */
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;
    setRotateX(-(my / (rect.height / 2)) * 6);
    setRotateY((mx / (rect.width / 2)) * 6);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setCardHovered(false);
  };

  /* Floating particles config */
  const particles = [
    { left: '8%', top: '18%', size: 6 }, { left: '22%', top: '72%', size: 4 },
    { left: '48%', top: '12%', size: 5 }, { left: '62%', top: '80%', size: 3 },
    { left: '78%', top: '28%', size: 7 }, { left: '90%', top: '58%', size: 4 },
    { left: '35%', top: '55%', size: 3 }, { left: '55%', top: '42%', size: 5 },
  ];

  return (
    <section
      id="education"
      className="w-full h-full overflow-y-auto relative select-none"
      style={{ background: 'linear-gradient(135deg, #fefefe 0%, #fdf8f8 50%, #fff5f5 100%)' }}
    >
      {/* ── Background decoration ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Big circle top-left */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 -left-20 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,82,82,0.18) 0%, transparent 70%)' }}
        />
        {/* Big circle bottom-right */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="absolute -bottom-10 -right-10 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,82,82,0.2) 0%, transparent 70%)' }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,82,82,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,82,82,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Floating particles */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: p.left, top: p.top,
              width: p.size, height: p.size,
              background: RED,
              boxShadow: `0 0 ${p.size * 2}px rgba(255,82,82,0.5)`,
            }}
            animate={{ y: [0, -16, 0], opacity: [0.2, 0.8, 0.2], scale: [1, 1.3, 1] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.35 }}
          />
        ))}
        {/* Decorative rings */}
        {[120, 200, 280].map((size, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border"
            style={{
              width: size, height: size,
              borderColor: `rgba(255,82,82,${0.06 + i * 0.02})`,
              top: '10%', right: '5%',
              marginRight: -(size / 2),
              marginTop: -(size / 2),
            }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20 + i * 8, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 md:px-16 py-16 flex flex-col gap-12">

        {/* ── Header row ── */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Left: Title */}
          <div className="flex flex-col gap-3">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
              style={{ color: RED, background: LIGHT_RED, border: `1px solid rgba(255,82,82,0.2)` }}
            >
              <motion.span
                animate={{ rotate: [0, 15, -10, 15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >🎓</motion.span>
              Academic Background
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Education &{' '}
              <motion.span
                style={{ color: RED, fontStyle: 'italic', display: 'inline-block' }}
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                Qualification
              </motion.span>
            </motion.h2>

            {/* Animated underline */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 w-16 rounded-full origin-left"
              style={{ background: `linear-gradient(90deg, ${RED}, rgba(255,82,82,0.2))` }}
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-gray-500 text-sm max-w-xs leading-relaxed mt-1"
            >
              My academic journey that built the foundation<br />
              for my passion in technology and problem solving.
            </motion.p>
          </div>

          {/* Right: Graduation cap illustration */}
          <motion.div
            className="relative flex-shrink-0 cursor-pointer"
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, type: 'spring', bounce: 0.4 }}
            onHoverStart={() => setCapHovered(true)}
            onHoverEnd={() => setCapHovered(false)}
            animate={{ y: capHovered ? -8 : 0 }}
          >
            {/* Glow circle behind cap */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255,82,82,0.12) 0%, rgba(255,238,235,0.5) 60%, transparent 80%)', zIndex: 0 }}
              animate={{ scale: capHovered ? 1.15 : 1 }}
              transition={{ duration: 0.4 }}
            />
            {/* Circular pink bg */}
            <motion.div
              className="w-52 h-52 rounded-full flex items-center justify-center relative overflow-hidden"
              style={{ background: 'radial-gradient(circle, #fff0ee 0%, #fde8e4 70%)', zIndex: 1 }}
              animate={{ boxShadow: capHovered ? '0 20px 50px rgba(255,82,82,0.25)' : '0 8px 24px rgba(255,82,82,0.1)' }}
              transition={{ duration: 0.4 }}
            >
              {/* Use our generated image */}
              <motion.img
                src="/graduation_cap.png"
                alt="Graduation Cap"
                className="w-44 h-44 object-contain relative z-10"
                animate={capHovered ? { y: -8, scale: 1.06 } : { y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{ filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))' }}
              />
              {/* Sparkles on hover */}
              <AnimatePresence>
                {capHovered && (
                  <>
                    {[
                      { top: '10%', left: '10%' },
                      { top: '20%', right: '8%' },
                      { bottom: '15%', left: '8%' },
                      { bottom: '20%', right: '10%' },
                    ].map((pos, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-yellow-400 text-sm select-none"
                        style={pos}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: [0, 1, 0], scale: [0, 1.4, 0], rotate: [0, 180, 360] }}
                        transition={{ duration: 0.8, delay: i * 0.1, repeat: Infinity, repeatDelay: 0.5 }}
                      >
                        ✦
                      </motion.div>
                    ))}
                  </>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Hover tooltip */}
            <AnimatePresence>
              {capHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.9 }}
                  className="absolute -bottom-8 left-1/2 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap"
                  style={{
                    transform: 'translateX(-50%)',
                    background: RED,
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(255,82,82,0.4)',
                  }}
                >
                  🎓 B.Tech CSE 2025–2029
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ── Timeline dot + card ── */}
        <motion.div
          className="flex items-start gap-5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Timeline */}
          <div className="flex flex-col items-center flex-shrink-0 pt-3">
            <motion.div
              className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-lg relative"
              style={{ background: `linear-gradient(135deg, ${RED}, #ff8a65)` }}
              animate={{
                boxShadow: [
                  '0 0 0px rgba(255,82,82,0)',
                  '0 0 20px rgba(255,82,82,0.5)',
                  '0 0 0px rgba(255,82,82,0)',
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
              whileHover={{ scale: 1.2, rotate: 15 }}
            >
              🎓
            </motion.div>
            <motion.div
              className="w-0.5 mt-2 rounded-full"
              style={{ background: `linear-gradient(to bottom, ${RED}, transparent)`, minHeight: 60 }}
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
          </div>

          {/* ── Card ── */}
          <motion.div
            ref={cardRef}
            className="flex-1 rounded-3xl relative overflow-hidden cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.92)',
              border: '1px solid rgba(255,82,82,0.12)',
              boxShadow: '0 16px 48px rgba(0,0,0,0.06)',
              backdropFilter: 'blur(16px)',
              transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transition: 'transform 0.15s ease-out, box-shadow 0.3s ease',
            }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setCardHovered(true)}
            onMouseLeave={handleMouseLeave}
            whileHover={{
              boxShadow: '0 28px 64px rgba(255,82,82,0.14), 0 8px 24px rgba(0,0,0,0.06)',
              borderColor: 'rgba(255,82,82,0.28)',
            }}
          >
            {/* Gradient shimmer on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 0% 0%, rgba(255,82,82,0.07) 0%, transparent 60%)' }}
              animate={{ opacity: cardHovered ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            />
            {/* Top shimmer bar */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl"
              style={{ background: `linear-gradient(90deg, transparent, ${RED}, transparent)` }}
              animate={{ x: cardHovered ? ['-100%', '100%'] : '-100%' }}
              transition={cardHovered ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : {}}
            />
            {/* Corner accent top-right */}
            <motion.div
              className="absolute top-0 right-0 w-16 h-16 pointer-events-none"
              animate={{ opacity: cardHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 rounded-tr-xl" style={{ borderColor: `rgba(255,82,82,0.35)` }} />
            </motion.div>

            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Left section: icon + degree info + rows */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-5">
                    {/* Institution icon */}
                    <motion.div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl"
                      style={{ background: LIGHT_RED, border: `1px solid rgba(255,82,82,0.15)` }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      animate={cardHovered ? { y: [0, -3, 0] } : {}}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      🏛️
                    </motion.div>
                    <div>
                      <motion.h3
                        className="text-lg md:text-xl font-bold text-gray-900 leading-snug"
                        animate={cardHovered ? { color: RED } : { color: '#111827' }}
                        transition={{ duration: 0.3 }}
                      >
                        {edu.degree}
                      </motion.h3>
                      <motion.p
                        className="text-sm mt-0.5 font-medium"
                        style={{ color: RED }}
                        animate={cardHovered ? { x: [0, 3, 0] } : {}}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                      >
                        {edu.institution}
                      </motion.p>
                    </div>
                  </div>

                  {/* Info rows */}
                  <div className="space-y-0 mt-4">
                    <InfoRow
                      icon={<CalendarRange size={18} strokeWidth={1.8} />}
                      label="Duration"
                      value={edu.year}
                      delay={0.1}
                    />

                    <InfoRow
                      icon={<University size={18} strokeWidth={1.8} />}
                      label="Degree"
                      value="B.Tech (CSE)"
                      delay={0.2}
                    />

                    <InfoRow
                      icon={<Sparkles size={18} strokeWidth={1.8} />}
                      label="Focus Area"
                      value="Data Structures, Algorithms, AI/ML, Web Development"
                      delay={0.3}
                    />

                    <InfoRow
                      icon={<BookMarked size={18} strokeWidth={1.8} />}
                      label="Current Status"
                      value="Pursuing"
                      delay={0.4}
                    />
                  </div>
                </div>

                {/* Right section: Batch badge */}
                <div className="flex md:flex-col items-center justify-center gap-3">
                  <motion.div
                    className="rounded-2xl p-5 text-center relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(145deg, #fff8f7, #fff2f0)',
                      border: `1px solid rgba(255,82,82,0.15)`,
                      boxShadow: '0 4px 20px rgba(255,82,82,0.08)',
                      minWidth: 130,
                    }}
                    animate={cardHovered
                      ? { boxShadow: '0 8px 32px rgba(255,82,82,0.2)', scale: 1.03 }
                      : { boxShadow: '0 4px 20px rgba(255,82,82,0.08)', scale: 1 }
                    }
                    transition={{ duration: 0.3 }}
                  >
                    {/* Corner fold effect */}
                    <div
                      className="absolute bottom-0 right-0 w-0 h-0"
                      style={{
                        borderLeft: '20px solid transparent',
                        borderBottom: `20px solid rgba(255,82,82,0.12)`,
                      }}
                    />
                    {/* Calendar icon */}
                    <motion.div
                      className="text-3xl mb-2"
                      animate={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    >
                      📆
                    </motion.div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Batch</p>
                    <p className="text-xl font-extrabold" style={{ color: RED, letterSpacing: '-0.5px' }}>
                      <CountUp from={2020} to={2025} duration={1.4} />
                      {' - '}
                      <CountUp from={2025} to={2029} duration={1.4} />
                    </p>
                    {/* Animated progress stripe */}
                    <motion.div
                      className="mt-3 h-1.5 rounded-full overflow-hidden"
                      style={{ background: 'rgba(255,82,82,0.1)' }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${RED}, #ff8a65)` }}
                        initial={{ width: '0%' }}
                        whileInView={{ width: '20%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.6, ease: 'easeOut' }}
                      />
                    </motion.div>
                    <p className="text-xs text-gray-400 mt-1">Year 1 / 4</p>
                  </motion.div>

                  {/* Status chip */}
                  <motion.div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
                    style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', color: '#16a34a' }}
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.span
                      className="w-2 h-2 rounded-full bg-green-500"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                    />
                    Pursuing
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Fun stat strip ── */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {[
            { label: 'Semesters', value: 8, suffix: ' total', icon: '📚' },
            { label: 'Focus Areas', value: 4, suffix: '+', icon: '🎯' },
            { label: 'Projects', value: 3, suffix: '+', icon: '💻' },
            { label: 'Grade', value: 'A', suffix: '', icon: '⭐', isText: true },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="rounded-2xl p-4 text-center relative overflow-hidden group"
              style={{
                background: 'rgba(255,255,255,0.85)',
                border: '1px solid rgba(255,82,82,0.1)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                backdropFilter: 'blur(8px)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 12px 32px rgba(255,82,82,0.15)',
                borderColor: 'rgba(255,82,82,0.3)',
                y: -4,
              }}
              transition={{ duration: 0.25 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {/* Hover bg sweep */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(circle at center, rgba(255,82,82,0.06) 0%, transparent 70%)' }}
              />
              <motion.div
                className="text-2xl mb-1"
                animate={{ rotate: [0, 10, -5, 10, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
              >
                {stat.icon}
              </motion.div>
              <div className="text-2xl font-extrabold" style={{ color: RED }}>
                {stat.isText ? stat.value : <CountUp from={0} to={stat.value} duration={1.2} />}{stat.suffix}
              </div>
              <div className="text-xs text-gray-500 font-medium mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
