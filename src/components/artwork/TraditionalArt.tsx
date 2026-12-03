import React from 'react';

interface ArtProps {
  className?: string;
}

export const GaneshaEmblem: React.FC<ArtProps> = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Sacred Lord Ganesha illustration"
    role="img"
  >
    <defs>
      <linearGradient id="ganeshaGold" x1="15" y1="10" x2="105" y2="110" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F3E3B8" />
        <stop offset="45%" stopColor="#C6A15B" />
        <stop offset="100%" stopColor="#8F6A2B" />
      </linearGradient>
    </defs>
    {/* Aura Halo */}
    <circle cx="60" cy="58" r="50" stroke="url(#ganeshaGold)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
    <circle cx="60" cy="58" r="43" stroke="url(#ganeshaGold)" strokeWidth="0.9" opacity="0.55" />
    {/* Crown (Mukut) */}
    <path
      d="M44 33C46 21 53 14 60 11C67 14 74 21 76 33Z"
      fill="url(#ganeshaGold)"
      fillOpacity="0.22"
      stroke="url(#ganeshaGold)"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M51 24H69M47 29H73" stroke="url(#ganeshaGold)" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="60" cy="11" r="2.2" fill="#F3E3B8" />
    {/* Ears */}
    <path
      d="M39 40C24 34 18 46 21 59C24 70 33 72 39 65"
      stroke="url(#ganeshaGold)"
      strokeWidth="1.9"
      fill="url(#ganeshaGold)"
      fillOpacity="0.14"
      strokeLinecap="round"
    />
    <path
      d="M81 40C96 34 102 46 99 59C96 70 87 72 81 65"
      stroke="url(#ganeshaGold)"
      strokeWidth="1.9"
      fill="url(#ganeshaGold)"
      fillOpacity="0.14"
      strokeLinecap="round"
    />
    {/* Head & Curved Trunk */}
    <path
      d="M40 37C40 32 80 32 80 37C82 48 80 61 72 67C67 71 66 76 68 81C71 86 78 85 78 79C78 76 75 75 73 77"
      stroke="url(#ganeshaGold)"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M40 37C38 49 41 62 49 68C55 72 56 80 58 86C61 93 75 94 82 87"
      stroke="url(#ganeshaGold)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    {/* Tilak & Eyes */}
    <path d="M56 38C58 43 62 43 64 38" stroke="#F3E3B8" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="60" cy="43.5" r="1.4" fill="#F3E3B8" />
    <path d="M47 47C50 45.5 53 46 54.5 47.5" stroke="url(#ganeshaGold)" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M65.5 47.5C67 46 70 45.5 73 47" stroke="url(#ganeshaGold)" strokeWidth="1.5" strokeLinecap="round" />
    {/* Lotus Pedestal */}
    <path
      d="M32 98C42 93 49 95 60 101C71 95 78 93 88 98C78 105 68 107 60 107C52 107 42 105 32 98Z"
      fill="url(#ganeshaGold)"
      fillOpacity="0.22"
      stroke="url(#ganeshaGold)"
      strokeWidth="1.5"
    />
    <path d="M42 104H78" stroke="url(#ganeshaGold)" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const MandalaBackdrop: React.FC<ArtProps> = ({ className = 'w-96 h-96' }) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke="#C6A15B" strokeOpacity="0.45">
      <circle cx="200" cy="200" r="185" strokeWidth="0.9" strokeDasharray="6 6" />
      <circle cx="200" cy="200" r="165" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="135" strokeWidth="0.8" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="102" strokeWidth="1.1" />
      <circle cx="200" cy="200" r="64" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="28" strokeWidth="1.2" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 200 200)`}>
            <path d="M200 35C210 62 210 80 200 100C190 80 190 62 200 35Z" strokeWidth="0.9" fill="#C6A15B" fillOpacity="0.06" />
            <path d="M200 100C207 120 207 135 200 155C193 135 193 120 200 100Z" strokeWidth="0.8" />
            <circle cx="200" cy="22" r="2.2" fill="#C6A15B" fillOpacity="0.6" />
          </g>
        );
      })}
    </g>
  </svg>
);

export const OrnamentalDivider: React.FC<{ className?: string; variant?: 'gold' | 'maroon' }> = ({
  className = 'w-64 h-10',
  variant = 'gold',
}) => {
  const stroke = variant === 'gold' ? '#C6A15B' : '#650D20';
  const accent = variant === 'gold' ? '#F3E3B8' : '#C6A15B';
  return (
    <svg viewBox="0 0 320 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M12 20H118M202 20H308" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.7" />
      <path d="M36 20C54 11 72 11 90 20C72 29 54 29 36 20Z" stroke={stroke} strokeWidth="1" strokeOpacity="0.45" />
      <path d="M230 20C248 11 266 11 284 20C266 29 248 29 230 20Z" stroke={stroke} strokeWidth="1" strokeOpacity="0.45" />
      {/* Center Lotus Motif */}
      <path
        d="M160 5C167 13 171 20 160 35C149 20 153 13 160 5Z"
        stroke={stroke}
        strokeWidth="1.5"
        fill={accent}
        fillOpacity="0.22"
      />
      <path
        d="M160 32C146 28 138 19 132 13C144 13 153 19 160 32Z"
        stroke={stroke}
        strokeWidth="1.3"
        fill={accent}
        fillOpacity="0.16"
      />
      <path
        d="M160 32C174 28 182 19 188 13C176 13 167 19 160 32Z"
        stroke={stroke}
        strokeWidth="1.3"
        fill={accent}
        fillOpacity="0.16"
      />
      <circle cx="122" cy="20" r="2.2" fill={stroke} />
      <circle cx="198" cy="20" r="2.2" fill={stroke} />
      <circle cx="160" cy="20" r="2.4" fill={accent} />
    </svg>
  );
};

export const CornerFiligree: React.FC<{ className?: string; flipX?: boolean; flipY?: boolean }> = ({
  className = 'w-14 h-14',
  flipX = false,
  flipY = false,
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{
      transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
    }}
    aria-hidden="true"
  >
    <path d="M8 72V18C8 12.477 12.477 8 18 8H72" stroke="#C6A15B" strokeWidth="2" strokeLinecap="round" />
    <path d="M16 64V20C16 17.791 17.791 16 20 16H64" stroke="#C6A15B" strokeWidth="1" strokeOpacity="0.65" />
    <path
      d="M8 38C18 38 26 30 26 18C26 26 34 26 42 18"
      stroke="#E5C67E"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="16" cy="16" r="3" fill="#E5C67E" />
    <circle cx="32" cy="16" r="1.6" fill="#C6A15B" />
    <circle cx="16" cy="32" r="1.6" fill="#C6A15B" />
  </svg>
);

export const BananaLeafSide: React.FC<{ side: 'left' | 'right'; className?: string }> = ({
  side,
  className = 'w-16 h-64',
}) => (
  <svg
    viewBox="0 0 120 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ transform: side === 'right' ? 'scaleX(-1)' : undefined }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`leafGrad-${side}`} x1="0" y1="0" x2="100" y2="420" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E6648" />
        <stop offset="55%" stopColor="#164B35" />
        <stop offset="100%" stopColor="#0D3021" />
      </linearGradient>
    </defs>
    {/* Lush Banana Leaf */}
    <path
      d="M8 10C58 22 96 86 92 195C88 295 45 365 12 405C4 335 2 200 8 10Z"
      fill={`url(#leafGrad-${side})`}
      stroke="#C6A15B"
      strokeWidth="1.2"
      strokeOpacity="0.65"
    />
    {/* Leaf midrib & veins */}
    <path d="M12 14C34 115 36 250 14 400" stroke="#A7D49B" strokeWidth="1.5" strokeOpacity="0.55" />
    {[65, 110, 155, 200, 245, 290, 335].map((y, idx) => (
      <path
        key={idx}
        d={`M22 ${y}C48 ${y - 10} 70 ${y - 6} 84 ${y + 8}`}
        stroke="#A7D49B"
        strokeWidth="0.9"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
    ))}
    {/* Hanging Jasmine & Rose Garland along edge */}
    <path d="M22 14V180" stroke="#FFF9EF" strokeWidth="1.6" strokeDasharray="3 5" opacity="0.85" />
    {[35, 65, 95, 125, 155].map((y, idx) => (
      <g key={idx}>
        <circle cx="22" cy={y} r="5.5" fill="#FFF9EF" fillOpacity="0.92" />
        <circle cx="22" cy={y} r="2.2" fill={idx % 2 === 0 ? '#D64560' : '#C6A15B'} />
      </g>
    ))}
    <path d="M22 162C15 175 18 188 22 194C26 188 29 175 22 162Z" fill="#D64560" />
  </svg>
);

export const JasmineRoseToran: React.FC<ArtProps> = ({ className = 'w-full h-16' }) => (
  <svg viewBox="0 0 800 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} preserveAspectRatio="none" aria-hidden="true">
    {/* Mango Leaf Swags */}
    <path d="M0 10 Q200 58 400 14 Q600 58 800 10" stroke="#C6A15B" strokeWidth="2.2" fill="none" />
    <path d="M0 18 Q200 68 400 22 Q600 68 800 18" stroke="#FFF9EF" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.85" />
    {Array.from({ length: 19 }).map((_, idx) => {
      const x = 22 + idx * 42;
      const dist = Math.abs((idx % 9.5) - 4.75);
      const y = 38 - dist * 4.5;
      const isRose = idx % 3 === 1;
      return (
        <g key={idx}>
          <path d={`M${x} ${y - 10} C${x - 7} ${y + 2}, ${x - 6} ${y + 14}, ${x} ${y + 18} C${x + 6} ${y + 14}, ${x + 7} ${y + 2}, ${x} ${y - 10}Z`} fill="#164B35" stroke="#C6A15B" strokeWidth="0.7" />
          <circle cx={x} cy={y - 6} r={isRose ? 6.5 : 5} fill={isRose ? '#C93A58' : '#FFF9EF'} />
          <circle cx={x} cy={y - 6} r="2.2" fill={isRose ? '#F8C5D0' : '#C6A15B'} />
        </g>
      );
    })}
  </svg>
);

export const ShivaParvatiMotif: React.FC<ArtProps> = ({ className = 'w-48 h-28' }) => (
  <svg viewBox="0 0 260 130" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Divine Lord Shiva and Goddess Parvati sacred artwork">
    <defs>
      <linearGradient id="divineGold" x1="20" y1="10" x2="240" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5E5B8" />
        <stop offset="50%" stopColor="#C6A15B" />
        <stop offset="100%" stopColor="#9A7836" />
      </linearGradient>
    </defs>
    {/* Sacred Arch & Aura */}
    <circle cx="130" cy="65" r="56" stroke="url(#divineGold)" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
    <path d="M55 112C55 56 88 22 130 22C172 22 205 56 205 112" stroke="url(#divineGold)" strokeWidth="1.2" opacity="0.65" />
    {/* Trishul & Crescent Moon (Shiva emblem left) */}
    <path d="M84 36V102" stroke="url(#divineGold)" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M72 44C72 55 78 60 84 60C90 60 96 55 96 44" stroke="url(#divineGold)" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M84 31L80 41H88L84 31Z" fill="url(#divineGold)" />
    {/* Crescent Moon */}
    <path d="M98 30C92 32 90 39 94 44C97 48 103 48 106 44C101 45 96 41 96 36C96 33 97 31 98 30Z" fill="#F5E5B8" />
    {/* Shiva & Parvati Stylized Graceful Profiles / Union Silhouette */}
    <path
      d="M112 52C118 46 125 49 125 58C125 65 120 71 116 74C121 82 124 93 124 106H94C95 92 100 80 107 73C104 68 106 58 112 52Z"
      fill="url(#divineGold)"
      fillOpacity="0.22"
      stroke="url(#divineGold)"
      strokeWidth="1.4"
    />
    <path
      d="M148 54C142 48 135 51 135 60C135 66 140 72 144 75C139 83 136 93 136 106H166C165 92 160 80 153 74C156 69 154 59 148 54Z"
      fill="url(#divineGold)"
      fillOpacity="0.22"
      stroke="url(#divineGold)"
      strokeWidth="1.4"
    />
    {/* Sacred Lotus & Vibhuti Three Lines */}
    <path d="M122 28H138M124 32H136M126 36H134" stroke="#F5E5B8" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M88 110C106 102 154 102 172 110" stroke="url(#divineGold)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const KrishnaRaasLeelaArtwork: React.FC<ArtProps> = ({ className = 'w-72 h-36' }) => (
  <svg viewBox="0 0 360 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Krishna Raas Leela sacred artwork">
    <defs>
      <linearGradient id="krishnaGold" x1="40" y1="20" x2="320" y2="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F3E3B8" />
        <stop offset="50%" stopColor="#C6A15B" />
        <stop offset="100%" stopColor="#8F6A2B" />
      </linearGradient>
    </defs>
    {/* Moonlit Vrindavan Arch */}
    <circle cx="180" cy="76" r="52" fill="url(#krishnaGold)" fillOpacity="0.08" stroke="url(#krishnaGold)" strokeWidth="1" strokeDasharray="4 4" />
    <path d="M55 138C75 56 122 24 180 24C238 24 285 56 305 138" stroke="url(#krishnaGold)" strokeWidth="1.2" strokeOpacity="0.6" />
    {/* Peacock Feather Crown */}
    <path d="M168 38C173 25 184 22 190 29C186 36 177 41 168 38Z" fill="#164B35" stroke="url(#krishnaGold)" strokeWidth="1.2" />
    <circle cx="181" cy="30" r="2.5" fill="#F3E3B8" />
    {/* Krishna playing Flute (left-center) */}
    <circle cx="166" cy="54" r="9.5" fill="url(#krishnaGold)" fillOpacity="0.28" stroke="url(#krishnaGold)" strokeWidth="1.5" />
    <path
      d="M156 66C163 63 172 64 176 72L179 112L168 134H152L158 106C151 94 150 76 156 66Z"
      fill="url(#krishnaGold)"
      fillOpacity="0.22"
      stroke="url(#krishnaGold)"
      strokeWidth="1.4"
    />
    {/* Flute */}
    <path d="M138 62L196 58" stroke="#F3E3B8" strokeWidth="2.2" strokeLinecap="round" />
    {/* Radha dancing gracefully (right-center) */}
    <circle cx="204" cy="58" r="8.8" fill="url(#krishnaGold)" fillOpacity="0.28" stroke="url(#krishnaGold)" strokeWidth="1.5" />
    <path
      d="M196 70C203 68 212 72 215 82L228 134H190L194 98C188 88 190 76 196 70Z"
      fill="url(#krishnaGold)"
      fillOpacity="0.22"
      stroke="url(#krishnaGold)"
      strokeWidth="1.4"
    />
    {/* Swirling Raas Leela Lotus & Musical Notes */}
    <path d="M70 138H290" stroke="url(#krishnaGold)" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M100 138C105 126 115 124 122 132" stroke="url(#krishnaGold)" strokeWidth="1.1" />
    <path d="M260 138C255 126 245 124 238 132" stroke="url(#krishnaGold)" strokeWidth="1.1" />
    <circle cx="116" cy="84" r="2" fill="#F3E3B8" opacity="0.7" />
    <circle cx="246" cy="78" r="2" fill="#F3E3B8" opacity="0.7" />
    <circle cx="132" cy="48" r="1.5" fill="#F3E3B8" opacity="0.6" />
    <circle cx="232" cy="52" r="1.5" fill="#F3E3B8" opacity="0.6" />
  </svg>
);

export const TempleMandapamIllustration: React.FC<ArtProps> = ({ className = 'w-44 h-36' }) => (
  <svg viewBox="0 0 220 170" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Traditional South Indian temple wedding mandapam illustration">
    <defs>
      <linearGradient id="templeGold" x1="20" y1="10" x2="200" y2="160" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E5C67E" />
        <stop offset="55%" stopColor="#C6A15B" />
        <stop offset="100%" stopColor="#8F6A2B" />
      </linearGradient>
    </defs>
    {/* Temple Gopuram Arch */}
    <path d="M110 12L116 24H104L110 12Z" fill="url(#templeGold)" />
    <path d="M84 34L110 20L136 34H84Z" stroke="url(#templeGold)" strokeWidth="1.5" fill="url(#templeGold)" fillOpacity="0.18" />
    <path d="M58 50L110 30L162 50H58Z" stroke="url(#templeGold)" strokeWidth="1.5" fill="url(#templeGold)" fillOpacity="0.15" />
    {/* Mandapam Pillars */}
    <rect x="44" y="54" width="12" height="94" rx="2" stroke="url(#templeGold)" strokeWidth="1.5" fill="url(#templeGold)" fillOpacity="0.14" />
    <rect x="164" y="54" width="12" height="94" rx="2" stroke="url(#templeGold)" strokeWidth="1.5" fill="url(#templeGold)" fillOpacity="0.14" />
    {/* Garland Scallop */}
    <path d="M56 62Q83 84 110 64Q137 84 164 62" stroke="#164B35" strokeWidth="3" fill="none" />
    <path d="M56 64Q83 86 110 66Q137 86 164 64" stroke="#E5C67E" strokeWidth="1.4" strokeDasharray="3 4" fill="none" />
    {/* Sacred Kalasham in Center */}
    <ellipse cx="110" cy="128" rx="14" ry="11" fill="url(#templeGold)" fillOpacity="0.25" stroke="url(#templeGold)" strokeWidth="1.5" />
    <path d="M101 118L110 105L119 118" stroke="#164B35" strokeWidth="1.8" />
    <circle cx="110" cy="107" r="4.5" fill="#C6A15B" />
    {/* Base Steps */}
    <rect x="28" y="148" width="164" height="7" rx="2" fill="url(#templeGold)" fillOpacity="0.35" stroke="url(#templeGold)" strokeWidth="1.2" />
    <rect x="20" y="155" width="180" height="7" rx="2" fill="url(#templeGold)" fillOpacity="0.22" stroke="url(#templeGold)" strokeWidth="1.2" />
  </svg>
);

export const TraditionalCoupleIllustration: React.FC<ArtProps> = ({ className = 'w-28 h-20' }) => (
  <svg viewBox="0 0 140 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Traditional Telugu bride and groom line art">
    {/* Groom Silhouette */}
    <circle cx="48" cy="24" r="9" stroke="#C6A15B" strokeWidth="1.6" fill="#C6A15B" fillOpacity="0.18" />
    <path d="M32 76C33 52 38 38 48 38C58 38 63 52 64 76H32Z" stroke="#C6A15B" strokeWidth="1.6" fill="#C6A15B" fillOpacity="0.15" />
    {/* Bride Silhouette */}
    <circle cx="92" cy="26" r="8.5" stroke="#C6A15B" strokeWidth="1.6" fill="#C6A15B" fillOpacity="0.18" />
    <path d="M75 76C78 52 83 40 92 40C101 40 106 52 109 76H75Z" stroke="#C6A15B" strokeWidth="1.6" fill="#C6A15B" fillOpacity="0.15" />
    {/* Connecting Sacred Garland */}
    <path d="M48 40Q70 58 92 42" stroke="#E5C67E" strokeWidth="1.6" strokeDasharray="3 3" />
    <path d="M18 82H122" stroke="#C6A15B" strokeWidth="1.2" strokeOpacity="0.7" />
  </svg>
);
