import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Lock, 
  Eye, 
  EyeOff,
  Check,
  Star,
  Clock,
  ShieldAlert,
  Mail,
  ArrowLeft,
  ArrowRight,
  Camera,
  Upload
} from "lucide-react";

// -------------------------------------------------------------
// Vector logo Component (Supports colored or white-inverted versions)
// -------------------------------------------------------------
interface VectorLogoProps {
  className?: string;
  variant?: "colored" | "white";
}

export const VectorLogo: React.FC<VectorLogoProps> = ({ 
  className = "h-14 sm:h-16",
  variant = "colored"
}) => {
  return (
    <div className="flex items-center gap-2 select-none">
      <img 
        src={variant === "white" ? "/vector-logo-white.png" : "/vector-logo.png"} 
        alt="Vector" 
        className={`${className} object-contain`}
        referrerPolicy="no-referrer"
        draggable={false}
      />
    </div>
  );
};

// -------------------------------------------------------------
// HIGH-FIDELITY VECTOR SCENE ILLUSTRATION (Matching the Reference Image)
// -------------------------------------------------------------
export const ReferenceIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-[560px] md:max-w-[620px] aspect-[4/3] mx-auto select-none flex items-center justify-center">
      {/* Background soft glowing circles */}
      <div className="absolute w-[240px] h-[240px] bg-[#65A630]/5 rounded-full blur-3xl -top-10 -left-10" />
      <div className="absolute w-[280px] h-[280px] bg-[#73BFA6]/8 rounded-full blur-3xl bottom-0 right-0" />
      
      {/* Interactive floating badges styled exactly like the reference image */}
      {/* Green Checkbox Badge - Far Left */}
      <motion.div 
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[3%] top-[38%] z-30 shadow-[0_12px_24px_rgba(7,86,24,0.1)] bg-white border border-emerald-50 rounded-2xl p-2.5 flex items-center justify-center"
      >
        <div className="size-10 rounded-xl bg-[#075618] flex items-center justify-center text-white">
          <Check className="size-5.5 stroke-[3.5]" />
        </div>
      </motion.div>

      {/* Yellow Star Badge - Top Center */}
      <motion.div 
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute left-[54%] top-[11%] z-30 shadow-[0_12px_24px_rgba(245,184,46,0.12)] bg-white border border-amber-50 rounded-2xl p-2.5 flex items-center justify-center"
      >
        <div className="size-10 rounded-xl bg-[#F5B82E] flex items-center justify-center text-white">
          <Star className="size-5.5 fill-white stroke-white" />
        </div>
      </motion.div>

      {/* Orange Clock Badge - Far Right */}
      <motion.div 
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute right-[10%] top-[32%] z-30 shadow-[0_12px_24px_rgba(242,146,34,0.12)] bg-white border border-orange-50 rounded-2xl p-2.5 flex items-center justify-center"
      >
        <div className="size-10 rounded-xl bg-[#F29222] flex items-center justify-center text-white">
          <Clock className="size-5.5 stroke-[3]" />
        </div>
      </motion.div>

      {/* High-fidelity Vector SVG Scene */}
      <svg viewBox="0 0 680 440" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dashGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>
          <linearGradient id="charGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#075618" />
            <stop offset="100%" stopColor="#032F16" />
          </linearGradient>
        </defs>

        {/* Ambient base shadows & light green cloud supporting the platform */}
        <ellipse cx="340" cy="390" rx="270" ry="18" fill="#E2EDE8" />
        <path d="M 160,370 Q 230,340 340,360 T 520,360 Q 560,375 520,390 H 160 Z" fill="#E8F5EE" opacity="0.8" />
        <ellipse cx="320" cy="380" rx="160" ry="25" fill="#DCEDE3" opacity="0.5" />

        {/* Soft Background foliage (shrub silhouettes in green) */}
        <path d="M120,370 C100,340 140,320 160,335 C180,310 210,320 215,350 C230,335 250,340 250,370 Z" fill="#CDE5D9" />
        <path d="M480,370 C470,350 490,330 510,340 C520,325 545,330 550,350 C565,340 580,350 575,370 Z" fill="#CDE5D9" />

        {/* Monitor Shadow */}
        <ellipse cx="340" cy="365" rx="80" ry="8" fill="#CBD5E1" opacity="0.6" />

        {/* -------------------------------------------------------------
            THE MAIN DESKTOP MONITOR
            ------------------------------------------------------------- */}
        {/* Monitor Stand Base */}
        <ellipse cx="340" cy="360" rx="35" ry="8" fill="#64748B" />
        {/* Monitor Stand neck */}
        <path d="M 328,290 L 322,355 L 358,355 L 352,290 Z" fill="#94A3B8" />
        <path d="M 328,290 L 322,355 L 340,355 L 340,290 Z" fill="#64748B" opacity="0.2" /> {/* Stand shadow */}

        {/* Outer Monitor Frame (Elegantly rounded dark-slate bezel) */}
        <rect x="170" y="125" width="340" height="205" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        {/* Inner Glass Screen */}
        <rect x="178" y="133" width="324" height="189" rx="8" fill="url(#dashGrad)" />

        {/* Top Window Bezel bar */}
        <rect x="178" y="133" width="324" height="16" fill="#E2E8F0" rx="8" />
        {/* Prevent rounded corner glitch at bottom of the bezel */}
        <rect x="178" y="141" width="324" height="8" fill="#E2E8F0" />
        {/* Three classic UI circles (window controls) */}
        <circle cx="190" cy="141" r="3" fill="#EF4444" />
        <circle cx="198" cy="141" r="3" fill="#F59E0B" />
        <circle cx="206" cy="141" r="3" fill="#10B981" />

        {/* Dashboard left sidebar navigation list */}
        <rect x="178" y="149" width="65" height="173" fill="#F1F5F9" />
        {/* Sidebar rows representing checkmarks list */}
        <g opacity="0.8">
          {/* Row 1 */}
          <circle cx="192" cy="165" r="4" fill="#65A630" />
          <path d="M190.5,165 L192,166.5 L194,163.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
          <rect x="202" y="163" width="32" height="4" rx="2" fill="#CBD5E1" />
          
          {/* Row 2 */}
          <circle cx="192" cy="179" r="4" fill="#65A630" />
          <path d="M190.5,179 L192,180.5 L194,177.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
          <rect x="202" y="177" width="24" height="4" rx="2" fill="#CBD5E1" />

          {/* Row 3 */}
          <circle cx="192" cy="193" r="4" fill="#65A630" />
          <path d="M190.5,193 L192,194.5 L194,191.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
          <rect x="202" y="191" width="35" height="4" rx="2" fill="#CBD5E1" />

          {/* Row 4 */}
          <circle cx="192" cy="207" r="4" fill="#65A630" />
          <path d="M190.5,207 L192,208.5 L194,205.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
          <rect x="202" y="205" width="28" height="4" rx="2" fill="#CBD5E1" />

          {/* Row 5 */}
          <circle cx="192" cy="221" r="4" fill="#65A630" />
          <path d="M190.5,221 L192,222.5 L194,219.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
          <rect x="202" y="219" width="32" height="4" rx="2" fill="#CBD5E1" />
        </g>

        {/* Dashboard Main Area Grid Background */}
        <line x1="258" y1="180" x2="488" y2="180" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="258" y1="215" x2="488" y2="215" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="258" y1="250" x2="488" y2="250" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="258" y1="285" x2="488" y2="285" stroke="#E2E8F0" strokeWidth="1" />

        {/* -------------------------------------------------------------
            CHARTS INSIDE MONITOR
            ------------------------------------------------------------- */}
        {/* 1. BAR CHART */}
        {/* Bar 1 - Green */}
        <rect x="268" y="210" width="10" height="75" rx="3" fill="#65A630" />
        {/* Bar 2 - Orange */}
        <rect x="283" y="190" width="10" height="95" rx="3" fill="#F29222" />
        {/* Bar 3 - Yellow */}
        <rect x="298" y="230" width="10" height="55" rx="3" fill="#F5B82E" />
        {/* Bar 4 - Soft green */}
        <rect x="313" y="200" width="10" height="85" rx="3" fill="#73BFA6" />

        {/* 2. PIE CHART */}
        <circle cx="415" cy="225" r="32" fill="#E2E8F0" />
        <path d="M415,225 L415,193 A32,32 0 1,1 383,225 Z" fill="#075618" />
        <path d="M415,225 L383,225 A32,32 0 0,1 415,193 Z" fill="#65A630" />
        <path d="M415,225 L415,193 A32,32 0 0,1 447,225 Z" fill="#73BFA6" opacity="0.8" />

        {/* 3. SIMULATED DATA LINES */}
        <rect x="265" y="298" width="80" height="5" rx="2" fill="#CBD5E1" />
        <rect x="265" y="308" width="50" height="5" rx="2" fill="#E2E8F0" />
        <rect x="375" y="298" width="90" height="5" rx="2" fill="#CBD5E1" />
        <rect x="375" y="308" width="60" height="5" rx="2" fill="#E2E8F0" />

        {/* -------------------------------------------------------------
            LOGO ON MONITOR FOOTER
            ------------------------------------------------------------- */}
        <circle cx="295" cy="290" r="11" fill="#FFFFFF" stroke="#65A630" strokeWidth="1" />
        <g transform="translate(295, 292) scale(0.24)">
          <path d="M-22,0 C-10,-2 10,-2 22,0 L18,-8 C10,-9 -10,-9 -18,-8 Z" fill="#075618" />
          <path d="M-17,-6 C-8,-8 8,-8 17,-6 L14,-14 C8,-15 -8,-15 -14,-14 Z" fill="#054E15" />
          <path d="M-12,-12 C-6,-14 6,-14 12,-12 L9,-20 C5,-21 -5,-21 -9,-20 Z" fill="#65A630" />
        </g>

        {/* -------------------------------------------------------------
            STANDING CHARACTER (ON THE LEFT)
            ------------------------------------------------------------- */}
        <g id="character-man">
          <ellipse cx="120" cy="370" rx="14" ry="5" fill="#CBD5E1" opacity="0.8" />
          <rect x="111" y="315" width="7" height="50" rx="2" fill="#1E293B" />
          <rect x="122" y="315" width="7" height="50" rx="2" fill="#1E293B" />
          <ellipse cx="114.5" cy="366" rx="5" ry="3" fill="#0F172A" />
          <ellipse cx="125.5" cy="366" rx="5" ry="3" fill="#0F172A" />

          <path d="M106,252 C115,250 125,250 134,252 L131,316 L109,316 Z" fill="url(#charGrad)" />
          <path d="M106,252 Q100,265 104,285 Q110,290 114,285" fill="#075618" />
          <path d="M134,252 Q142,265 137,285 Q132,295 125,290" fill="#054E15" />

          <path d="M110,235 C110,223 130,223 130,235 C130,238 128,243 120,243 C112,243 110,238 110,235 Z" fill="#1E293B" />
          <circle cx="120" cy="232" r="7" fill="#1E293B" />

          <rect x="125" y="272" width="16" height="12" rx="2" transform="rotate(-15 125 272)" fill="#334155" stroke="#64748B" strokeWidth="1" />
          <rect x="128" y="274" width="10" height="8" rx="1" transform="rotate(-15 125 272)" fill="#38BDF8" opacity="0.3" />
        </g>

        {/* -------------------------------------------------------------
            THE CHECKLIST STANDING CLIPBOARD (ON THE RIGHT)
            ------------------------------------------------------------- */}
        <g id="clipboard-list">
          <ellipse cx="450" cy="355" rx="35" ry="6" fill="#CBD5E1" opacity="0.8" />
          <rect x="415" y="240" width="70" height="115" rx="6" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2.5" />
          <rect x="438" y="233" width="24" height="12" rx="3" fill="#475569" />
          <circle cx="450" cy="238" r="1.5" fill="#94A3B8" />

          {/* Item 1 */}
          <path d="M 426,260 L 430,264 L 438,256" stroke="#65A630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="444" y="258" width="30" height="3" rx="1.5" fill="#94A3B8" />
          
          {/* Item 2 */}
          <path d="M 426,278 L 430,282 L 438,274" stroke="#65A630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="444" y="276" width="22" height="3" rx="1.5" fill="#94A3B8" />

          {/* Item 3 */}
          <path d="M 426,296 L 430,300 L 438,292" stroke="#65A630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="444" y="294" width="34" height="3" rx="1.5" fill="#94A3B8" />

          {/* Item 4 */}
          <path d="M 426,314 L 430,318 L 438,310" stroke="#65A630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="444" y="312" width="25" height="3" rx="1.5" fill="#94A3B8" />

          {/* Item 5 */}
          <path d="M 426,332 L 430,336 L 438,328" stroke="#65A630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="444" y="330" width="18" height="3" rx="1.5" fill="#CBD5E1" />
        </g>

        {/* Cedar tree icon sitting on floor */}
        <g id="mini-cedar-floor" transform="translate(490, 320) scale(0.65)">
          <ellipse cx="0" cy="52" rx="35" ry="6" fill="#CBD5E1" opacity="0.6" />
          <path d="M-22,35 C-10,33 10,33 22,35 L18,27 C10,26 -10,26 -18,27 Z" fill="#075618" />
          <path d="M-17,29 C-8,27 8,27 17,29 L14,21 C8,20 -8,20 -14,21 Z" fill="#054E15" />
          <path d="M-12,23 C-6,21 6,21 12,23 L9,15 C5,14 -5,14 -9,15 Z" fill="#65A630" />
          <path d="M-7,17 C-3,15 3,15 7,17 L0,8 Z" fill="#73BFA6" />
        </g>
      </svg>
    </div>
  );
};

