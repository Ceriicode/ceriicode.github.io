import type { ProjectArtworkVariant } from '../types/portfolio';

interface ProjectArtworkProps {
  variant: ProjectArtworkVariant;
  accentColor: string;
  image?: string;
  alt: string;
  index: string;
  compact?: boolean;
}

/**
 * Renders either the real project image (when provided in src/data/projects.ts)
 * or a bespoke architectural schematic tuned to each project's domain.
 */
export function ProjectArtwork({
  variant,
  accentColor,
  image,
  alt,
  index,
  compact = false,
}: ProjectArtworkProps) {
  if (image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#101014]">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-[#09090b]/15" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0e0e12]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 72% 28%, ${accentColor}28 0%, transparent 62%)`,
        }}
      />

      {/* 01 · RandevuPro — Booking Calendar & QR Matrix */}
      {variant === 'architecture' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            d="M0 80H640M0 160H640M0 240H640M0 320H640M128 0V400M256 0V400M384 0V400M512 0V400"
            stroke="#F4F0E8"
            strokeOpacity="0.045"
          />
          <rect x="58" y="48" width="524" height="304" rx="14" fill="#121217" stroke="#F4F0E8" strokeOpacity="0.14" />
          <path d="M58 88H582" stroke="#F4F0E8" strokeOpacity="0.1" />
          <circle cx="82" cy="68" r="3.5" fill={accentColor} />
          <circle cx="96" cy="68" r="3.5" fill="#F4F0E8" fillOpacity="0.22" />
          <circle cx="110" cy="68" r="3.5" fill="#F4F0E8" fillOpacity="0.12" />
          {/* Time slot grid */}
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((col) => {
              const isBooked = (row === 0 && col === 1) || (row === 1 && col === 2) || (row === 2 && col === 0);
              const isSelected = row === 1 && col === 1;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={86 + col * 92}
                  y={114 + row * 56}
                  width="80"
                  height="42"
                  rx="8"
                  fill={isSelected ? `${accentColor}30` : isBooked ? '#1a1a22' : '#0b0b0f'}
                  stroke={isSelected ? accentColor : '#F4F0E8'}
                  strokeOpacity={isSelected ? 0.9 : isBooked ? 0.08 : 0.14}
                />
              );
            })
          )}
          {/* Offline Vector QR Panel */}
          <rect x="386" y="114" width="168" height="202" rx="12" fill="#0b0b0f" stroke="#F4F0E8" strokeOpacity="0.12" />
          <rect x="418" y="138" width="104" height="104" rx="8" fill="#14141b" stroke={accentColor} strokeOpacity="0.45" />
          <rect x="430" y="150" width="24" height="24" rx="3" stroke={accentColor} strokeWidth="2" />
          <rect x="486" y="150" width="24" height="24" rx="3" stroke="#F4F0E8" strokeOpacity="0.7" strokeWidth="2" />
          <rect x="430" y="206" width="24" height="24" rx="3" stroke="#F4F0E8" strokeOpacity="0.7" strokeWidth="2" />
          <rect x="464" y="184" width="16" height="16" fill={accentColor} />
          <rect x="488" y="208" width="20" height="20" fill="#F4F0E8" fillOpacity="0.4" />
          <rect x="418" y="262" width="104" height="10" rx="3" fill="#F4F0E8" fillOpacity="0.22" />
          <rect x="436" y="282" width="68" height="8" rx="2" fill={accentColor} fillOpacity="0.7" />
        </svg>
      )}

      {/* 02 · Ajandam — Sticky-Note Board & Shelves */}
      {variant === 'planner' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            d="M0 100H640M0 200H640M0 300H640M160 0V400M320 0V400M480 0V400"
            stroke="#F4F0E8"
            strokeOpacity="0.045"
          />
          {/* Pinned sticky notes */}
          <g transform="rotate(-2 180 150)">
            <rect x="82" y="76" width="154" height="148" rx="12" fill="#17161c" stroke={accentColor} strokeOpacity="0.75" strokeWidth="1.3" />
            <circle cx="159" cy="92" r="4.5" fill={accentColor} />
            <rect x="102" y="114" width="104" height="10" rx="3" fill="#F4F0E8" fillOpacity="0.82" />
            <rect x="102" y="136" width="84" height="7" rx="2" fill="#F4F0E8" fillOpacity="0.24" />
            <rect x="102" y="154" width="96" height="7" rx="2" fill="#F4F0E8" fillOpacity="0.18" />
            <rect x="102" y="186" width="54" height="16" rx="8" fill={accentColor} fillOpacity="0.22" />
          </g>
          <g transform="rotate(1.5 340 160)">
            <rect x="260" y="64" width="156" height="156" rx="12" fill="#131319" stroke="#F4F0E8" strokeOpacity="0.18" />
            <circle cx="338" cy="80" r="4.5" fill="#F4F0E8" fillOpacity="0.6" />
            <rect x="282" y="106" width="94" height="10" rx="3" fill="#F4F0E8" fillOpacity="0.75" />
            <path d="M282 134H372" stroke="#F4F0E8" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
            <path d="M282 154H354" stroke="#F4F0E8" strokeOpacity="0.16" strokeWidth="2" strokeLinecap="round" />
            <path d="M282 174H386" stroke={accentColor} strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Right Completion Shelves */}
          <rect x="448" y="68" width="124" height="264" rx="14" fill="#101015" stroke="#F4F0E8" strokeOpacity="0.14" />
          <path d="M464 148H556M464 228H556" stroke="#F4F0E8" strokeOpacity="0.16" strokeWidth="1.5" />
          <rect x="468" y="96" width="84" height="36" rx="6" fill={accentColor} fillOpacity="0.22" stroke={accentColor} strokeOpacity="0.55" />
          <rect x="468" y="176" width="84" height="36" rx="6" fill="#181822" stroke="#F4F0E8" strokeOpacity="0.14" />
          <rect x="468" y="256" width="84" height="52" rx="8" fill="#0b0b0f" stroke="#F4F0E8" strokeOpacity="0.12" />
          {/* Bottom rollover rail */}
          <rect x="82" y="264" width="336" height="68" rx="12" fill="#101015" stroke="#F4F0E8" strokeOpacity="0.1" />
          <circle cx="114" cy="298" r="10" fill={accentColor} fillOpacity="0.2" stroke={accentColor} />
          <rect x="138" y="288" width="132" height="8" rx="2" fill="#F4F0E8" fillOpacity="0.55" />
          <rect x="138" y="304" width="188" height="6" rx="2" fill="#F4F0E8" fillOpacity="0.18" />
        </svg>
      )}

      {/* 03 · RuhsatQrOtomasyon — QR Scan -> Win32 Hook -> TNB Form */}
      {variant === 'notary' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            d="M0 100H640M0 200H640M0 300H640M160 0V400M320 0V400M480 0V400"
            stroke="#F4F0E8"
            strokeOpacity="0.045"
          />
          {/* Left QR Scanner Frame */}
          <rect x="64" y="106" width="152" height="188" rx="14" fill="#121217" stroke={accentColor} strokeOpacity="0.65" />
          <path d="M88 148V128H108M192 148V128H172M88 252V272H108M192 252V272H172" stroke={accentColor} strokeWidth="2" />
          <rect x="108" y="150" width="64" height="64" rx="4" stroke="#F4F0E8" strokeOpacity="0.3" />
          <rect x="116" y="158" width="18" height="18" fill={accentColor} />
          <rect x="146" y="158" width="18" height="18" fill="#F4F0E8" fillOpacity="0.5" />
          <rect x="116" y="188" width="18" height="18" fill="#F4F0E8" fillOpacity="0.5" />
          <rect x="146" y="188" width="18" height="18" fill={accentColor} fillOpacity="0.45" />
          {/* Scan laser */}
          <path d="M84 182H196" stroke={accentColor} strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Data bridge arrows */}
          <path d="M226 200H314" stroke={accentColor} strokeWidth="1.8" />
          <circle cx="270" cy="200" r="18" fill="#121217" stroke={accentColor} strokeOpacity="0.7" />
          <circle cx="270" cy="200" r="4" fill={accentColor} />
          {/* Right TNB / ARTES Target Form */}
          <rect x="324" y="76" width="252" height="248" rx="14" fill="#121217" stroke="#F4F0E8" strokeOpacity="0.16" />
          <path d="M324 114H576" stroke="#F4F0E8" strokeOpacity="0.1" />
          <rect x="348" y="92" width="142" height="8" rx="4" fill="#F4F0E8" fillOpacity="0.22" />
          {/* Auto-filled fields */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="348" y={136 + i * 48} width="204" height="32" rx="8" fill="#0b0b0f" stroke={i === 0 ? accentColor : '#F4F0E8'} strokeOpacity={i === 0 ? 0.65 : 0.14} />
              <rect x="362" y={148 + i * 48} width={120 - i * 18} height="8" rx="2" fill={i === 0 ? accentColor : '#F4F0E8'} fillOpacity={i === 0 ? 0.85 : 0.5} />
            </g>
          ))}
          <rect x="470" y="284" width="82" height="22" rx="11" fill={accentColor} fillOpacity="0.25" stroke={accentColor} />
        </svg>
      )}

      {/* 04 · Audit & Compliance Radar */}
      {variant === 'audit' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            d="M0 100H640M0 200H640M0 300H640M160 0V400M320 0V400M480 0V400"
            stroke="#F4F0E8"
            strokeOpacity="0.045"
          />
          {/* Left Shield & Scan Rings */}
          <circle cx="204" cy="200" r="108" stroke="#F4F0E8" strokeOpacity="0.08" />
          <circle cx="204" cy="200" r="74" stroke={accentColor} strokeOpacity="0.35" strokeDasharray="4 5" />
          <circle cx="204" cy="200" r="42" fill="#131319" stroke={accentColor} strokeWidth="1.4" />
          <path d="M190 200L200 210L220 188" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right Findings Checklist */}
          <rect x="344" y="72" width="236" height="256" rx="14" fill="#121217" stroke="#F4F0E8" strokeOpacity="0.14" />
          {[
            { ok: true, w: 138 },
            { ok: true, w: 112 },
            { ok: false, w: 150 },
            { ok: true, w: 124 },
          ].map((row, i) => (
            <g key={i}>
              <rect x="364" y={98 + i * 54} width="196" height="38" rx="9" fill="#0b0b0f" stroke={row.ok ? '#F4F0E8' : accentColor} strokeOpacity={row.ok ? 0.1 : 0.6} />
              <circle cx="384" cy={117 + i * 54} r="6" fill={row.ok ? '#4ADE80' : accentColor} fillOpacity={row.ok ? 0.75 : 0.9} />
              <rect x="402" y={113 + i * 54} width={row.w} height="8" rx="2" fill="#F4F0E8" fillOpacity={row.ok ? 0.55 : 0.85} />
            </g>
          ))}
        </svg>
      )}

      {/* 05 · Mobile Games */}
      {variant === 'mobile' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            d="M0 100H640M0 200H640M0 300H640M160 0V400M320 0V400M480 0V400"
            stroke="#F4F0E8"
            strokeOpacity="0.045"
          />
          <rect x="138" y="78" width="148" height="252" rx="22" fill="#101015" stroke="#F4F0E8" strokeOpacity="0.1" />
          <rect x="244" y="42" width="156" height="316" rx="26" fill="#131319" stroke={accentColor} strokeOpacity="0.65" strokeWidth="1.4" />
          <rect x="298" y="56" width="48" height="5" rx="2.5" fill="#F4F0E8" fillOpacity="0.22" />
          <rect x="264" y="84" width="116" height="68" rx="12" fill="#0B0B0F" stroke="#F4F0E8" strokeOpacity="0.12" />
          <rect x="278" y="102" width="54" height="8" rx="2" fill={accentColor} fillOpacity="0.85" />
          <rect x="278" y="120" width="84" height="14" rx="3" fill="#F4F0E8" fillOpacity="0.82" />
          <rect x="264" y="168" width="116" height="44" rx="10" fill="#181820" />
          <rect x="264" y="222" width="116" height="44" rx="10" fill="#181820" />
          <rect x="264" y="276" width="116" height="44" rx="10" fill="#181820" />
          <rect x="356" y="96" width="148" height="234" rx="22" fill="#101015" stroke="#F4F0E8" strokeOpacity="0.09" />
        </svg>
      )}

      {/* 06 · itch.io Indie Games */}
      {variant === 'engine' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M320 76L544 196L320 316L96 196L320 76Z" fill="#121217" stroke="#F4F0E8" strokeOpacity="0.15" />
          <path d="M208 136L432 256M432 136L208 256M264 106L488 226M152 166L376 286" stroke="#F4F0E8" strokeOpacity="0.07" />
          <path d="M320 118L382 152V222L320 256L258 222V152L320 118Z" fill="#17171E" stroke={accentColor} strokeOpacity="0.78" strokeWidth="1.4" />
          <path d="M320 118V188M320 188L382 152M320 188L258 152" stroke={accentColor} strokeOpacity="0.4" />
          <path d="M320 188V256" stroke="#F4F0E8" strokeOpacity="0.22" />
          <path d="M52 72V48H76M588 72V48H564M52 328V352H76M588 328V352H564" stroke="#F4F0E8" strokeOpacity="0.24" />
          <circle cx="320" cy="188" r="5" fill={accentColor} />
        </svg>
      )}

      {/* 07 · Custom Occasions & Personalized Games */}
      {variant === 'special' && (
        <svg viewBox="0 0 640 400" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            d="M0 100H640M0 200H640M0 300H640M160 0V400M320 0V400M480 0V400"
            stroke="#F4F0E8"
            strokeOpacity="0.045"
          />
          <circle cx="320" cy="200" r="126" stroke={accentColor} strokeOpacity="0.18" strokeDasharray="4 6" />
          <rect x="86" y="88" width="210" height="224" rx="18" fill="#151218" stroke={accentColor} strokeOpacity="0.65" strokeWidth="1.3" />
          <path d="M138 148L144 134L150 148L164 154L150 160L144 174L138 160L124 154L138 148Z" fill={accentColor} />
          <rect x="112" y="196" width="138" height="12" rx="3" fill="#F4F0E8" fillOpacity="0.82" />
          <rect x="112" y="220" width="110" height="7" rx="2" fill="#F4F0E8" fillOpacity="0.25" />
          <rect x="112" y="256" width="94" height="24" rx="12" fill={accentColor} fillOpacity="0.2" stroke={accentColor} strokeOpacity="0.65" />
          {/* Right personal game cards stack */}
          <rect x="334" y="88" width="220" height="102" rx="14" fill="#13131a" stroke="#F4F0E8" strokeOpacity="0.16" />
          <rect x="356" y="112" width="68" height="8" rx="2" fill={accentColor} fillOpacity="0.8" />
          <rect x="356" y="132" width="148" height="12" rx="3" fill="#F4F0E8" fillOpacity="0.75" />
          <rect x="356" y="156" width="112" height="6" rx="2" fill="#F4F0E8" fillOpacity="0.22" />
          <rect x="334" y="210" width="220" height="102" rx="14" fill="#13131a" stroke={accentColor} strokeOpacity="0.45" />
          <rect x="356" y="234" width="76" height="8" rx="2" fill="#4ADE80" fillOpacity="0.7" />
          <rect x="356" y="254" width="156" height="12" rx="3" fill="#F4F0E8" fillOpacity="0.78" />
          <rect x="356" y="278" width="124" height="6" rx="2" fill="#F4F0E8" fillOpacity="0.22" />
        </svg>
      )}

      {!compact && (
        <div className="pointer-events-none absolute right-4 bottom-3.5 font-mono-tech text-[10px] tracking-[0.2em] text-[#f4f0e8]/35">
          FIG.{index}
        </div>
      )}
    </div>
  );
}
