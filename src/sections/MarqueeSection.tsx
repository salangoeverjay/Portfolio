import { useEffect, useRef, useState } from 'react';

const SKILLS_ROW1 = [
  'PHP', 'JavaScript', 'Python', 'SQL', 'Java', 'Dart',
  'Laravel', 'Flutter', 'Tailwind CSS', 'Bootstrap', 'React',
];
const SKILLS_ROW2 = [
  'MySQL', 'Firebase', 'PostgreSQL', 'Git & GitHub',
  'XAMPP', 'Figma', 'QGIS', 'Laragon', 'REST APIs', 'Node.js',
];

const COLORS_R1 = [
  '#4F8EF7','#F7DF1E','#3572A5','#e38c00','#B07219','#00B4AB',
  '#FF2D20','#0175C2','#38BDF8','#7952B3','#61DAFB',
];
const COLORS_R2 = [
  '#00758F','#FFCA28','#336791','#F05033',
  '#FF6600','#A259FF','#527614','#4CAF50','#6D28D9','#68A063',
];

const triple = <T,>(arr: T[]) => [...arr, ...arr, ...arr];

function SkillTile({ label, color }: { label: string; color: string }) {
  return (
    <div
      className="flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-2xl"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${color}40`,
        minWidth: 'max-content',
      }}
    >
      <span
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
      />
      <span
        className="font-semibold uppercase tracking-widest text-[#D7E2EA]"
        style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1rem)' }}
      >
        {label}
      </span>
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const val = (window.scrollY - sectionTop + window.innerHeight) * 0.25;
      setOffset(val);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-16 sm:pt-20 md:pt-28 pb-10 overflow-hidden"
    >
      {/* Label */}
      <p className="text-center text-[#D7E2EA] opacity-30 uppercase tracking-[0.4em] text-xs font-medium mb-8">
        Technologies &amp; Tools
      </p>

      <div className="flex flex-col gap-4">
        {/* Row 1 — moves right */}
        <div
          className="flex gap-4"
          style={{ transform: `translateX(${offset - 300}px)`, willChange: 'transform' }}
        >
          {triple(SKILLS_ROW1).map((skill, i) => (
            <SkillTile key={i} label={skill} color={COLORS_R1[i % COLORS_R1.length]} />
          ))}
        </div>

        {/* Row 2 — moves left */}
        <div
          className="flex gap-4"
          style={{ transform: `translateX(${-(offset - 300)}px)`, willChange: 'transform' }}
        >
          {triple(SKILLS_ROW2).map((skill, i) => (
            <SkillTile key={i} label={skill} color={COLORS_R2[i % COLORS_R2.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}
