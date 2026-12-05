/** Ilustraciones vectoriales de la lavandería (fachada y lavadoras). */

export function Tienda({ className }) {
  return (
    <svg className={className} viewBox="0 0 520 380" role="img" aria-label="Fachada de la lavandería El Vapor Azul">
      <defs>
        <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fd3e6" /><stop offset="1" stopColor="#dff7fa" />
        </linearGradient>
        <linearGradient id="vidrio" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bfe9f3" /><stop offset="1" stopColor="#7cc4dc" />
        </linearGradient>
      </defs>
      <rect width="520" height="380" fill="url(#cielo)" />
      <circle cx="450" cy="70" r="30" fill="#fff" opacity=".7" />
      <ellipse cx="90" cy="80" rx="55" ry="16" fill="#fff" opacity=".8" />
      <ellipse cx="130" cy="68" rx="38" ry="14" fill="#fff" opacity=".8" />
      <rect y="320" width="520" height="60" fill="#3b4a63" />
      <rect y="316" width="520" height="8" fill="#9aa8bf" />
      {/* edificio */}
      <rect x="50" y="90" width="420" height="230" rx="6" fill="#f6f8fc" />
      <rect x="50" y="90" width="420" height="60" rx="6" fill="#1d5bd8" />
      <text x="260" y="130" textAnchor="middle" fontSize="30" fontWeight="700" fill="#fff" fontFamily="Inter, system-ui, sans-serif">EL VAPOR AZUL</text>
      <text x="260" y="147" textAnchor="middle" fontSize="10" letterSpacing="3" fill="#bcd3ff" fontFamily="Inter, system-ui, sans-serif">LAVANDERÍA Y TINTORERÍA</text>
      {/* toldo */}
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M${50 + i * 42} 150 h42 v26 a21 21 0 0 1 -42 0 z`} fill={i % 2 ? "#fff" : "#19b5c9"} />
      ))}
      {/* vitrina */}
      <rect x="70" y="205" width="230" height="110" rx="8" fill="url(#vidrio)" stroke="#0a1a33" strokeWidth="4" />
      <rect x="86" y="268" width="62" height="44" rx="5" fill="#fff" />
      <circle cx="117" cy="290" r="15" fill="#1d5bd8" opacity=".85" /><circle cx="117" cy="290" r="8" fill="#dff7fa" />
      <rect x="160" y="268" width="62" height="44" rx="5" fill="#fff" />
      <circle cx="191" cy="290" r="15" fill="#19b5c9" opacity=".85" /><circle cx="191" cy="290" r="8" fill="#dff7fa" />
      <path d="M240 215 l16 -10 l16 10 v10 h-8 v22 h-16 v-22 h-8 z" fill="#fff" opacity=".9" />
      <path d="M262 232 l14 -9 l14 9 v8 h-7 v20 h-14 v-20 h-7 z" fill="#1d5bd8" opacity=".85" />
      {/* puerta */}
      <rect x="330" y="205" width="110" height="115" rx="8" fill="#0a1a33" />
      <rect x="342" y="217" width="86" height="103" rx="5" fill="url(#vidrio)" />
      <rect x="352" y="232" width="66" height="22" rx="11" fill="#fff" />
      <text x="385" y="248" textAnchor="middle" fontSize="12" fontWeight="700" fill="#127a4b" fontFamily="Inter, system-ui, sans-serif">ABIERTO</text>
      <circle cx="422" cy="275" r="4" fill="#fff" />
      {/* burbujas */}
      {[[35, 250, 10], [20, 215, 6], [490, 240, 9], [500, 200, 5], [475, 270, 6]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".75" />
      ))}
    </svg>
  );
}

export function Lavadoras({ className }) {
  const maquina = (x, tono) => (
    <g transform={`translate(${x} 60)`}>
      <rect width="130" height="170" rx="12" fill="#fff" stroke="#c9d6ec" strokeWidth="3" />
      <rect x="10" y="12" width="110" height="26" rx="6" fill="#eaf1ff" />
      <circle cx="26" cy="25" r="7" fill={tono} /><circle cx="48" cy="25" r="5" fill="#9aa8bf" />
      <rect x="72" y="19" width="38" height="12" rx="4" fill="#0a1a33" />
      <circle cx="65" cy="106" r="46" fill="#9aa8bf" />
      <circle cx="65" cy="106" r="39" fill="#0a1a33" />
      <circle cx="65" cy="106" r="33" fill={tono} opacity=".75" />
      <path d="M40 100 q12 -14 25 0 t25 0" stroke="#fff" strokeWidth="4" fill="none" opacity=".8" strokeLinecap="round" />
      <path d="M44 118 q10 -10 21 0 t21 0" stroke="#fff" strokeWidth="3" fill="none" opacity=".55" strokeLinecap="round" />
      <ellipse cx="50" cy="90" rx="9" ry="5" fill="#fff" opacity=".4" transform="rotate(-30 50 90)" />
    </g>
  );
  return (
    <svg className={className} viewBox="0 0 520 320" role="img" aria-label="Lavadoras industriales de la lavandería">
      <defs>
        <linearGradient id="pared" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f2a52" /><stop offset="1" stopColor="#1d5bd8" />
        </linearGradient>
      </defs>
      <rect width="520" height="320" fill="url(#pared)" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1="0" x2="520" y1={20 + i * 36} y2={20 + i * 36} stroke="#fff" opacity=".06" />
      ))}
      <rect y="240" width="520" height="80" fill="#0a1a33" />
      {maquina(30, "#1d5bd8")}{maquina(195, "#19b5c9")}{maquina(360, "#1d5bd8")}
      {[[170, 40, 8], [340, 30, 6], [500, 60, 9], [15, 50, 6], [180, 14, 5]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".35" />
      ))}
    </svg>
  );
}