interface LoginPageProps {
  onBypassLogin?: () => void;
  initialMode?: "login" | "register";
}

const PRESET_AVATARS = [
  { id: "preset:green", gradient: "from-[#075618] to-[#65A630]", label: "Vector" },
  { id: "preset:gold", gradient: "from-[#F5B82E] to-[#F29222]", label: "Sol" },
  { id: "preset:teal", gradient: "from-[#73BFA6] to-[#032F16]", label: "Cedro" },
  { id: "preset:slate", gradient: "from-[#334155] to-[#0F172A]", label: "Cosmos" }
];

export const LoginPage: React.FC<LoginPageProps> = ({ onBypassLogin, initialMode }) => {
  const [mode, setMode] = useState<"login" | "register">(initialMode || "login");
  const [registerStep, setRegisterStep] = useState<1 | 2>(1);

  // Input states (Login)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Error validations (Login)
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Registration step 1 states
  const [registerName, setRegisterName] = useState("");
  const [registerAvatar, setRegisterAvatar] = useState<string>("preset:green");
  const [nameError, setNameError] = useState<string | null>(null);

  // Registration step 2 states
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [registerEmailError, setRegisterEmailError] = useState<string | null>(null);
  const [registerPasswordError, setRegisterPasswordError] = useState<string | null>(null);

  // Modals
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [isNitOpen, setIsNitOpen] = useState(false);

  const getInitials = (name: string) => {
    if (!name) return "V";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const generatePresetAvatarDataUrl = (presetId: string, name: string) => {
    const initials = getInitials(name);
    const colors = {
      "preset:green": { start: "#075618", end: "#65A630" },
      "preset:gold": { start: "#F5B82E", end: "#F29222" },
      "preset:teal": { start: "#73BFA6", end: "#032F16" },
      "preset:slate": { start: "#334155", end: "#0F172A" }
    };
    const color = colors[presetId as keyof typeof colors] || colors["preset:green"];
    
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${color.start};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${color.end};stop-opacity:1" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#grad)" />
        <text x="50" y="55" font-family="system-ui, sans-serif" font-weight="bold" font-size="34" fill="#FFFFFF" text-anchor="middle" dominant-baseline="middle">${initials}</text>
      </svg>
    `.trim();
    
    return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setNameError("Por favor, selecione uma foto de até 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setRegisterAvatar(reader.result as string);
        setNameError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNextRegisterStep = () => {
    setNameError(null);
    const cleanName = registerName.trim();
    if (!cleanName) {
      setNameError("Por favor, digite seu nome completo.");
      return;
    }
    if (cleanName.length < 3) {
      setNameError("O nome deve possuir pelo menos 3 caracteres.");
      return;
    }
    setRegisterStep(2);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterEmailError(null);
    setRegisterPasswordError(null);

    const cleanEmail = registerEmail.trim();
    const cleanPass = registerPassword.trim();
    let hasError = false;

    if (!cleanEmail) {
      setRegisterEmailError("Por favor, informe seu e-mail institucional.");
      hasError = true;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail)) {
        setRegisterEmailError("Formato de e-mail inválido.");
        hasError = true;
      }
    }

    if (!cleanPass) {
      setRegisterPasswordError("Por favor, digite sua senha.");
      hasError = true;
    } else if (cleanPass.length < 5) {
      setRegisterPasswordError("A senha deve possuir pelo menos 5 caracteres.");
      hasError = true;
    }

    if (hasError) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      
      let finalAvatarUrl = registerAvatar;
      if (registerAvatar.startsWith("preset:")) {
        finalAvatarUrl = generatePresetAvatarDataUrl(registerAvatar, registerName);
      }

      localStorage.setItem("vector_demo_mode", "true");
      localStorage.setItem("vector_demo_user", JSON.stringify({
        email: cleanEmail,
        fullName: registerName.trim(),
        avatarUrl: finalAvatarUrl,
        sector: "NIT",
        roleTitle: "Gestor de Priorização"
      }));

      if (onBypassLogin) {
        onBypassLogin();
      } else {
        window.location.reload();
      }
    }, 1200);
  };

  const renderAvatarPreview = (avatar: string, name: string) => {
    if (avatar.startsWith("data:image")) {
      return <img src={avatar} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2 border-[#65A630] shadow-md shrink-0" referrerPolicy="no-referrer" />;
    }
    if (avatar.startsWith("preset:")) {
      const preset = PRESET_AVATARS.find(p => p.id === avatar);
      const gradient = preset ? preset.gradient : "from-[#075618] to-[#65A630]";
      return (
        <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-lg font-bold border-2 border-white shadow-md shrink-0`}>
          {getInitials(name)}
        </div>
      );
    }
    return (
      <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-600 shadow-inner shrink-0">
        <User size={24} />
      </div>
    );
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    setPasswordError(null);

    const cleanEmail = email.trim();
    const cleanPass = password.trim();
    let hasError = false;

    if (!cleanEmail) {
      setEmailError("Por favor, informe seu e-mail institucional ou usuário.");
      hasError = true;
    } else if (cleanEmail.includes("@")) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail)) {
        setEmailError("Formato de e-mail inválido.");
        hasError = true;
      }
    }

    if (!cleanPass) {
      setPasswordError("Por favor, digite sua senha.");
      hasError = true;
    } else if (cleanPass.length < 5) {
      setPasswordError("A senha deve possuir pelo menos 5 caracteres por segurança.");
      hasError = true;
    }

    if (hasError) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const finalEmail = cleanEmail.includes("@") ? cleanEmail : `${cleanEmail}@labcedro.com.br`;

      localStorage.setItem("vector_demo_mode", "true");
      localStorage.setItem("vector_demo_user", JSON.stringify({
        email: finalEmail,
        fullName: "Colaborador Vector",
        sector: "NIT",
        roleTitle: "Gestor de Priorização"
      }));

      if (onBypassLogin) {
        onBypassLogin();
      } else {
        window.location.reload();
      }
    }, 1000);
  };

  const handleGoogleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("vector_demo_mode", "true");
      localStorage.setItem("vector_demo_user", JSON.stringify({
        email: "colaborador@labcedro.com.br",
        fullName: "Usuário Corporativo Google",
        sector: "NIT",
        roleTitle: "Coordenador"
      }));
      if (onBypassLogin) {
        onBypassLogin();
      } else {
        window.location.reload();
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center bg-[#F4FAF6] overflow-hidden font-sans select-none p-0 lg:p-4">
      
      {/* Decorative full screen backdrop lines */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path d="M-100,100 C300,50 600,200 900,100 C1200,0 1300,150 1600,100" fill="none" stroke="#73BFA6" strokeWidth="1.5" />
          <path d="M-100,250 C250,150 550,350 850,200 C1150,50 1350,300 1600,250" fill="none" stroke="#65A630" strokeWidth="1.5" strokeDasharray="6 4" />
        </svg>
      </div>

      {/* Radial soft lighting bloom spots */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] aspect-square bg-[#075618]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] aspect-square bg-[#73BFA6]/12 rounded-full blur-[140px] pointer-events-none" />

      {/* -------------------------------------------------------------
          MAIN COMPACT CONSOLE CARD
          ------------------------------------------------------------- */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-full min-h-screen lg:min-h-0 lg:w-[95vw] lg:h-[95vh] lg:max-w-[1750px] bg-white lg:rounded-[24px] lg:border lg:border-[#075618]/20 lg:shadow-[0_25px_60px_rgba(7,86,24,0.08)] overflow-hidden flex flex-col lg:flex-row z-10"
      >
        {/* Subtle dot-grid visual layer across white background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />

        {/* -------------------------------------------------------------
            LEFT COMPONENT: 66% ILLUSTRATIVE SPACE
            ------------------------------------------------------------- */}
        <div className="hidden lg:flex lg:w-[66%] relative flex-col justify-between p-8 xl:p-10 overflow-hidden shrink-0 z-10">
          
          {/* Header Area containing colored corporate Vector logo */}
          <div className="relative z-10 flex items-center justify-between">
            <VectorLogo className="h-11 xl:h-12" variant="colored" />
          </div>

          {/* Core Interactive Landscape Scene representation */}
          <div className="relative z-10 w-full flex flex-col justify-center my-auto">
            <ReferenceIllustration />
          </div>

          {/* Bottom Security Info card with check shield icon (matching reference) */}
          <div className="relative z-10 self-start">
            <div className="flex items-center gap-3.5 px-5 py-3 bg-[#EBF5F0] border border-[#73BFA6]/20 rounded-2xl max-w-[420px] shadow-sm">
              <div className="size-9 rounded-full bg-[#075618] flex items-center justify-center text-white shrink-0">
                <Check className="size-5 stroke-[3.5]" />
              </div>
              <div className="text-left text-xs text-[#032F16] font-medium leading-tight">
                <p className="font-bold text-[#075618]">Segurança, organização e prioridade</p>
                <p className="text-slate-600">para o que realmente importa.</p>
              </div>
            </div>
          </div>

        </div>

        {/* -------------------------------------------------------------
            RIGHT COMPONENT: 34% LOGIN FORMS PANEL
            ------------------------------------------------------------- */}
        <div className="w-full lg:w-[34%] h-full min-h-screen lg:min-h-0 relative flex flex-col justify-center px-6 sm:px-10 lg:px-8 xl:px-12 py-8 bg-[#EBF5F0] shrink-0 z-20 shadow-[-10px_0_30px_rgba(7,86,24,0.05)]">
          
          {/* Beautiful and highly evident curved saliência dividing left/right (SVG overlaps) */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-0 -translate-x-[99%] w-[120px] h-full pointer-events-none z-30">
            <svg viewBox="0 0 120 800" className="w-full h-full" preserveAspectRatio="none">
              <path d="M120,0 C120,180 0,280 0,400 C0,520 120,620 120,800 Z" fill="#EBF5F0" />
            </svg>
          </div>

          {/* Ambient light effects in light login side */}
          <div className="absolute w-56 h-56 rounded-full bg-[#73BFA6]/15 blur-3xl top-10 right-10 pointer-events-none" />
          <div className="absolute w-44 h-44 rounded-full bg-[#65A630]/10 blur-2xl bottom-10 left-10 pointer-events-none" />

          {/* Form wrapper with layout animation to prevent abrupt height shifts */}
          <motion.div 
            layout="position"
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="w-full max-w-[340px] xl:max-w-[360px] mx-auto space-y-5 relative z-20"
          >
            
            {/* Display colored logo ONLY on Mobile views */}
            <div className="lg:hidden flex justify-center mb-4">
              <VectorLogo className="h-12 sm:h-14" variant="colored" />
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {mode === "login" ? (
                <motion.div
                  key="login-view"
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  className="space-y-5 text-left w-full"
                >
                  {/* Login titles */}
                  <div className="space-y-1">
                    <h1 className="text-2xl xl:text-3xl font-extrabold text-[#075618] tracking-tight">
                      Bem-vindo de volta!
                    </h1>
                    <p className="text-slate-600 text-xs sm:text-sm font-bold leading-snug">
                      Entre para acompanhar suas solicitações e prioridades.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleAuthSubmit} className="space-y-4">
                    
                    {/* Field 1: Email / Username */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#054E15]">
                        E-mail ou usuário
                      </label>
                      <div className={`relative flex items-center h-[54px] xl:h-[58px] bg-white/90 border ${emailError ? 'border-red-500 ring-1 ring-red-500/20' : 'border-[#65A630]/40 focus-within:border-[#075618] focus-within:ring-2 focus-within:ring-[#075618]/20'} rounded-[12px] transition-all duration-300 shadow-xs`}>
                        <div className="absolute left-4 text-[#075618]">
                          <User size={18} />
                        </div>
                        <input
                          type="text"
                          placeholder="Digite seu e-mail ou usuário"
                          value={email}
                          onChange={(e) => { setEmail(e.target.value); setEmailError(null); }}
                          className="w-full h-full pl-11 pr-4 bg-transparent text-slate-800 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none font-bold"
                        />
                      </div>
                      {emailError && (
                        <span className="text-red-600 text-[11px] pl-1 font-bold block mt-0.5">
                          {emailError}
                        </span>
                      )}
                    </div>

                    {/* Field 2: Password */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#054E15]">
                        Senha
                      </label>
                      <div className={`relative flex items-center h-[54px] xl:h-[58px] bg-white/90 border ${passwordError ? 'border-red-500 ring-1 ring-red-500/20' : 'border-[#65A630]/40 focus-within:border-[#075618] focus-within:ring-2 focus-within:ring-[#075618]/20'} rounded-[12px] transition-all duration-300 shadow-xs`}>
                        <div className="absolute left-4 text-[#075618]">
                          <Lock size={18} />
                        </div>
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Digite sua senha"
                          value={password}
                          onChange={(e) => { setPassword(e.target.value); setPasswordError(null); }}
                          className="w-full h-full pl-11 pr-11 bg-transparent text-slate-800 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none font-bold"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 text-slate-500 hover:text-[#075618] transition-colors focus:outline-none"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                      {passwordError && (
                        <span className="text-red-600 text-[11px] pl-1 font-bold block mt-0.5">
                          {passwordError}
                        </span>
                      )}
                    </div>

                    {/* Support links / Forgot password */}
                    <div className="flex justify-end pt-0.5 text-xs">
                      <button 
                        type="button"
                        onClick={() => setIsForgotOpen(true)}
                        className="text-[#075618] hover:text-[#65A630] font-bold hover:underline transition-all focus:outline-none"
                      >
                        Esqueceu sua senha?
                      </button>
                    </div>

                    {/* Action Button: Entrar */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-[54px] xl:h-[58px] bg-gradient-to-r from-[#075618] to-[#65A630] text-white font-semibold rounded-[12px] shadow-md shadow-[#075618]/20 hover:-translate-y-0.5 active:translate-y-0 hover:brightness-110 transition-all duration-300 flex items-center justify-center disabled:opacity-75"
                    >
                      {loading ? (
                        <div className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          <span>Carregando...</span>
                        </div>
                      ) : (
                        <span>Entrar</span>
                      )}
                    </button>

                  </form>

                  {/* Visual separator line */}
                  <div className="flex items-center gap-4 my-4">
                    <div className="flex-1 border-t border-[#075618]/15" />
                    <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">ou</span>
                    <div className="flex-1 border-t border-[#075618]/15" />
                  </div>

                  {/* Google Authentication */}
                  <button
                    type="button"
                    onClick={handleGoogleAuth}
                    className="w-full h-[52px] xl:h-[56px] bg-white text-[#075618] border border-[#075618]/20 font-bold text-xs sm:text-sm rounded-[12px] hover:bg-slate-50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-3 shadow-md focus:outline-none"
                  >
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                    </svg>
                    <span>Entrar com Google</span>
                  </button>

                  {/* Toggle to register link */}
                  <div className="text-center pt-2">
                    <p className="text-xs text-slate-600 font-bold">
                      Não possui uma conta?{" "}
                      <button
                        type="button"
                        onClick={() => { setMode("register"); setRegisterStep(1); }}
                        className="text-[#075618] hover:text-[#65A630] hover:underline font-extrabold transition-all focus:outline-none"
                      >
                        Cadastre-se
                      </button>
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="register-view"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  className="space-y-5 text-left w-full"
                >
                  {/* Register Header */}
                  <div className="space-y-1">
                    <h1 className="text-2xl xl:text-3xl font-extrabold text-[#075618] tracking-tight">
                      Crie sua conta
                    </h1>
                    <p className="text-slate-600 text-xs sm:text-sm font-semibold leading-snug">
                      {registerStep === 1 
                        ? "Etapa 1 de 2: Identificação do Usuário" 
                        : "Etapa 2 de 2: Credenciais de Acesso"}
                    </p>
                  </div>

                  {registerStep === 1 ? (
                    /* REGISTRATION STEP 1: Identification */
                    <div className="space-y-4">
                      
                      {/* Avatar picker container */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-[#054E15]">
                          Selecione ou envie sua foto
                        </label>
                        
                        {/* Selected Preview Box */}
                        <div className="flex items-center gap-4 bg-white/70 p-3 rounded-2xl border border-[#075618]/10 mb-2.5 shadow-xs">
                          {renderAvatarPreview(registerAvatar, registerName)}
                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-extrabold text-[#075618] truncate leading-tight">
                              {registerName.trim() || "Seu Nome Completo"}
                            </h4>
                            <p className="text-xs text-slate-500 font-semibold">
                              Foto de identificação
                            </p>
                          </div>
                        </div>

                        {/* Presets and Upload button row */}
                        <div className="grid grid-cols-5 gap-2">
                          {PRESET_AVATARS.map((p) => {
                            const isActive = registerAvatar === p.id;
                            return (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => setRegisterAvatar(p.id)}
                                className={`aspect-square rounded-xl bg-gradient-to-br ${p.gradient} flex items-center justify-center text-white font-bold text-xs shadow-md transition-all relative ${isActive ? 'ring-2 ring-[#65A630] ring-offset-2 ring-offset-[#EBF5F0] scale-105' : 'opacity-85 hover:opacity-100'}`}
                              >
                                {getInitials(registerName)}
                                {isActive && (
                                  <div className="absolute -top-1 -right-1 size-3.5 rounded-full bg-[#075618] border border-white flex items-center justify-center text-white">
                                    <Check className="size-2 stroke-[4]" />
                                  </div>
                                )}
                              </button>
                            );
                          })}

                          {/* Invisible file input triggered by Custom Button */}
                          <button
                            type="button"
                            onClick={() => document.getElementById("avatar-upload")?.click()}
                            className={`aspect-square rounded-xl border border-dashed border-[#075618]/25 hover:border-[#075618]/55 bg-white/60 flex flex-col items-center justify-center text-slate-500 hover:text-[#075618] transition-all relative ${registerAvatar.startsWith("data:image") ? 'ring-2 ring-[#65A630] ring-offset-2 ring-offset-[#EBF5F0]' : ''}`}
                          >
                            <Camera className="size-4" />
                            <span className="text-[8px] font-semibold mt-0.5">Upload</span>
                            <input
                              id="avatar-upload"
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                            {registerAvatar.startsWith("data:image") && (
                              <div className="absolute -top-1 -right-1 size-3.5 rounded-full bg-[#075618] border border-white flex items-center justify-center text-white">
                                <Check className="size-2 stroke-[4]" />
                              </div>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Full Name input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#054E15]">
                          Nome Completo
                        </label>
                        <div className={`relative flex items-center h-[54px] xl:h-[58px] bg-white/90 border ${nameError ? 'border-red-500 ring-1 ring-red-500/20' : 'border-[#65A630]/40 focus-within:border-[#075618] focus-within:ring-2 focus-within:ring-[#075618]/20'} rounded-[12px] transition-all duration-300 shadow-xs`}>
                          <div className="absolute left-4 text-[#075618]">
                            <User size={18} />
                          </div>
                          <input
                            type="text"
                            placeholder="Digite seu nome completo"
                            value={registerName}
                            onChange={(e) => { setRegisterName(e.target.value); setNameError(null); }}
                            className="w-full h-full pl-11 pr-4 bg-transparent text-slate-800 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none font-bold"
                          />
                        </div>
                        {nameError && (
                          <span className="text-red-600 text-[11px] pl-1 font-bold block mt-0.5">
                            {nameError}
                          </span>
                        )}
                      </div>

                      {/* Button Step 1 */}
                      <button
                        type="button"
                        onClick={handleNextRegisterStep}
                        className="w-full h-[54px] xl:h-[58px] bg-gradient-to-r from-[#075618] to-[#65A630] text-white font-semibold rounded-[12px] shadow-md shadow-[#075618]/20 hover:-translate-y-0.5 active:translate-y-0 hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <span>Avançar</span>
                        <ArrowRight size={16} />
                      </button>

                      {/* Back to Login link */}
                      <div className="text-center pt-1">
                        <p className="text-xs text-slate-650 font-bold">
                          Já possui uma conta?{" "}
                          <button
                            type="button"
                            onClick={() => setMode("login")}
                            className="text-[#075618] hover:text-[#65A630] hover:underline font-extrabold transition-all focus:outline-none"
                          >
                            Entrar
                          </button>
                        </p>
                      </div>

                    </div>
                  ) : (
                    /* REGISTRATION STEP 2: Credentials */
                    <form onSubmit={handleRegisterSubmit} className="space-y-4">
                      
                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#054E15]">
                          E-mail institucional
                        </label>
                        <div className={`relative flex items-center h-[54px] xl:h-[58px] bg-white/90 border ${registerEmailError ? 'border-red-500 ring-1 ring-red-500/20' : 'border-[#65A630]/40 focus-within:border-[#075618] focus-within:ring-2 focus-within:ring-[#075618]/20'} rounded-[12px] transition-all duration-300 shadow-xs`}>
                          <div className="absolute left-4 text-[#075618]">
                            <Mail size={18} />
                          </div>
                          <input
                            type="text"
                            placeholder="seu.nome@labcedro.com.br"
                            value={registerEmail}
                            onChange={(e) => { setRegisterEmail(e.target.value); setRegisterEmailError(null); }}
                            className="w-full h-full pl-11 pr-4 bg-transparent text-slate-800 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none font-bold"
                          />
                        </div>
                        {registerEmailError && (
                          <span className="text-red-600 text-[11px] pl-1 font-bold block mt-0.5">
                            {registerEmailError}
                          </span>
                        )}
                      </div>

                      {/* Password input */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#054E15]">
                          Crie sua senha
                        </label>
                        <div className={`relative flex items-center h-[54px] xl:h-[58px] bg-white/90 border ${registerPasswordError ? 'border-red-500 ring-1 ring-red-500/20' : 'border-[#65A630]/40 focus-within:border-[#075618] focus-within:ring-2 focus-within:ring-[#075618]/20'} rounded-[12px] transition-all duration-300 shadow-xs`}>
                          <div className="absolute left-4 text-[#075618]">
                            <Lock size={18} />
                          </div>
                          <input
                            type={showRegisterPassword ? "text" : "password"}
                            placeholder="Mínimo de 5 caracteres"
                            value={registerPassword}
                            onChange={(e) => { setRegisterPassword(e.target.value); setRegisterPasswordError(null); }}
                            className="w-full h-full pl-11 pr-11 bg-transparent text-slate-800 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none font-bold"
                          />
                          <button
                            type="button"
                            onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                            className="absolute right-4 text-slate-500 hover:text-[#075618] transition-colors focus:outline-none"
                          >
                            {showRegisterPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                        {registerPasswordError && (
                          <span className="text-red-600 text-[11px] pl-1 font-bold block mt-0.5">
                            {registerPasswordError}
                          </span>
                        )}
                      </div>

                      {/* Action buttons Step 2 */}
                      <div className="flex flex-col gap-3 pt-1">
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full h-[54px] xl:h-[58px] bg-gradient-to-r from-[#075618] to-[#65A630] text-white font-semibold rounded-[12px] shadow-md shadow-[#075618]/20 hover:-translate-y-0.5 active:translate-y-0 hover:brightness-110 transition-all duration-300 flex items-center justify-center disabled:opacity-75"
                        >
                          {loading ? (
                            <div className="flex items-center gap-2">
                              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                              </svg>
                              <span>Criando conta...</span>
                            </div>
                          ) : (
                            <span>Criar Conta</span>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setRegisterStep(1)}
                          className="w-full h-[48px] border border-[#075618]/25 text-slate-700 hover:text-[#075618] hover:bg-[#075618]/5 font-bold rounded-[12px] transition-all flex items-center justify-center gap-1 focus:outline-none text-xs"
                        >
                          <ArrowLeft size={14} />
                          <span>Voltar para Identificação</span>
                        </button>
                      </div>

                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>

      </motion.div>

      {/* -------------------------------------------------------------
          SUPPORT DIALOGS AND MODAL POPUPS
          ------------------------------------------------------------- */}
      <AnimatePresence>
        {(isForgotOpen || isNitOpen) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white border border-[#075618]/20 rounded-[20px] p-6 max-w-[420px] w-full text-left shadow-2xl relative"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="size-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0">
                  <ShieldAlert className="size-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#075618]">
                    {isForgotOpen ? "Recuperação de Senha" : "Solicitar Acesso"}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold">Instruções do Sistema Vector</p>
                </div>
              </div>

              {isForgotOpen ? (
                <p className="text-sm text-slate-700 mb-6 leading-relaxed font-medium">
                  Para recuperar ou redefinir suas credenciais corporativas, fale com o suporte ou ramal do NIT enviando um e-mail para <strong className="text-[#F5B82E] font-bold">suporte@labcedro.com.br</strong>.
                </p>
              ) : (
                <p className="text-sm text-slate-700 mb-6 leading-relaxed font-medium">
                  Para solicitar acesso ao sistema Vector, entre em contato com o Núcleo de Inovação Tecnológica (NIT) através do e-mail oficial: <strong className="text-[#075618] font-bold">nit@labcedro.com.br</strong> ou ramal corporativo do laboratório.
                </p>
              )}
              
              <button
                onClick={() => { setIsForgotOpen(false); setIsNitOpen(false); }}
                className="w-full py-3 bg-gradient-to-r from-[#075618] to-[#65A630] text-white font-semibold rounded-[10px] hover:brightness-110 active:scale-[0.985] transition-all text-xs uppercase tracking-wider"
              >
                Fechar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
