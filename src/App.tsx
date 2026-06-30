import React, { useState, useEffect, useRef } from "react";
import { CultSymbol } from "./components/CultSymbol";
import { 
  Shield, 
  Activity, 
  Dna, 
  Droplet, 
  Clock, 
  Lock, 
  Unlock, 
  Users, 
  CheckCircle, 
  AlertTriangle, 
  Volume2, 
  VolumeX, 
  Calendar, 
  Eye, 
  FileText,
  UserCheck,
  BookOpen,
  Mail,
  Flame,
  FileCode,
  Compass
} from "lucide-react";

// Types
interface BlogPost {
  date: string;
  author: string;
  title: string;
  clinicalTitle: string;
  sectText: string;
  clinicalText: string;
  ritualSign: string;
}

interface GuestBookEntry {
  alias: string;
  location: string;
  date: string;
  comment: string;
  clinicalComment: string;
  status: string;
}

// Year 2000 Hit Counter renderer
const renderRetroCounter = (num: number, length = 7) => {
  const paddedStr = String(num).padStart(length, '0');
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '2px', marginTop: '6px' }}>
      {paddedStr.split('').map((char, idx) => (
        <span key={idx} className="retro-counter-digit">
          {char}
        </span>
      ))}
    </div>
  );
};

export default function App() {
  const [isVeilLifted, setIsVeilLifted] = useState<boolean>(true); // Starts in Sectarian mode for maximum creepy impact!
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [visitorCount, setVisitorCount] = useState<number>(318205);
  const [soulsReaped, setSoulsReaped] = useState<number>(1820);
  
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [usernameInput, setUsernameInput] = useState<string>("");
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");
  
  // Audio state & refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const humOsc1 = useRef<OscillatorNode | null>(null);
  const humOsc2 = useRef<OscillatorNode | null>(null);
  const humGain = useRef<GainNode | null>(null);
  const heartbeatTimer = useRef<NodeJS.Timeout | null>(null);

  // Biological quiz state
  const [activeCycleStep, setActiveCycleStep] = useState<number>(0);
  const [quizStep, setQuizStep] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [purityPercentage, setPurityPercentage] = useState<number>(0);
  const [webringStatus, setWebringStatus] = useState<string>("");
  const [activeNodeId, setActiveNodeId] = useState<string>("ConoSur");

  // Shoutbox State representing everyday lives of the faithful
  interface Shout {
    alias: string;
    node: string;
    time: string;
    text: string;
    clinicalText: string;
  }

  const [shouts, setShouts] = useState<Shout[]>([
    {
      alias: "Iniciado_Seba",
      node: "Andes",
      time: "06/30 09:12",
      text: "Aprobé odontología con distinción máxima en Santiago. La rutina de la universidad sigue normal. Nadie sospecha de mi rol el fin de semana.",
      clinicalText: "Evaluación académica satisfactoria. Desempeño regular sin anomalías biológicas detectadas."
    },
    {
      alias: "Dra_Cata_V",
      node: "Viena",
      time: "06/30 08:45",
      text: "Turno de urgencias en la clínica pediátrica completado. Mis colegas creen que soy una pediatra común. En secreto, resguardo el Altar.",
      clinicalText: "Guardia clínica rutinaria completada en la sucursal de asistencia pediátrica asociada."
    },
    {
      alias: "Tokyo_Dev",
      node: "Kioto",
      time: "06/30 05:22",
      text: "Subiendo cambios de código para el banco nacional de Japón. Trabajar como programador en Shibuya financia las expediciones.",
      clinicalText: "Mantenimiento del servidor de base de datos finalizado según las directrices operativas."
    },
    {
      alias: "SanguisStudent",
      node: "Londres",
      time: "06/29 19:15",
      text: "Terminando mi ensayo de química orgánica en la biblioteca. Mi profesor elogió mi teoría... pensó que era simple ciencia ficción.",
      clinicalText: "Presentación del marco teórico sobre mitigación epigenética en el seminario de bioquímica."
    },
    {
      alias: "Custodio_Diego",
      node: "Andes",
      time: "06/29 14:02",
      text: "Trabajo ordinario de oficina de 9 a 6 de lunes a viernes en Las Condes. Mis fines de semana pertenecen al Codex de 1820.",
      clinicalText: "Actividades administrativas corporativas estándar bajo el amparo del fideicomiso legal."
    }
  ]);

  const [shoutUser, setShoutUser] = useState<string>("");
  const [shoutText, setShoutText] = useState<string>("");

  const handleAddShout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shoutUser.trim() || !shoutText.trim()) return;
    const newShout: Shout = {
      alias: shoutUser.trim().substring(0, 15),
      node: activeNodeId === "ConoSur" ? "Andes" : activeNodeId === "Viena" ? "Viena" : activeNodeId === "Londres" ? "Londres" : "Kioto",
      time: new Date().toLocaleDateString('es-ES', { month: '2-digit', day: '2-digit' }) + " " + new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false }),
      text: shoutText.trim().substring(0, 120),
      clinicalText: "Mensaje de monitoreo voluntario de " + shoutUser.trim().substring(0, 15) + ": " + shoutText.trim().substring(0, 100)
    };
    setShouts([newShout, ...shouts]);
    setShoutText("");
    playTone(450, 0.15);
  };

  // Photos Gallery State representing DeviantArt-style year 2000 file list
  interface ArchivePhoto {
    id: string;
    filename: string;
    clinicalFilename: string;
    title: string;
    clinicalTitle: string;
    location: string;
    date: string;
    author: string;
    downloads: string;
    size: string;
    resolution: string;
    asepsia: string;
    tecnica: string;
    status: string;
    description: string;
    clinicalDescription: string;
    src: string;
    alt: string;
  }

  const archivePhotos: ArchivePhoto[] = [
    {
      id: "photo-01",
      filename: "grupo_iniciados_1993.jpg", // Tu foto del grupo en el laboratorio
      clinicalFilename: "LAB_RECRUIT_1993.jpg",
      title: "Iniciados en el Laboratorio Central",
      clinicalTitle: "Inducción Estándar de Personal de Laboratorio",
      location: "Santiago, Chile (Nodo Andes)",
      date: "11-11-1993 14:20:00",
      author: "Censor_Andes",
      downloads: "318",
      size: "115 kb",
      resolution: "1024x768",
      asepsia: "A",
      tecnica: "B+",
      status: "A-",
      description: "Estudiantes e iniciados de la red de custodia posando en el laboratorio central. Se observa el sello naranja de la cámara original fechado el 11 de noviembre de 1993. Llevan una vida académica ordinaria de pregrado mientras custodian en secreto las Actas.",
      clinicalDescription: "Personal técnico de pregrado en inducción estándar dentro del laboratorio central de análisis de polimorfismos. Registro de control de personal y bioseguridad de rutina.",
      src: "https://live.staticflickr.com/8572/16630569225_7f3ea530f8_b.jpg",
      alt: "Iniciados en el laboratorio central, 1993"
    },
    {
      id: "photo-02",
      filename: "confinamiento_viena_2000.jpg", // Tu foto del pasillo clínico pálido
      clinicalFilename: "CLINIC_SEC_D.jpg",
      title: "Ala de Confinamiento del Elegido (Viena)",
      clinicalTitle: "Sala de Aislamiento Post-Viral Estéril",
      location: "Viena, Austria (Nodo Europa Central)",
      date: "24-05-2000 03:14:22",
      author: "Custodio_Alpha",
      downloads: "142",
      size: "88 kb",
      resolution: "640x480",
      asepsia: "A+",
      tecnica: "A",
      status: "Estable",
      description: "Ala de confinamiento hermético en el Nodo de Viena. Aquí se mantiene el aislamiento total del Elegido durante su ciclo de desarrollo biológico. No se permite el ingreso de influencias externas ni personal no iniciado.",
      clinicalDescription: "Pasillo de acceso restringido a las salas de incubación estéril y cultivo celular de alta complejidad. Monitoreo automatizado las 24 horas.",
      src: "https://i.pinimg.com/736x/e3/84/be/e384be151e39b845ca23e8986792547f.jpg",
      alt: "Instalaciones del Nodo de Custodia"
    },
    {
      id: "photo-03",
      filename: "caliz_reconstituyente_2008.jpg", // Tu foto de los tubos y la caja roja de Propper Trophy
      clinicalFilename: "SANG_PRIM_08.jpg",
      title: "Muestras de Sangre Primigenia",
      clinicalTitle: "Kit de Control y Estandarización Hematológica",
      location: "Londres, Reino Unido (Nodo Anglo-Atlántico)",
      date: "29-02-2008 00:01:15",
      author: "Progenitor_08",
      downloads: "512",
      size: "94 kb",
      resolution: "800x600",
      asepsia: "Máxima",
      tecnica: "A+",
      status: "Purificado",
      description: "Muestras extraídas de la Sangre Primigenia tomadas inmediatamente después del nacimiento bisiesto confirmado de la Elegida. Almacenadas en contenedores herméticos Propper para el análisis de pureza del linaje.",
      clinicalDescription: "Kit de dilución de glóbulos blancos y pipetas Thoma para la estandarización de muestras de control hematológico exclusivo de la Fundación.",
      src: "https://sam.marknetalliance.com/images/lot/2174/21745003.jpg",
      alt: "Instrumental de análisis de la Sangre Primigenia"
    },
    {
      id: "photo-04",
      filename: "sala_control_analogo_1998.jpg", // Tu sala de control soviética retro
      clinicalFilename: "GLOBAL_CORE_ANALOG.jpg",
      title: "Centro de Monitoreo Analógico de Nodos",
      clinicalTitle: "Tablero de Supervisión y Automatización Global",
      location: "Moscú (Sub-nodo Eurasia)",
      date: "15-08-1998 18:45:10",
      author: "Operador_01",
      downloads: "722",
      size: "210 kb",
      resolution: "1280x960",
      asepsia: "B",
      tecnica: "A++",
      status: "Activo",
      description: "Centro de monitoreo analógico de los Nodos Mundiales. Desde aquí se rastrean los ciclos de las parejas reproductivas fértiles en todo el mundo y se calculan las proyecciones para los próximos años bisiestos.",
      clinicalDescription: "Sala de control central y tableros de automatización para la supervisión de las redes eléctricas e hidráulicas de las plantas de almacenamiento biológico.",
      src: "https://preview.redd.it/a-vintage-soviet-era-control-room-filled-with-large-buttons-v0-swcfxrvg7rx21.jpg?width=640&crop=smart&auto=webp&s=90e66adac1519f688b3362b22c471d4c8e8622da",
      alt: "Monitoreo internacional de los Nodos del Culto"
    }
  ];

  const [selectedPhoto, setSelectedPhoto] = useState<ArchivePhoto | null>(null);

  // Custody Nodes for global network scope
  const custodyNodes = [
    {
      id: "ConoSur",
      name: "Nodo Cono Sur (Andes)",
      location: "Sanatorio de Altura (Ubicación Desconocida)",
      status: "ESTABLE // VÍNCULO ACTIVO",
      frequency: 440,
      clinicalDetails: "Socio-fideicomiso genético de dinastías del extremo sur. Custodia del espécimen #44 en sanatorio de altura sellado.",
      sectText: "La rama de los Andes resguarda el Manuscrito Fundacional Austral bajo el voto de custodia perpetua desde la unificación transatlántica de 1820."
    },
    {
      id: "Viena",
      name: "Nodo Europa Central (Viena)",
      location: "Sanatorio de los Alpes Orientales",
      status: "SINCRO_SIDERAL // OPERATIVO",
      frequency: 480,
      clinicalDetails: "Aislamiento hematológico de linajes de la aristocracia continental. Criopreservación de suero primigenio bajo estrictas pautas de asepsia.",
      sectText: "La sede alpina vigila las uniones bisiestas en la capilla subterránea de Viena. El cáliz heráldico original permanece bajo estricto celo."
    },
    {
      id: "Londres",
      name: "Nodo Anglo-Atlántico (Londres)",
      location: "Archivo Victoriano de Niebla",
      status: "ADVERTENCIA // EPIGENÉTICA",
      frequency: 520,
      clinicalDetails: "Monitoreo sistemático de polimorfismos en dinastías de la City londinense. Extracción de suero en sanatorios victorianos discretos.",
      sectText: "Los guardianes del estuario custodian el diario del Censor de 1820 que describe la travesía marina que unificó las Actas del Linaje."
    },
    {
      id: "Kioto",
      name: "Nodo Asia-Pacífico (Kioto)",
      location: "Pabellón Hermético de Bambú",
      status: "ESTABLE // RECONSTITUIDO",
      frequency: 580,
      clinicalDetails: "Coordinación celular del reloj sideral de dinastías imperiales aisladas. Supresión epigenética por vía herbolaria y asepsia total.",
      sectText: "El templo del silencio mantiene al Elegido oriental en reclusión absoluta de 20 años antes de la comunión suprema de su esencia."
    }
  ];

  // New Guestbook form state
  const [guestAlias, setGuestAlias] = useState<string>("");
  const [guestComment, setGuestComment] = useState<string>("");
  const [guestBook, setGuestBook] = useState<GuestBookEntry[]>([
    {
      alias: "Hermano_G_Andes",
      location: "Sede de los Andes (Desconocido)",
      date: "2026-06-25",
      comment: "He descendido al santuario sellado en la cordillera, donde se resguarda el Codex de 1820. El pulso late con fuerza transoceánica. La fe en el Linaje está intacta.",
      clinicalComment: "Evolución genética estable bajo protocolos de aislamiento de altura.",
      status: "VÍNCULO CONSANGUÍNEO"
    },
    {
      alias: "Progenitor_Viena",
      location: "Nodo Europa Central",
      date: "2026-06-21",
      comment: "Consagrar a mi primogénito al Altar Sanguis es un honor dinástico. Los médicos en el sanatorio alpino han aislado su esencia de toda impureza ambiental. Invitamos a las familias de abolengo de cada nodo a someterse al ciclo sideral.",
      clinicalComment: "Aislamiento hematológico y cognitivo del espécimen #44 realizado de forma óptima.",
      status: "CUSTODIO ACTIVO"
    },
    {
      alias: "Buscador_de_Esencia",
      location: "Nodo Anglo-Atlántico",
      date: "2026-06-18",
      comment: "Tras completar el examen de idoneidad, mi compatibilidad genómica global alcanzó el 88%. Ruego al consejo del laboratorio central admitir mis muestras biológicas en el archivo confidencial.",
      clinicalComment: "Postulante preseleccionado para el programa de custodia dinástica internacional.",
      status: "POSTULANTE APTO"
    }
  ]);

  // Blog posts describing the transition from clinical facade to raw gothic cult
  const blogPosts: BlogPost[] = [
    {
      date: "REGISTRO GLOBAL, SEPTIEMBRE DE 1820",
      author: "El Censor Primario / Redactor de las Actas del Linaje",
      title: "Vínculos Consanguíneos Globales: El Origen de la Red de 1820",
      clinicalTitle: "Boletín de Unificación Genómica: Interconexión Transoceánica de Sedes de Custodia",
      sectText: "Nadie sabe con precisión cuándo comenzó Novus Sanguis, pero el testimonio más sagrado de nuestra fe consolidada yace en el Registro de 1820, el año clave en que los primeros manuscritos escritos cruzaron los océanos en navíos mercantes británicos, tejiendo una red de custodia que conectó las ramas globales del culto (Andes, Viena, Londres, Kioto) que antes solo se comunicaban mediante frágiles relatos orales que luego fueron destruidos para resguardar el secreto. Mientras las naciones redactaban reglamentos constitucionales provisorios, la elite consanguínea de cada nodo sellaba las Actas del Linaje globales. Nuestra estirpe, hoy infiltrada en prestigiosas clínicas privadas y bufetes metropolitanos de todo el mundo, rechaza la mezcla con la gleba profana. Creer en el ciclo bisiesto es purificar el planeta.",
      clinicalText: "La red de la Fundación de Estudios Biológicos advierte sobre el alarmante declive epigenético provocado por la mezcla descontrolada de corrientes poblacionales. A través del aislamiento selectivo coordinado en nuestros nodos globales de custodia (Cono Sur, Europa Central, Anglo-Atlántico, Asia-Pacífico) desde el hito transoceánico de 1820, aseguramos a los herederos la mitigación de mutaciones y el blindaje celular bajo un estricto protocolo de confidencialidad internacional.",
      ritualSign: "☨ UNIFICACIÓN TRANSOCEÁNICA"
    },
    {
      date: "SINOPSIS REGIONAL, 28 DE JUNIO DE 2026",
      author: "Director de Custodia Biológica (Sedes de Control Sincrónico)",
      title: "El Heredero Consagrado: Veinte Años de Confinamiento Hermético",
      clinicalTitle: "Protocolo Clínico de Asepsia Sensorial y Preservación de Dinastías Familiares",
      sectText: "El Elegido ha cumplido 19 años de impecable encierro en nuestro templo subterráneo resguardado. Protegido por los médicos y cirujanos más selectos de nuestro círculo secreto, el joven jamás ha visto el aire contaminado de las ciudades ni ha interactuado con los no-iniciados. Su plasma es el más espeso y puro de la red. En el próximo bisiesto sideral, cuando cumpla 20, la elite de la logia asistirá a la Gran Ceremonia de Comunión para asimilar su esencia divina. Asegurad vuestro linaje; presentad vuestros hijos al templo.",
      clinicalText: "El programa de aislamiento post-natal en nuestras sedes afiliadas restringe toda exposure epigenética no catalogada. El control riguroso de estímulos visuales, auditivos y nutricionales en el espécimen #44 previene la expresión de genes de estrés inflamatorio, manteniendo el tejido hematopoyético en un estado regenerativo óptimo.",
      ritualSign: "🩸 CÁLIZ RECONSTITUYENTE"
    },
    {
      date: "SEDES DE CONTROL, 14 DE MARZO DE 2026",
      author: "Secretaría de Actas del Linaje / Abogados de la Fundación Global",
      title: "De la Exclusión Dinástica: El Peligro de las Uniones Exógenas",
      clinicalTitle: "Informe de Incompatibilidad Sociogénica y Disolución de Fideicomisos Genéticos",
      sectText: "La aristocracia y los académicos de Novus Sanguis no admitirán desvíos. Quien se atreva a formar lazos afectivos o procrear con corrientes profanas fuera del censo bisiesto de la logia perderá todo derecho sucesorio y será exiliado irrevocablemente del Libro de la Esencia. Invitamos a los Progenitores de cada nodo a mantener el hermetismo y la tradición señorial de 1820. Vuestra sangre es el único patrimonio real.",
      clinicalText: "Los asesores jurídicos de nuestra Fundación de Estudios Biológicos confirman que las uniones con individuos externos a las dinastías registradas conllevan la disolución inmediata del fideicomiso genético familiar y la revocación de la cobertura de preservación celular criogénica.",
      ritualSign: "🔑 EXCLUSIÓN IRREVOCABLE"
    }
  ];

  // Audio System - Ancient Web Synth
  const initAudio = () => {
    try {
      if (!audioContextRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioContextRef.current = new AudioContextClass();
      }
      
      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Low creepy heartbeat-generating oscillators
      if (!humOsc1.current) {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(55, ctx.currentTime); // Deep drone

        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(110.4, ctx.currentTime); // Eerie overtone

        gainNode.gain.setValueAtTime(isVeilLifted ? 0.08 : 0.04, ctx.currentTime);

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc1.start();
        osc2.start();

        humOsc1.current = osc1;
        humOsc2.current = osc2;
        humGain.current = gainNode;
      }

      setAudioEnabled(true);
      playTone(666, 0.2); // Creepy welcome tone
      startHeartbeat();
    } catch (e) {
      console.warn("Audio blocked or not supported", e);
    }
  };

  const stopAudio = () => {
    if (heartbeatTimer.current) {
      clearInterval(heartbeatTimer.current);
      heartbeatTimer.current = null;
    }
    if (humOsc1.current) {
      try { humOsc1.current.stop(); } catch (e) {}
      humOsc1.current = null;
    }
    if (humOsc2.current) {
      try { humOsc2.current.stop(); } catch (e) {}
      humOsc2.current = null;
    }
    setAudioEnabled(false);
  };

  const playTone = (freq = 400, duration = 0.15) => {
    if (!audioEnabled || !audioContextRef.current) return;
    try {
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = isVeilLifted ? "sawtooth" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  };

  const playPulse = (type: "lub" | "dub") => {
    if (!audioEnabled || !audioContextRef.current) return;
    try {
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      const freq = type === "lub" ? 54 : 60;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.18);
      
      gain.gain.setValueAtTime(isVeilLifted ? 0.3 : 0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } catch (e) {}
  };

  const startHeartbeat = () => {
    if (heartbeatTimer.current) {
      clearInterval(heartbeatTimer.current);
    }
    
    let isLub = true;
    const bpm = isVeilLifted ? 80 : 54;
    const interval = (60 / bpm) * 1000;
    
    heartbeatTimer.current = setInterval(() => {
      playPulse(isLub ? "lub" : "dub");
      isLub = !isLub;
    }, interval / 2);
  };

  useEffect(() => {
    if (audioEnabled) {
      startHeartbeat();
      if (humGain.current && audioContextRef.current) {
        humGain.current.gain.setValueAtTime(isVeilLifted ? 0.08 : 0.04, audioContextRef.current.currentTime);
      }
    }
    
    // Simulate real-time web visits & sacrificial culls
    const counterInterval = setInterval(() => {
      setVisitorCount(prev => prev + 1);
      if (Math.random() > 0.8) {
        setSoulsReaped(prev => prev + 1);
      }
    }, 6000);
    return () => clearInterval(counterInterval);
  }, [isVeilLifted, audioEnabled]);

  const handleToggleVeil = () => {
    const nextVeil = !isVeilLifted;
    setIsVeilLifted(nextVeil);
    if (!audioEnabled) {
      initAudio();
    } else {
      playTone(nextVeil ? 120 : 440, 0.35);
    }
  };

  const handleAnswer = (score: number) => {
    const updated = [...answers, score];
    setAnswers(updated);
    playTone(450 + score * 10, 0.1);
    
    if (quizStep < questions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      const sum = updated.reduce((a, b) => a + b, 0);
      const totalScore = Math.max(0, Math.min(100, sum));
      setPurityPercentage(totalScore);
      setQuizCompleted(true);
      playTone(totalScore >= 65 ? 220 : 130, 0.6);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setAnswers([]);
    setQuizCompleted(false);
    setPurityPercentage(0);
    playTone(330, 0.15);
  };

  const handleAddGuestbook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestAlias.trim() || !guestComment.trim()) return;

    const newEntry: GuestBookEntry = {
      alias: guestAlias.substring(0, 30),
      location: "Desconocida / Nodo Parroquial",
      date: new Date().toISOString().split('T')[0],
      comment: guestComment.substring(0, 200),
      clinicalComment: "Diagnóstico voluntario registrado bajo protocolo de confidencialidad temporal.",
      status: purityPercentage >= 65 ? "POSTULANTE APTO" : "DESCONOCIDO"
    };

    setGuestBook([newEntry, ...guestBook]);
    setGuestAlias("");
    setGuestComment("");
    playTone(800, 0.25);
  };

  const renderShoutbox = () => {
    return (
      <table width="100%" cellSpacing="0" cellPadding="4" className="winamp-player" style={{ marginBottom: '15px', fontFamily: 'Courier New' }}>
        <thead>
          <tr style={{ backgroundColor: isVeilLifted ? '#8B0000' : '#102a45', color: '#FFFFFF' }}>
            <td style={{ padding: '4px 6px', fontSize: '11px', fontWeight: 'bold' }}>
              <span>💬 {isVeilLifted ? "CAJA DE GRITOS (SHOUTBOX)" : "CANAL DE REPORTE DIARIO DE INICIADOS"}</span>
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: '6px', backgroundColor: '#000000' }}>
              <div style={{ fontSize: '10px', color: '#888888', marginBottom: '6px', lineHeight: '1.3' }}>
                {isVeilLifted 
                  ? "Canal encriptado. Los fieles reportan su vida cotidiana para eludir sospechas seculares:" 
                  : "Registro voluntario de reporte clínico y rutina diaria de los miembros de la red:"}
              </div>
              
              {/* Shoutbox list */}
              <div style={{ height: '150px', overflowY: 'auto', border: '1px solid #333', backgroundColor: '#050505', padding: '6px', marginBottom: '8px' }}>
                {shouts.map((shout, idx) => (
                  <div key={idx} style={{ borderBottom: '1px dashed #222', paddingBottom: '5px', marginBottom: '5px', fontSize: '11px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: isVeilLifted ? '#FF9999' : '#00FF00', fontWeight: 'bold' }}>
                      <span>{shout.alias} <font color="#666">({shout.node})</font></span>
                      <span style={{ fontSize: '9px', color: '#555', fontWeight: 'normal' }}>{shout.time}</span>
                    </div>
                    <p style={{ color: '#CCCCCC', marginTop: '2px', lineHeight: '1.3', fontStyle: 'italic' }}>
                      "{isVeilLifted ? shout.text : shout.clinicalText}"
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick submit form */}
              <form onSubmit={handleAddShout}>
                <table width="100%" cellSpacing="0" cellPadding="1">
                  <tbody>
                    <tr>
                      <td style={{ paddingBottom: '3px' }}>
                        <input 
                          type="text" 
                          value={shoutUser}
                          onChange={(e) => setShoutUser(e.target.value)}
                          placeholder="Alias / Código (ej: Iniciado_Seba)"
                          className="retro-input"
                          style={{ fontSize: '10px', padding: '2px 4px', height: '22px' }}
                          required
                        />
                      </td>
                    </tr>
                    <tr valign="middle">
                      <td style={{ display: 'flex', gap: '4px' }}>
                        <input 
                          type="text" 
                          value={shoutText}
                          onChange={(e) => setShoutText(e.target.value)}
                          placeholder={isVeilLifted ? "Grita sobre tu rutina..." : "Reportar estado..."}
                          className="retro-input"
                          style={{ fontSize: '10px', padding: '2px 4px', height: '22px', flex: 1 }}
                          required
                        />
                        <button 
                          type="submit" 
                          className="retro-button"
                          style={{ fontSize: '9px', padding: '0px 8px', height: '22px' }}
                        >
                          GRITAR
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </form>
            </td>
          </tr>
        </tbody>
      </table>
    );
  };

  // Questions for the diagnostic questionnaire
  const questions = [
    {
      text: "¿Nació usted rigurosamente bajo el amparo de un año bisiesto legítimo, conforme a las Actas del Linaje de 1820?",
      options: [
        { text: "Sí (ej: 1980, 1984, 1988, 1992, 1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024)", score: 40, subtext: "Cumple la condición crono-sideral establecida en las Actas de 1820." },
        { text: "No, pero nací un año antes o un año después de un bisiesto", score: 15, subtext: "Sincronía cronológica debilitada pero purificable en nuestros centros." },
        { text: "No, mi nacimiento está totalmente fuera del ciclo de 4 años", score: 0, subtext: "Desalineamiento biológico y exclusión heráldica del linaje." }
      ]
    },
    {
      text: "¿Cuál es la pureza consanguínea de su linaje en la red de custodias?",
      options: [
        { text: "Uniones estrictas de estirpe cerrada (vínculos directos de familias fundadoras)", score: 30, subtext: "Fidelidad total al código sanguíneo original de la Fundación." },
        { text: "Cruce limitado con distinguidas familias registradas bajo el censo del templo", score: 15, subtext: "Exposición restringida bajo supervisión del consorcio clínico de la logia." },
        { text: "Apareamientos libres con la masa secular metropolitana", score: 0, subtext: "Pérdida de la alcurnia de estirpe y degradación molecular irreparable." }
      ]
    },
    {
      text: "¿Mantiene usted compromisos afectivos mundanos que obstaculicen su consagración al Altar Sanguis?",
      options: [
        { text: "Ninguno. Mi obediencia pertenece enteramente a los designios de la Sangre Primigenia", score: 20, subtext: "Aptitud ideal para el aislamiento absoluto en las sedes reservadas." },
        { text: "Pocos. Sentimientos seculares dominables mediante la disciplina de la logia", score: 10, subtext: "Bajo control condicional en los nodos de la Fundación." },
        { text: "Muchos. Apegos, afectos y libre albedrío inquebrantables", score: -10, subtext: "Infiltrado mundano inapto para el fideicomiso genético del linaje." }
      ]
    },
    {
      text: "¿Asumiría el honor de ser Progenitor Custodio, entregando un hijo bisiesto a nuestra Fundación de Estudios Biológicos?",
      options: [
        { text: "Sí, asumo con honor el voto de custodia perpetua en las clínicas autorizadas", score: 10, subtext: "Voto supremo de entrega del linaje para la comunión de la elite." },
        { text: "Sólo si se me otorga representación de alto rango en el directorio legal", score: 5, subtext: "Aspiración de estatus e influencia patricia." },
        { text: "No, considero indispensable criar bajo el libre albedrío profano", score: -20, subtext: "Exclusión hereditaria inmediata y descalificación del linaje." }
      ]
    }
  ];


  if (!isLoggedIn) {
    return (
      <div className={isVeilLifted ? "sectarian-mode" : "clinical-mode"} style={{ minHeight: '100vh', paddingBottom: '40px' }}>
        {/* RETRO SCANLINE GLASS OVERLAY */}
        <div className="crt-overlay" />

        {/* FIXED WEB 1.0 UTILITY HEADER */}
        <table width="100%" cellSpacing="0" cellPadding="4" style={{ backgroundColor: '#000000', borderBottom: isVeilLifted ? '2px solid #8B0000' : '2px solid #00FF00', position: 'sticky', top: 0, zIndex: 100 }}>
          <tbody>
            <tr>
              <td align="left" style={{ paddingLeft: '15px' }}>
                <font face="Courier New" size="2">
                  <strong style={{ color: isVeilLifted ? '#FF0000' : '#00FF00' }}>
                    {isVeilLifted ? "☨ NOVUS_SANGUIS_GLOBAL_SECURE_NET_v1.02" : "☤ SANGUIS_GLOBAL_ESTUDIOS_BIOLOGICOS"}
                  </strong>
                </font>
                <span style={{ marginLeft: '15px', fontSize: '9px', color: '#888888', fontFamily: 'Courier New' }} className="hidden md:inline">
                  Status: <span className="blink" style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>NODE CONNECTION ESTABLISHED // ENCRYPTED GATEWAY v1.02</span>
                </span>
              </td>
              <td align="right" style={{ paddingRight: '15px' }}>
                <table cellSpacing="0" cellPadding="0" style={{ display: 'inline-block' }}>
                  <tbody>
                    <tr>
                      <td style={{ paddingRight: '15px' }}>
                        <font face="Courier New" size="1" color="#888888">
                          ESTADO: <span className="blink" style={{ color: isVeilLifted ? '#FF0000' : '#00FF00', fontWeight: 'bold' }}>{isVeilLifted ? "BLOQUEADO // RED GLOBAL" : "INTRANET RESTRINGIDA"}</span>
                        </font>
                      </td>
                      <td>
                        <button 
                          onClick={audioEnabled ? stopAudio : initAudio}
                          className="retro-button"
                          style={{ fontSize: '10px', padding: '2px 6px', marginRight: '10px' }}
                          title="Activar o desactivar sonido ambiental"
                        >
                          {audioEnabled ? "MUTEAR" : "AUDIO AMBIENTE"}
                        </button>
                        <button 
                          onClick={handleToggleVeil}
                          className="retro-button"
                          style={{ 
                            fontSize: '10px', 
                            padding: '2px 6px',
                            borderColor: isVeilLifted ? '#FF0000' : '#00FF00',
                            color: isVeilLifted ? '#FF3333' : '#00FF00'
                          }}
                        >
                          {isVeilLifted ? "ENMASCARAR PORTAL" : "QUITAR VELO CORP."}
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>

        {/* YEAR 2000 SCROLLING MARQUEE THREAT TICKER */}
        <div style={{ backgroundColor: '#000000', borderBottom: '1px solid #222' }}>
          <marquee scrollamount="3" direction="left" style={{ color: isVeilLifted ? '#FF3333' : '#00FF00', fontFamily: 'Courier New', fontSize: '11px', padding: '4px', display: 'block' }}>
            {isVeilLifted 
              ? "⚡ ADVERTENCIA DE SEGURIDAD: ACCESO EXCLUSIVO PARA LOS CUSTODIOS DE LAS ACTAS DEL LINAJE GLOBAL DE 1820 -- TODO INTENTO DE INTRUSIÓN SERÁ FILTRADO EN NUESTROS BUFETES Y CLÍNICAS REGISTRADAS ⚡"
              : "⚡ EXCLUSIVO PARA AFILIADOS DE LA FUNDACIÓN DE ESTUDIOS BIOLÓGICOS Y PRESERVACIÓN DEL LINAJE -- ACCESO BAJO ESTRICTO FIDEICOMISO CLÍNICO Y CONFIDENCIALIDAD ⚡"
            }
          </marquee>
        </div>

        {/* ARCHETYPE EXPLANATORY BAR WITH CAUTION STRIPES */}
        <div style={{ marginTop: '15px' }}>
          <div className={isVeilLifted ? "caution-stripes-red" : "caution-stripes-green"} />
          <table width="800" align="center" cellSpacing="0" cellPadding="6" style={{ marginTop: '5px', marginBottom: '5px', border: '1px dashed #444444', backgroundColor: '#030303' }}>
            <tbody>
              <tr>
                <td align="center">
                  <font face="Courier New" size="1" color="#777777">
                    <strong>[FUNDACIÓN DE ESTUDIOS BIOLÓGICOS - PORTAL DE ACCESO GLOBAL - ANNO 2000]</strong>
                  </font>
                </td>
              </tr>
            </tbody>
          </table>
          <div className={isVeilLifted ? "caution-stripes-red" : "caution-stripes-green"} />
        </div>

        {/* MASTER DOUBLE-COLUMN GATEWAY CONTAINER (800px) */}
        <table width="800" align="center" cellSpacing="0" cellPadding="0" style={{ marginTop: '25px', marginBottom: '15px' }}>
          <tbody>
            <tr>
              {/* LEFT COLUMN: MAIN LOGIN PANEL */}
              <td width="510" valign="top">
                <div className="web1-container" style={{ padding: '20px', minHeight: '430px' }}>
                  <table width="100%" cellSpacing="0" cellPadding="15" style={{ borderBottom: isVeilLifted ? '4px double #8B0000' : '4px double #00FF00', marginBottom: '15px' }}>
                    <tbody>
                      <tr>
                        <td align="center">
                          <div style={{ marginBottom: '15px' }}>
                            <div className="gothic-spin" style={{ display: 'inline-block' }}>
                              <CultSymbol 
                                size={76} 
                                color={isVeilLifted ? "#FF1111" : "#00FF00"} 
                              />
                            </div>
                          </div>
                          
                          {/* WORDART TITLES */}
                          <div style={{ marginBottom: '10px' }}>
                            <h1 className={isVeilLifted ? "wordart-sectarian" : "wordart-clinical"} style={{ margin: 0, fontSize: '26px' }}>
                              {isVeilLifted ? "ACTAS DEL LINAJE" : "ACCESO SANGUIS"}
                            </h1>
                          </div>

                          <font face="Courier New" size="2" color="#888888">
                            <span className="blink">
                              {isVeilLifted 
                                ? "« INGRESO DE SOCIOS ACCIONISTAS - VÍNCULO PATRICIO »" 
                                : "« ACCESO CLÍNICO RESERVADO — CUSTODIOS DE LA REPÚBLICA »"}
                            </span>
                          </font>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (usernameInput === "Custodio_Primigenio" && passwordInput === "2908") {
                      setIsLoggedIn(true);
                      setLoginError("");
                      if (!audioEnabled) {
                        initAudio();
                      } else {
                        playTone(800, 0.4);
                      }
                    } else {
                      setLoginError(isVeilLifted ? "EL LINAJE REPUBLICANO RECHAZA ESTAS CREDENCIALES EXÓGENAS." : "CREDENCIALES INCORRECTAS. ACCESO DENEGADO POR LA FUNDACIÓN.");
                      if (audioEnabled) {
                        playTone(130, 0.6);
                      }
                    }
                  }}>
                    <table width="100%" cellSpacing="0" cellPadding="6" style={{ borderCollapse: 'collapse' }}>
                      <tbody>
                        <tr>
                          <td>
                            <font face="Courier New" size="2" color="#AAAAAA">
                              <strong>CÓDIGO DE CUSTODIO / USUARIO:</strong>
                            </font>
                            <input 
                              type="text" 
                              className="retro-input" 
                              style={{ marginTop: '5px', width: '100%', padding: '6px', backgroundColor: '#000000', color: isVeilLifted ? '#FF0000' : '#00FF00', border: isVeilLifted ? '1px solid #8B0000' : '1px solid #00FF00', fontFamily: 'Courier New' }}
                              value={usernameInput}
                              onChange={(e) => setUsernameInput(e.target.value)}
                              placeholder="ej: Custodio_Primigenio"
                              required
                            />
                          </td>
                        </tr>
                        <tr>
                          <td style={{ paddingTop: '10px' }}>
                            <font face="Courier New" size="2" color="#AAAAAA">
                              <strong>LLAVE PRIVADA / CONTRASEÑA:</strong>
                            </font>
                            <input 
                              type="password" 
                              className="retro-input" 
                              style={{ marginTop: '5px', width: '100%', padding: '6px', backgroundColor: '#000000', color: isVeilLifted ? '#FF0000' : '#00FF00', border: isVeilLifted ? '1px solid #8B0000' : '1px solid #00FF00', fontFamily: 'Courier New' }}
                              value={passwordInput}
                              onChange={(e) => setPasswordInput(e.target.value)}
                              placeholder="••••"
                              required
                            />
                          </td>
                        </tr>
                        {loginError && (
                          <tr>
                            <td style={{ paddingTop: '15px' }}>
                              <font face="Courier New" size="2" color="#FF3333">
                                <span className="blink">⚠️ {loginError}</span>
                              </font>
                            </td>
                          </tr>
                        )}
                        <tr>
                          <td align="center" style={{ paddingTop: '20px' }}>
                            <button 
                              type="submit"
                              className="retro-button"
                              style={{ 
                                width: '100%', 
                                padding: '8px 12px', 
                                fontSize: '14px', 
                                fontWeight: 'bold', 
                                cursor: 'pointer',
                                borderColor: isVeilLifted ? '#FF0000' : '#00FF00',
                                color: isVeilLifted ? '#FF3333' : '#00FF00'
                              }}
                            >
                              {isVeilLifted ? "VALIDAR VÍNCULO CONSANGUÍNEO" : "INGRESAR AL SISTEMA DE PRESERVACIÓN GLOBAL"}
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </form>

                  <div style={{ marginTop: '20px', borderTop: '1px solid #333', paddingTop: '15px', textAlign: 'center' }}>
                    <font face="Courier New" size="1" color="#555555">
                      VÍNCULOS CONSANGUÍNEOS DE LA RED — LOGIA GLOBAL, 1820.
                    </font>
                  </div>
                </div>
              </td>

              {/* SPACE GAP */}
              <td width="20"></td>

              {/* RIGHT COLUMN: SIDEBAR WIDGETS (HIT COUNTER & WINAMP PLAYER) */}
              <td width="270" valign="top">
                
                {/* HIT COUNTER BOX */}
                <table width="100%" cellSpacing="0" cellPadding="6" style={{ border: isVeilLifted ? '1px outset #8B0000' : '1px outset #00AA00', backgroundColor: '#000000', marginBottom: '15px' }}>
                  <tbody>
                    <tr>
                      <td align="center">
                        <font face="Courier New" size="1" color="#888888">
                          <strong>[ VISITANTES DE LA LOGIA ]</strong>
                        </font>
                        {renderRetroCounter(visitorCount, 8)}
                      </td>
                    </tr>
                    <tr>
                      <td align="center" style={{ paddingTop: '8px' }}>
                        <font face="Courier New" size="1" color="#888888">
                          <strong>[ ALMAS EN CUSTODIA ]</strong>
                        </font>
                        {renderRetroCounter(soulsReaped, 5)}
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* WINAMP PLAYER BOX */}
                <table width="100%" cellSpacing="0" cellPadding="4" className="winamp-player" style={{ marginBottom: '15px' }}>
                  <thead>
                    <tr style={{ backgroundColor: isVeilLifted ? '#8B0000' : '#005500', color: '#FFFFFF' }}>
                      <td colSpan={2} style={{ padding: '2px 6px', fontSize: '10px', fontWeight: 'bold' }}>
                        <span>🎚️ SANGUIS_WINAMP_v18.20</span>
                      </td>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={2} style={{ padding: '6px', backgroundColor: '#000000' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span className="blink" style={{ fontSize: '10px', color: isVeilLifted ? '#FF3333' : '#00FF00', fontWeight: 'bold' }}>
                            {audioEnabled ? "▶ ON AIR" : "■ STOPPED"}
                          </span>
                          <span style={{ fontSize: '10px', color: '#888888', fontFamily: 'Courier New' }}>
                            {audioEnabled ? "01:20" : "00:00"} / 03:33
                          </span>
                        </div>
                        <marquee scrollamount="2" style={{ fontSize: '9px', color: isVeilLifted ? '#FF9999' : '#99FF99', marginTop: '4px', backgroundColor: '#070707', padding: '2px', display: 'block' }}>
                          AMB_SANGUIS_HYMN_v1820.mid - Creepy Drones, Organic Pulsations & Dark Resonance (TRC-800 compatible)
                        </marquee>
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={2} style={{ backgroundColor: '#111111', padding: '4px', textAlign: 'center' }}>
                        <button 
                          onClick={audioEnabled ? stopAudio : initAudio}
                          className="retro-button"
                          style={{ fontSize: '9px', padding: '2px 8px', marginRight: '4px', fontWeight: 'bold' }}
                        >
                          {audioEnabled ? "PAUSE" : "PLAY"}
                        </button>
                        <button 
                          onClick={stopAudio}
                          className="retro-button"
                          style={{ fontSize: '9px', padding: '2px 8px', marginRight: '4px', fontWeight: 'bold' }}
                          disabled={!audioEnabled}
                        >
                          STOP
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontSize: '9px', color: '#666666', padding: '4px' }}>EQ</td>
                      <td align="right" style={{ padding: '4px' }}>
                        <div style={{ display: 'flex', gap: '2px', justifyContent: 'flex-end', height: '14px', alignItems: 'flex-end' }}>
                          <div className="eq-bar eq-bar-1" />
                          <div className="eq-bar eq-bar-2" />
                          <div className="eq-bar eq-bar-3" />
                          <div className="eq-bar eq-bar-4" />
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* DIAGNOSTIC PANEL */}
                <table width="100%" cellSpacing="0" cellPadding="6" style={{ border: '1px dashed #444', backgroundColor: '#030303', marginBottom: '15px' }}>
                  <tbody>
                    <tr>
                      <td>
                        <font face="Courier New" size="1" color="#888">
                          <strong>DIAGNÓSTICO DEL SISTEMA:</strong><br />
                          • ARCHIVO: COLONIAL_YUNGAY_1820<br />
                          • IP: ENCRIPTADA (AES-256)<br />
                          • RECEPTÁCULO: {isVeilLifted ? "PULSO_ACTIVO_🩸" : "ANÁLISIS_CLÍNICO_☣️"}<br />
                          • PROTOCOLO: HTML 4.01
                        </font>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* INTERACTIVE SHOUTBOX */}
                {renderShoutbox()}

              </td>
            </tr>
          </tbody>
        </table>

        {/* YEAR 2000 ACCESS DIAGNOSIS NOTE */}
        <table width="800" align="center" cellSpacing="0" cellPadding="6" style={{ border: '1px dashed #333', backgroundColor: '#050505', marginTop: '10px' }}>
          <tbody>
            <tr>
              <td>
                <font face="Courier New" size="1" color="#666666">
                  ADVERTENCIA: Todo intento de intrusión de personal exógeno ajeno a las familias registradas en las Actas Globales de 1820 será procesado de inmediato por el consejo internacional de la Fundación de Estudios Biológicos.
                </font>
              </td>
            </tr>
          </tbody>
        </table>

        {/* YEAR 2000 88x31 BADGES AT GATEWAY FOOTER */}
        <div style={{ marginTop: '25px', textAlign: 'center' }}>
          <font face="Courier New" size="1" color="#555" style={{ display: 'block', marginBottom: '8px' }}>
            OPTIMIZADO PARA PANTALLAS DE TRC @ 800x600 DE 16 BITS
          </font>
          <div className="badge-container">
            <div className={`retro-badge-8831 ${isVeilLifted ? "badge-sanguis-sect" : "badge-sanguis-clin"}`}>
              <span>SANGUIS</span>
              <strong>v.1820</strong>
            </div>
            <div className="retro-badge-8831 badge-blue">
              <span>NETSCAPE</span>
              <strong>NAVIGATOR</strong>
            </div>
            <div className="retro-badge-8831 badge-gold">
              <span>HTML 4.0</span>
              <strong>VALID</strong>
            </div>
            <div className="retro-badge-8831 badge-sanguis-sect">
              <span>NOTEPAD</span>
              <strong>MADE</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={isVeilLifted ? "sectarian-mode" : "clinical-mode"}>
      {/* RETRO SCANLINE GLASS OVERLAY */}
      <div className="crt-overlay" />

      {/* FIXED WEB 1.0 UTILITY HEADER */}
      <table width="100%" cellSpacing="0" cellPadding="4" style={{ backgroundColor: '#000000', borderBottom: isVeilLifted ? '2px solid #8B0000' : '2px solid #00FF00', position: 'sticky', top: 0, zIndex: 100 }}>
        <tbody>
          <tr>
            <td align="left" style={{ paddingLeft: '15px' }}>
              <font face="Courier New" size="2">
                <strong style={{ color: isVeilLifted ? '#FF0000' : '#00FF00' }}>
                  {isVeilLifted ? "☨ NOVUS_SANGUIS_GLOBAL_SECURE_NET_v1.02" : "☤ SANGUIS_GLOBAL_ESTUDIOS_BIOLOGICOS"}
                </strong>
              </font>
              <span style={{ marginLeft: '15px', fontSize: '9px', color: '#888888', fontFamily: 'Courier New' }} className="hidden md:inline">
                Status: <span className="blink" style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>NODE CONNECTION ESTABLISHED // ENCRYPTED GATEWAY v1.02</span>
              </span>
            </td>
            <td align="right" style={{ paddingRight: '15px' }}>
              <table cellSpacing="0" cellPadding="0" style={{ display: 'inline-block' }}>
                <tbody>
                  <tr>
                    <td style={{ paddingRight: '15px' }}>
                      <font face="Courier New" size="1" color="#888888">
                        PULSO: <span className="blink" style={{ color: isVeilLifted ? '#FF0000' : '#00FF00', fontWeight: 'bold' }}>{isVeilLifted ? "80 BPM (Alerta)" : "54 BPM (Estable)"}</span>
                      </font>
                    </td>
                    <td style={{ paddingRight: '15px' }}>
                      <div style={{ display: 'inline-block', marginRight: '5px' }}>
                        <div className="eq-bar eq-bar-1"></div>
                        <div className="eq-bar eq-bar-2"></div>
                        <div className="eq-bar eq-bar-3"></div>
                        <div className="eq-bar eq-bar-4"></div>
                      </div>
                    </td>
                    <td>
                      <button 
                        onClick={audioEnabled ? stopAudio : initAudio}
                        className="retro-button"
                        style={{ fontSize: '10px', padding: '2px 6px', marginRight: '10px' }}
                        title="Activar o desactivar sonido ambiental medieval de la secta"
                      >
                        {audioEnabled ? "MUTEAR" : "AUDIO AMBIENTE"}
                      </button>
                      <button 
                        onClick={handleToggleVeil}
                        className="retro-button"
                        style={{ 
                          fontSize: '10px', 
                          padding: '2px 6px',
                          borderColor: isVeilLifted ? '#FF0000' : '#00FF00',
                          color: isVeilLifted ? '#FF3333' : '#00FF00'
                        }}
                      >
                        {isVeilLifted ? "ENMASCARAR PORTAL" : "QUITAR VELO CORP."}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>

      {/* ARCHETYPE EXPLANATORY BAR WITH CAUTION STRIPES */}
      <div style={{ marginTop: '15px' }}>
        <div className={isVeilLifted ? "caution-stripes-red" : "caution-stripes-green"} />
        <table width="800" align="center" cellSpacing="0" cellPadding="6" style={{ marginTop: '5px', marginBottom: '5px', border: '1px dashed #444444', backgroundColor: '#030303' }}>
          <tbody>
            <tr>
              <td align="center">
                <font face="Courier New" size="1" color="#777777">
                  <strong>[ARCHETYPE]:</strong> BITÁCORA SECTARIA WEB 1.0 (ANNO 1820) — OPTIMIZADA PARA CONCILIADORES Y CUSTODIOS DE LA ESTIRPE. ESTRUCTURA RÍGIDA DE TABLAS COURIER NEW QUE EVOCAN EL INTERNET CLÁSICO DE FINES DE LOS 90.
                </font>
              </td>
            </tr>
          </tbody>
        </table>
        <div className={isVeilLifted ? "caution-stripes-red" : "caution-stripes-green"} />
      </div>

      {/* MASTER CENTRALIZED CONTAINER (800px) */}
      <div className="web1-container" style={{ marginTop: '15px' }}>
        
        {/* HEADER BRANDING / SACRED SIGIL */}
        <table width="100%" cellSpacing="0" cellPadding="15" style={{ borderBottom: isVeilLifted ? '4px double #8B0000' : '4px double #00FF00', marginBottom: '15px' }}>
          <tbody>
            <tr>
              <td align="center">
                <div style={{ marginBottom: '10px' }}>
                  <div className="gothic-spin" style={{ display: 'inline-block' }}>
                    <CultSymbol 
                      size={64} 
                      color={isVeilLifted ? "#FF1111" : "#00FF00"} 
                    />
                  </div>
                </div>
                <font face="Times New Roman" size="6">
                  <h1 className={isVeilLifted ? "wordart-sectarian" : "wordart-clinical"} style={{ margin: 0, fontSize: '28px' }}>
                    {isVeilLifted ? "NOVUS SANGUIS" : "FUNDACIÓN ESTUDIOS BIOLÓGICOS"}
                  </h1>
                </font>
                <font face="Courier New" size="2" color="#888888">
                  <span className="blink" style={{ display: 'block', marginTop: '5px' }}>
                    {isVeilLifted 
                      ? "« REGISTRO GLOBAL DE VÍNCULOS CONSANGUÍNEOS — ACTAS DE 1820 »" 
                      : "« INVESTIGACIÓN GENÓMICA INTERNACIONAL — FUNDACIÓN DE ESTUDIOS BIOLÓGICOS »"}
                  </span>
                </font>
              </td>
            </tr>
          </tbody>
        </table>

        {/* DOUBLE COLUMN MASTER GRID */}
        <table width="100%" cellSpacing="0" cellPadding="10" border={0}>
          <tbody>
            <tr valign="top">
              
              {/* LEFT SIDEBAR PANEL (230px) */}
              <td width="230" style={{ borderRight: '1px dashed #333333', paddingRight: '15px' }}>
                
                {/* MENU INDEX */}
                <table width="100%" cellSpacing="0" cellPadding="6" style={{ marginBottom: '15px', border: isVeilLifted ? '1px solid #8B0000' : '1px solid #00AA00', backgroundColor: '#050505' }}>
                  <tbody>
                    <tr>
                      <td style={{ backgroundColor: isVeilLifted ? '#400000' : '#0B2214', padding: '6px' }}>
                        <font face="Courier New" size="2">
                          <strong style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>[ NAVIGATOR INDEX ]</strong>
                        </font>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ paddingLeft: '10px' }}>
                        <a href="#inicio" onClick={() => playTone(500)} style={{ color: isVeilLifted ? '#FF9999' : '#99FF99', textDecoration: 'underline', display: 'block', padding: '3px 0', fontSize: '11px', fontWeight: 'bold' }}>
                          ✦ {isVeilLifted ? "ACTAS DEL LINAJE" : "PUBLICACIONES CIENTÍFICAS"}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ paddingLeft: '10px' }}>
                        <a href="#nodos-mundiales" onClick={() => playTone(520)} style={{ color: isVeilLifted ? '#FF9999' : '#99FF99', textDecoration: 'underline', display: 'block', padding: '3px 0', fontSize: '11px', fontWeight: 'bold' }}>
                          ✦ {isVeilLifted ? "NODOS GLOBALES" : "DIRECTORIO DE SEDES"}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ paddingLeft: '10px' }}>
                        <a href="#doctrina" onClick={() => playTone(550)} style={{ color: isVeilLifted ? '#FF9999' : '#99FF99', textDecoration: 'underline', display: 'block', padding: '3px 0', fontSize: '11px', fontWeight: 'bold' }}>
                          ✦ {isVeilLifted ? "PRINCIPIOS DEL LINAJE" : "FILOSOFÍA DE LA FUNDACIÓN"}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ paddingLeft: '10px' }}>
                        <a href="#ciclo" onClick={() => playTone(600)} style={{ color: isVeilLifted ? '#FF9999' : '#99FF99', textDecoration: 'underline', display: 'block', padding: '3px 0', fontSize: '11px', fontWeight: 'bold' }}>
                          ✦ {isVeilLifted ? "EL CICLO DEL BISIESTO" : "FIDEICOMISO GENÓMICO"}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ paddingLeft: '10px' }}>
                        <a href="#filtro-biologico" onClick={() => playTone(650)} style={{ color: isVeilLifted ? '#FF9999' : '#99FF99', textDecoration: 'underline', display: 'block', padding: '3px 0', fontSize: '11px', fontWeight: 'bold' }}>
                          ✦ {isVeilLifted ? "FILTRO DE SANGRE" : "EVALUACIÓN CORTEX"}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ paddingLeft: '10px' }}>
                        <a href="#archivos-custodia" onClick={() => playTone(685)} style={{ color: isVeilLifted ? '#FF9999' : '#99FF99', textDecoration: 'underline', display: 'block', padding: '3px 0', fontSize: '11px', fontWeight: 'bold' }}>
                          ✦ {isVeilLifted ? "ARCHIVOS DE CUSTODIA" : "GALERÍA DE EXPEDIENTES"}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ paddingLeft: '10px' }}>
                        <a href="#libro-firmas" onClick={() => playTone(700)} style={{ color: isVeilLifted ? '#FF9999' : '#99FF99', textDecoration: 'underline', display: 'block', padding: '3px 0', fontSize: '11px', fontWeight: 'bold' }}>
                          ✦ {isVeilLifted ? "REGISTRO DE AFILIADOS" : "LIBRO DE FIRMAS"}
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* RETRO YEAR 2000 DATE WIDGET */}
                <table width="100%" cellSpacing="0" cellPadding="6" style={{ border: isVeilLifted ? '1px dashed #8B0000' : '1px dashed #00AA00', backgroundColor: '#000000', marginBottom: '20px', textAlign: 'center' }}>
                  <tbody>
                    <tr>
                      <td>
                        <font face="Courier New" size="1" color="#888888">
                          <strong>LA FECHA DE HOY ES:</strong>
                        </font>
                        <div style={{ color: isVeilLifted ? '#FF3333' : '#00FF00', fontSize: '11px', fontFamily: 'Courier New', fontWeight: 'bold', marginTop: '4px', letterSpacing: '1px' }}>
                          {new Date().toLocaleDateString('es-ES', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase()}
                        </div>
                        <div style={{ color: '#555555', fontSize: '9px', marginTop: '3px' }}>
                          RED DE CUSTODIA GLOBAL — CONEXIÓN CIFRADA
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* VISITOR COUNTERS (WEB 1.0 STYLE) */}
                <table width="100%" cellSpacing="0" cellPadding="6" style={{ border: isVeilLifted ? '1px outset #8B0000' : '1px outset #00AA00', backgroundColor: '#000000', marginBottom: '20px' }}>
                  <tbody>
                    <tr>
                      <td align="center">
                        <font face="Courier New" size="1" color="#888888">
                          <strong>[ REGISTRO DE CONEXIONES CIFRADAS ]</strong>
                        </font>
                        {renderRetroCounter(visitorCount, 8)}
                      </td>
                    </tr>
                    <tr>
                      <td align="center" style={{ paddingTop: '10px' }}>
                        <font face="Courier New" size="1" color="#888888">
                          <strong>[ EXPEDIENTES EXCLUSIVOS (DESDE 1820) ]</strong>
                        </font>
                        {renderRetroCounter(soulsReaped, 5)}
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* RETRO WINAMP / MIDI PLAYER */}
                <table width="100%" cellSpacing="0" cellPadding="4" className="winamp-player" style={{ marginBottom: '20px' }}>
                  <thead>
                    <tr style={{ backgroundColor: isVeilLifted ? '#8B0000' : '#005500', color: '#FFFFFF' }}>
                      <td colSpan={2} style={{ padding: '2px 6px', fontSize: '10px', fontWeight: 'bold' }}>
                        <span>🎚️ SANGUIS_WINAMP_v18.20</span>
                      </td>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={2} style={{ padding: '6px', backgroundColor: '#000000' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span className="blink" style={{ fontSize: '10px', color: isVeilLifted ? '#FF3333' : '#00FF00', fontWeight: 'bold' }}>
                            {audioEnabled ? "▶ REPRODUCTOR ACTIVO" : "■ DETENIDO"}
                          </span>
                          <span style={{ fontSize: '10px', color: '#888888', fontFamily: 'Courier New' }}>
                            {audioEnabled ? "01:20" : "00:00"} / 03:33
                          </span>
                        </div>
                        <marquee scrollamount="2" style={{ fontSize: '10px', color: isVeilLifted ? '#FF9999' : '#99FF99', marginTop: '4px', backgroundColor: '#070707', padding: '2px', display: 'block' }}>
                          AMB_SANGUIS_HYMN_v1820.mid - Creepy Drones, Organic Pulsations & Dark Resonance (TRC-800 compatible)
                        </marquee>
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={2} style={{ backgroundColor: '#111111', padding: '4px', textAlign: 'center' }}>
                        <button 
                          onClick={audioEnabled ? stopAudio : initAudio}
                          className="retro-button"
                          style={{ fontSize: '9px', padding: '2px 8px', marginRight: '4px', fontWeight: 'bold' }}
                        >
                          {audioEnabled ? "PAUSA" : "TOCAR"}
                        </button>
                        <button 
                          onClick={stopAudio}
                          className="retro-button"
                          style={{ fontSize: '9px', padding: '2px 8px', marginRight: '4px', fontWeight: 'bold' }}
                          disabled={!audioEnabled}
                        >
                          PARAR
                        </button>
                        <button 
                          onClick={() => playTone(880, 0.3)}
                          className="retro-button"
                          style={{ fontSize: '9px', padding: '2px 6px', fontWeight: 'bold' }}
                        >
                          PRUEBA
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ fontSize: '9px', color: '#666666', padding: '4px' }}>EQUALIZER</td>
                      <td align="right" style={{ padding: '4px' }}>
                        <div style={{ display: 'flex', gap: '2px', justifyContent: 'flex-end', height: '14px', alignItems: 'flex-end' }}>
                          <div className="eq-bar eq-bar-1" />
                          <div className="eq-bar eq-bar-2" />
                          <div className="eq-bar eq-bar-3" />
                          <div className="eq-bar eq-bar-4" />
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* THE SACRED RULES BANNER */}
                <table width="100%" cellSpacing="0" cellPadding="8" style={{ border: isVeilLifted ? '1px dashed #8B0000' : '1px dashed #00FF00', backgroundColor: '#090909', marginBottom: '20px' }}>
                  <tbody>
                    <tr>
                      <td>
                        <font face="Times New Roman" size="2" color={isVeilLifted ? "#FF3333" : "#00FF00"}>
                          <strong>{isVeilLifted ? "Votos del Linaje" : "Criterios de Excelencia"}</strong>
                        </font>
                        <p style={{ fontSize: '10px', color: '#888888', marginTop: '5px', lineHeight: '1.4', whiteSpace: 'pre-line' }}>
                          {isVeilLifted ? (
                            "1. No desposarás fuera de las Actas del Linaje.\n2. Preservarás el patrimonio de las familias fundadoras.\n3. Aislarás a tus herederos de corrientes profanas.\n4. Consagrarás la descendencia en las sedes herméticas de la Fundación."
                          ) : (
                            "1. Control de recombinación de estirpe selectiva.\n2. Cumplimiento del fideicomiso genético de la elite.\n3. Aislamiento geográfico en residencias autorizadas.\n4. Extracción de plasma en centros clínicos de la Fundación."
                          )}
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* DECORATIVE LITURGICAL GIFTS */}
                <div style={{ textAlign: 'center', padding: '10px', backgroundColor: '#070707', border: '1px solid #222', marginBottom: '15px' }}>
                  <font face="Courier New" size="1" color="#666666">
                    {isVeilLifted 
                      ? "« Que vuestra sangre selectiva se conserve pura y libre de corrientes exógenas »" 
                      : "« Fundación de Estudios Biológicos: Resguardando el patrimonio genético de la elite »"}
                  </font>
                </div>

                {/* INTERACTIVE SHOUTBOX */}
                {renderShoutbox()}

              </td>

              {/* RIGHT MAIN CONTENT BLOG POSTS (530px) */}
              <td width="530" style={{ paddingLeft: '10px' }}>
                
                {/* CRYPTIC MARQUEE WARNING */}
                <div style={{ backgroundColor: '#000000', border: '1px solid #333333', padding: '4px', marginBottom: '15px' }}>
                  <marquee scrollamount="2" scrolldelay="60" style={{ color: isVeilLifted ? '#FF3333' : '#00FF00', fontFamily: 'Courier New', fontSize: '11px', fontWeight: 'bold' }}>
                    {isVeilLifted 
                      ? "Las Actas de 1820 prohiben las uniones exógenas... El Heredero consagrado ya asume su adultez en reclusión total... Someted vuestro plasma al filtro de la Fundación..."
                      : "Fundación de Estudios Biológicos: Canal exclusivo para descendientes registrados y herederos del fideicomiso. Asesorías jurídicas y médicas bajo estricta confidencialidad."}
                  </marquee>
                </div>

                {/* DIRECTORY OF GLOBAL NODES / WORLD SEDES */}
                <div id="nodos-mundiales" style={{ marginBottom: '30px', padding: '12px', border: isVeilLifted ? '2px solid #8B0000' : '2px solid #00AA00', backgroundColor: '#030303' }}>
                  <table width="100%" cellSpacing="0" cellPadding="4" style={{ borderBottom: '1px solid #333', marginBottom: '10px' }}>
                    <tbody>
                      <tr>
                        <td>
                          <font face="Courier New" size="2" color={isVeilLifted ? "#FF4444" : "#00FF00"}>
                            <strong>{isVeilLifted ? "☨ INTRANET: SELECTOR DE NODOS DE CUSTODIA" : "☤ FEB: ARCHIVO DE SEDES DE CONTROL GLOBAL"}</strong>
                          </font>
                        </td>
                        <td align="right">
                          <font face="Courier New" size="1" color="#888">
                            [ RED SECURE v1.02 ]
                          </font>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  
                  <p style={{ fontSize: '11px', color: '#888888', marginBottom: '12px', lineHeight: '1.4' }}>
                    {isVeilLifted 
                      ? "Nuestra logia mantiene cuatro nodos herméticos vinculados perpetuamente desde la travesía oceánica de 1820. Seleccione un Nodo para sintonizar el pulso y estado del linaje:"
                      : "La Fundación coordina el monitoreo genético en cuatro sedes clave interconectadas. Seleccione un nodo de custodia para ver detalles del protocolo local:"
                    }
                  </p>

                  <table width="100%" cellSpacing="2" cellPadding="4" style={{ marginBottom: '12px' }}>
                    <tbody>
                      <tr align="center">
                        {custodyNodes.map((node) => {
                          const isSelected = activeNodeId === node.id;
                          return (
                            <td 
                              key={node.id}
                              onClick={() => {
                                setActiveNodeId(node.id);
                                playTone(node.frequency, 0.25);
                              }}
                              style={{ 
                                cursor: 'pointer', 
                                backgroundColor: isSelected ? (isVeilLifted ? '#4A0000' : '#0B2214') : '#111111',
                                border: isSelected 
                                  ? (isVeilLifted ? '1px solid #FF3333' : '1px solid #00FF00') 
                                  : '1px solid #222',
                                padding: '6px',
                                color: isSelected ? '#FFF' : '#AAA',
                                fontFamily: 'Courier New',
                                fontSize: '10px',
                                fontWeight: 'bold'
                              }}
                            >
                              <div>{node.name.split(" ")[1]}</div>
                              <div style={{ fontSize: '8px', opacity: 0.7, marginTop: '2px' }}>
                                {isSelected ? "● ONLINE" : "○ OFFLINE"}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    </tbody>
                  </table>

                  {/* ACTIVE NODE DETAILS */}
                  {(() => {
                    const node = custodyNodes.find(n => n.id === activeNodeId) || custodyNodes[0];
                    return (
                      <div style={{ padding: '10px', backgroundColor: '#000000', border: '1px dashed #444' }}>
                        <table width="100%" cellSpacing="0" cellPadding="2" style={{ fontSize: '11px', fontFamily: 'Courier New' }}>
                          <tbody>
                            <tr>
                              <td width="90" style={{ color: '#888' }}><strong>SEDE GLOBAL:</strong></td>
                              <td style={{ color: isVeilLifted ? '#FF9999' : '#99FF99', fontWeight: 'bold' }}>{node.name}</td>
                            </tr>
                            <tr>
                              <td style={{ color: '#888' }}><strong>UBICACIÓN:</strong></td>
                              <td style={{ color: '#DDDDDD' }}>{node.location}</td>
                            </tr>
                            <tr>
                              <td style={{ color: '#888' }}><strong>ESTADO:</strong></td>
                              <td style={{ color: isVeilLifted ? '#FF3333' : '#00FF00', fontWeight: 'bold' }} className="blink">{node.status}</td>
                            </tr>
                            <tr>
                              <td style={{ color: '#888' }}><strong>ANCHO BANDA:</strong></td>
                              <td style={{ color: '#666' }}>{node.frequency} Hz // SECURE CHANNEL</td>
                            </tr>
                            <tr valign="top">
                              <td style={{ color: '#888', paddingTop: '6px' }}><strong>SINOPSIS:</strong></td>
                              <td style={{ color: '#CCCCCC', paddingTop: '6px', fontSize: '11px', lineHeight: '1.4' }}>
                                {isVeilLifted ? node.sectText : node.clinicalDetails}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </div>

                {/* THE BLOG SECTION HEADER */}
                <div id="inicio" style={{ marginBottom: '25px', borderBottom: '1px solid #333333', paddingBottom: '5px' }}>
                  <font face="Times New Roman" size="5">
                    <strong style={{ color: isVeilLifted ? '#8B0000' : '#00FF00' }}>
                      {isVeilLifted ? "☨ ACTAS DEL LINAJE: BITÁCORA DE CUSTODIA GLOBAL (1820)" : "☤ BOLETINES DE LA FUNDACIÓN: ARCHIVOS DE CONTROL BIOLÓGICO"}
                    </strong>
                  </font>
                  <p style={{ fontSize: '12px', color: '#888888', marginTop: '4px' }}>
                    {isVeilLifted 
                      ? "Registro de la elite consanguínea global y las crónicas de unificación desde 1820." 
                      : "Boletines de control biológico e informes clínicos de compatibilidad dinástica internacional."}
                  </p>
                </div>

                {/* LOOP OVER BLOG POSTS */}
                {blogPosts.map((post, index) => (
                  <div key={index} style={{ marginBottom: '30px', padding: '12px', border: isVeilLifted ? '1px dashed #500' : '1px dashed #005000', backgroundColor: '#090909' }}>
                    <table width="100%" cellSpacing="0" cellPadding="2" style={{ borderBottom: '1px solid #222222', marginBottom: '8px' }}>
                      <tbody>
                        <tr>
                          <td>
                            <font face="Courier New" size="1" color="#888888">
                              <strong>FECHA:</strong> {post.date}
                            </font>
                          </td>
                          <td align="right">
                            <font face="Courier New" size="1" color={isVeilLifted ? "#FF3333" : "#00FF00"}>
                              <strong>{post.ritualSign}</strong>
                            </font>
                          </td>
                        </tr>
                        <tr>
                          <td colSpan={2}>
                            <font face="Courier New" size="1" color="#666666">
                              <strong>AUTOR:</strong> {post.author}
                            </font>
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <font face="Times New Roman" size="4">
                      <h3 style={{ color: isVeilLifted ? '#FF3333' : '#00FF00', margin: '4px 0 8px 0' }}>
                        {isVeilLifted ? post.title : post.clinicalTitle}
                      </h3>
                    </font>

                    <p style={{ fontSize: '13px', color: '#DDDDDD', lineHeight: '1.5', textAlign: 'justify' }}>
                      {isVeilLifted ? post.sectText : post.clinicalText}
                    </p>
                  </div>
                ))}

                {/* DOCTRINA / NUESTRA DOCTRINA EXPLANATION SECTION */}
                <div id="doctrina" style={{ marginBottom: '30px' }}>
                  <table width="100%" cellSpacing="0" cellPadding="6" style={{ backgroundColor: isVeilLifted ? '#1F0505' : '#081710', marginBottom: '10px' }}>
                    <tbody>
                      <tr>
                        <td>
                          <font face="Times New Roman" size="4">
                            <strong style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>
                              {isVeilLifted ? "II. PRINCIPIOS FUNDAMENTALES: LOS VÍNCULOS TRANSOCEÁNICOS DE 1820" : "II. FILOSOFÍA DE PRESERVACIÓN: PROTECCIÓN DEL PATRIMONIO GENÓMICO"}
                            </strong>
                          </font>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <p style={{ fontSize: '13px', color: '#CCCCCC', marginBottom: '15px' }}>
                    {isVeilLifted ? (
                      "Nuestros principios son inmutables desde el inicio registrado en 1820. Los linajes del pacto consanguíneo no se mezclan con corrientes externas. Mantener las dinastías cerradas en cada nodo global (Andes, Viena, Londres, Kioto) es un imperativo biológico y espiritual. El Elegido, custodiado en reclusión estricta bajo supervisión médica de nuestra logia, ofrece su esencia vital al cumplir los 20 años para la comunión y revitalización del linaje."
                    ) : (
                      "La Fundación de Estudios Biológicos previene el deterioro epigenético de linajes dinásticos mediante el aislamiento científico de factores ambientales. El fideicomiso genómico de las familias registradas asegura estabilidad biológica mediante el almacenamiento criogénico de plasma autólogo optimizado."
                    )}
                  </p>

                  <table className="retro-table" cellSpacing="0" cellPadding="6">
                    <thead>
                      <tr>
                        <th>Parámetro Sacramental</th>
                        <th>Criterio del Linaje (1820)</th>
                        <th>Estado Doctrinario</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 'bold' }}>La Concepción</td>
                        <td>{isVeilLifted ? "Año Bisiesto Sagrado" : "Sincronía Sideral de Gestación"}</td>
                        <td>Fecundación estricta cuatrienal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 'bold' }}>La Custodia</td>
                        <td>{isVeilLifted ? "Censura Cognitiva de Progenitores" : "Asepsia Epigenética Absoluta"}</td>
                        <td>Aislamiento total del Elegido de estímulos mundanos.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 'bold' }}>La Trascendencia</td>
                        <td>{isVeilLifted ? "Consumo de Comunión Sacra (Edad 20)" : "Transfusión Homóloga de Factores"}</td>
                        <td>La sangre del Elegido es asimilada por el templo.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* EL CICLO SAGRADO SECTION */}
                <div id="ciclo" style={{ marginBottom: '30px' }}>
                  <table width="100%" cellSpacing="0" cellPadding="6" style={{ backgroundColor: isVeilLifted ? '#1F0505' : '#081710', marginBottom: '15px' }}>
                    <tbody>
                      <tr>
                        <td>
                          <font face="Times New Roman" size="4">
                            <strong style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>
                              {isVeilLifted ? "III. EL CICLO DE PURIFICACIÓN BISIESTA" : "III. CRONOGRAMA DE CONTENCIÓN HEMATOLÓGICA"}
                            </strong>
                          </font>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Step Buttons */}
                  <table width="100%" cellSpacing="4" cellPadding="8" style={{ border: '1px solid #333333', backgroundColor: '#0A0A0A', marginBottom: '10px' }}>
                    <tbody>
                      <tr align="center">
                        <td 
                          onClick={() => { setActiveCycleStep(0); playTone(400); }}
                          style={{ 
                            cursor: 'pointer', 
                            backgroundColor: activeCycleStep === 0 ? (isVeilLifted ? '#8B0000' : '#005500') : '#111111',
                            border: '1px solid #555',
                            color: activeCycleStep === 0 ? '#FFF' : '#AAA',
                            fontWeight: 'bold',
                            fontSize: '11px'
                          }}
                        >
                          1. Nacimiento Bisiesto
                        </td>
                        <td 
                          onClick={() => { setActiveCycleStep(1); playTone(500); }}
                          style={{ 
                            cursor: 'pointer', 
                            backgroundColor: activeCycleStep === 1 ? (isVeilLifted ? '#8B0000' : '#005500') : '#111111',
                            border: '1px solid #555',
                            color: activeCycleStep === 1 ? '#FFF' : '#AAA',
                            fontWeight: 'bold',
                            fontSize: '11px'
                          }}
                        >
                          2. Custodia Absoluta
                        </td>
                        <td 
                          onClick={() => { setActiveCycleStep(2); playTone(600); }}
                          style={{ 
                            cursor: 'pointer', 
                            backgroundColor: activeCycleStep === 2 ? (isVeilLifted ? '#8B0000' : '#005500') : '#111111',
                            border: '1px solid #555',
                            color: activeCycleStep === 2 ? '#FFF' : '#AAA',
                            fontWeight: 'bold',
                            fontSize: '11px'
                          }}
                        >
                          3. Trascendencia (Edad 20)
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Active Step Box */}
                  <div style={{ padding: '12px', border: '1px dashed #444444', backgroundColor: '#070707' }}>
                    {activeCycleStep === 0 && (
                      <div>
                        <font face="Courier New" size="2" color={isVeilLifted ? "#FF3333" : "#00FF00"}>
                          <strong>[EL BISIESTO CONSANGUÍNEO EN LA RED GLOBAL]</strong>
                        </font>
                        <p style={{ fontSize: '12px', color: '#CCCCCC', marginTop: '6px' }}>
                          {isVeilLifted ? (
                            "Las Actas de 1820 establecen que el Elegido debe ser el primogénito de una dinastía consagrada en la red, nacido rigurosamente durante un año bisiesto. Las familias de abolengo cooperan discretamente por coordinar el nacimiento para elevar el honor de su linaje global."
                          ) : (
                            "Protocolo de fecundación coordinado por los obstetras asociados a la Fundación. Alineamiento biológico del reloj celular molecular para salvaguardar la viabilidad genética del linaje familiar."
                          )}
                        </p>
                      </div>
                    )}
                    {activeCycleStep === 1 && (
                      <div>
                        <font face="Courier New" size="2" color={isVeilLifted ? "#FF3333" : "#00FF00"}>
                          <strong>[LA TUTELA SEÑORIAL Y CUSTODIA ABSOLUTA]</strong>
                        </font>
                        <p style={{ fontSize: '12px', color: '#CCCCCC', marginTop: '6px' }}>
                          {isVeilLifted ? (
                            "Confirmado el primogénito de alto rango, el directorio de la Fundación asume la patria potestad compartida. En un pabellón subterráneo restringido y de ubicación oculta, académicos e institutrices de nuestra logia asumen la custodia física y psíquica de la herencia del linaje, aislándolo de toda influencia profana."
                          ) : (
                            "Monitoreo sistemático de agentes estresores ambientales en instalaciones de la Fundación. Supresión total de estímulos no auditados para asegurar la incorruptibilidad molecular del espécimen."
                          )}
                        </p>
                      </div>
                    )}
                    {activeCycleStep === 2 && (
                      <div>
                        <font face="Courier New" size="2" color={isVeilLifted ? "#FF3333" : "#00FF00"}>
                          <strong>[LA COMUNIÓN DE LA ESTIRPE CONSANGUÍNEA]</strong>
                        </font>
                        <p style={{ fontSize: '12px', color: '#CCCCCC', marginTop: '6px' }}>
                          {isVeilLifted ? (
                            "Al cumplir 20 años en la clínica de aislamiento, el plasma del Elegido alcanza su mayor plenitud molecular. En una ceremonia reservada, ante la presencia de distinguidos médicos y abogados del consorcio internacional, se extrae solemnemente la esencia. El suero reconstituido se inocula exclusivamente a las dinastías suscritas."
                          ) : (
                            "Fase de recolección celular en pabellón hermético. Transfusión homóloga automatizada y distribución criogénica reservada a los beneficiarios directos de la Fundación de Estudios Biológicos."
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* BIOLOGICAL FILTER (QUIZ) */}
                <div id="filtro-biologico" style={{ marginBottom: '30px' }}>
                  <table width="100%" cellSpacing="0" cellPadding="6" style={{ backgroundColor: isVeilLifted ? '#1F0505' : '#081710', marginBottom: '15px' }}>
                    <tbody>
                      <tr>
                        <td>
                          <font face="Times New Roman" size="4">
                            <strong style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>
                              {isVeilLifted ? "IV. ACTA DE FILTRADO SANGUÍNEO: EVALÚE SU AFINIDAD DE LINAJE" : "IV. CONTROL PREVENTIVO DE COMPATIBILIDAD DINÁSTICA (FEB)"}
                            </strong>
                          </font>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <div style={{ padding: '15px', border: isVeilLifted ? '2px dashed #8B0000' : '2px solid #1a334d', backgroundColor: '#070707' }}>
                    
                    {!quizCompleted ? (
                      <div>
                        <table width="100%" cellSpacing="0" cellPadding="4" style={{ borderBottom: '1px solid #333333', marginBottom: '15px' }}>
                          <tbody>
                            <tr>
                              <td>
                                <font face="Courier New" size="2" color="#888888">
                                  <strong>Examen de Idoneidad para el Ingreso a las Actas de Consanguinidad Global</strong>
                                </font>
                              </td>
                              <td align="right">
                                <font face="Courier New" size="1" color={isVeilLifted ? "#FF3333" : "#00FF00"}>
                                  PREGUNTA {quizStep + 1} DE {questions.length}
                                </font>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        <div style={{ marginBottom: '20px' }}>
                          <font face="Times New Roman" size="3">
                            <p style={{ color: '#FFFFFF', fontWeight: 'bold', marginBottom: '15px' }}>
                              {questions[quizStep].text}
                            </p>
                          </font>

                          <table width="100%" cellSpacing="0" cellPadding="4">
                            <tbody>
                              {questions[quizStep].options.map((option, idx) => (
                                <tr key={idx}>
                                  <td style={{ paddingBottom: '10px' }}>
                                    <button
                                      onClick={() => handleAnswer(option.score)}
                                      className="retro-button"
                                      style={{ 
                                        width: '100%', 
                                        textAlign: 'left', 
                                        padding: '10px',
                                        fontFamily: 'Courier New',
                                        fontSize: '12px',
                                        backgroundColor: '#111111',
                                        borderColor: '#333333',
                                        color: '#DDDDDD',
                                        display: 'block'
                                      }}
                                    >
                                      <strong>{String.fromCharCode(65 + idx)}.</strong> {option.text}
                                      <div style={{ fontSize: '10px', color: '#666666', marginTop: '4px', fontWeight: 'normal' }}>
                                        {option.subtext}
                                      </div>
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <table width="100%" cellSpacing="0" cellPadding="0">
                          <tbody>
                            <tr>
                              <td align="left">
                                <font face="Courier New" size="1" color="#555555">
                                  * El desprecio a la doctrina resulta en excomunión y descalificación del linaje.
                                </font>
                              </td>
                              {quizStep > 0 && (
                                <td align="right">
                                  <button
                                    onClick={() => {
                                      setQuizStep(quizStep - 1);
                                      setAnswers(answers.slice(0, -1));
                                      playTone(350, 0.1);
                                    }}
                                    className="retro-button"
                                    style={{ fontSize: '10px', padding: '2px 8px' }}
                                  >
                                    ATRÁS
                                  </button>
                                </td>
                              )}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      /* DIAGNOSTIC PRINT OUT */
                      <div style={{ fontFamily: 'Courier New', padding: '10px', border: '1px solid #555555', backgroundColor: '#000000' }}>
                        <div style={{ textAlign: 'center', borderBottom: '2px dashed #444444', paddingBottom: '15px', marginBottom: '15px' }}>
                          <font face="Times New Roman" size="5" color={purityPercentage >= 65 ? "#00FF00" : "#FF3333"}>
                            <strong>
                              {purityPercentage >= 65 ? "MUESTRA COMPATIBLE — ADMITIDO" : "SANGRE IMPURA — EXCOMULGADO"}
                            </strong>
                          </font>
                          <br />
                          <font size="1" color="#888888">
                            COEFICIENTE DE ADVENIMIENTO: <span style={{ color: purityPercentage >= 65 ? "#00FF00" : "#FF0000", fontWeight: 'bold' }}>{purityPercentage}%</span>
                          </font>
                        </div>

                        <table width="100%" cellSpacing="0" cellPadding="4" style={{ fontSize: '11px', color: '#AAAAAA', marginBottom: '15px' }}>
                          <tbody>
                            <tr>
                              <td><strong>EXPEDIENTE CLANDESTINO:</strong> NS-1820-#{Math.floor(Math.random() * 10000)}</td>
                              <td align="right"><strong>ESTADO DOCTRINAL:</strong> {purityPercentage >= 65 ? "CONSANGUÍNEO" : "EXÓGENO"}</td>
                            </tr>
                            <tr>
                              <td><strong>AFILIACIÓN REGISTRADA:</strong> RE-BISIESTO-GLOBAL</td>
                              <td align="right"><strong>EVALUADOR:</strong> CONSEJO DE CUSTODIA GLOBAL</td>
                            </tr>
                          </tbody>
                        </table>

                        <div style={{ border: '1px dashed #333333', padding: '10px', backgroundColor: '#0a0a0a', fontSize: '12px', color: '#CCCCCC', marginBottom: '15px' }}>
                          {purityPercentage >= 65 ? (
                            <span>
                              {isVeilLifted ? (
                                "SU CONVICCIÓN ES PURA. Su ADN y su sumisión voluntaria al confinamiento del Elegido le califican para contraer matrimonio reproductivo antes del próximo año bisiesto. Recibirá las coordenadas de nuestro sanatorio reservado en la cordillera mediante correspondencia lacrada de nuestro consejo de custodia. Manténgase alejado de la metrópoli."
                              ) : (
                                "CONCORDANCIA SATISFACTORIA. El coeficiente biológico de hermetismo satisface el percentil exigido para las dinastías registradas. La Fundación de Estudios Biológicos programará una cita de evaluación confidencial para formalizar el fideicomiso de custodia y comenzar el aislamiento voluntario."
                              )}
                            </span>
                          ) : (
                            <span>
                              {isVeilLifted ? (
                                "MUESTRA CONTAMINADA. Sus uniones familiares con la masa secular y su defensa del libre albedrío le excomulgan de inmediato de Novus Sanguis. No se acerque a nuestros Progenitores. Su nombre ha sido tachado del Registro de Almas Salvadas. Su descendencia queda excluida."
                              ) : (
                                "APTITUD RECHAZADA. Los parámetros celulares indican desviación del ciclo temporal del linaje y propensión a mutaciones exógenas exóticas. Su expediente clínico queda descalificado permanentemente por el consejo médico de la Fundación."
                              )}
                            </span>
                          )}
                        </div>

                        <div style={{ textAlign: 'center' }}>
                          <button
                            onClick={resetQuiz}
                            className="retro-button"
                            style={{ fontSize: '11px' }}
                          >
                            REVALORAR COMPATIBILIDAD BIOLÓGICA
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                {/* ARCHIVOS DE CUSTODIA BIOLÓGICA (GALERÍA RETRO DE IMÁGENES) */}
                <div id="archivos-custodia" style={{ marginBottom: '35px' }}>
                  <table width="100%" cellSpacing="0" cellPadding="6" style={{ backgroundColor: isVeilLifted ? '#1F0505' : '#081710', marginBottom: '15px' }}>
                    <tbody>
                      <tr>
                        <td>
                          <font face="Times New Roman" size="4">
                            <strong style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>
                              {isVeilLifted ? "V. ARCHIVOS HISTÓRICOS Y REGISTROS DE SEDES DE CUSTODIA" : "V. GALERÍA DE EXPEDIENTES Y REGISTROS EXPERIMENTALES"}
                            </strong>
                          </font>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <p style={{ fontSize: '12px', color: '#CCCCCC', marginBottom: '15px', lineHeight: '1.4', textAlign: 'justify', fontFamily: 'Courier New' }}>
                    {isVeilLifted ? (
                      "ARCHIVO CONFIDENCIAL DESCLASIFICADO. Las siguientes muestras visuales, recuperadas de las cámaras subterráneas y laboratorios herméticos de Viena, los Andes y Kioto, confirman la precisión de nuestro linaje. Nota doctrinal: Recuerde que nuestros fieles e iniciados llevan vidas universitarias, científicas o profesionales perfectamente ordinarias para eludir el escrutinio de la sociedad profana."
                    ) : (
                      "REGISTROS DE ASEPSIA AMBIENTAL Y GESTIÓN CRIOGÉNICA. Fotografías de archivo que documentan las instalaciones de bioseguridad, el equipamiento clínico de criopreservación y el personal de investigación afiliado a las sedes de la Fundación de Estudios Biológicos."
                    )}
                  </p>

                  {/* DeviantArt Year 2000 Navigation Header Bar */}
                  <table width="100%" cellSpacing="0" cellPadding="4" style={{ backgroundColor: '#111', border: '1px solid #333', marginBottom: '15px', fontSize: '11px', fontFamily: 'Courier New' }}>
                    <tbody>
                      <tr>
                        <td align="left" style={{ color: '#888' }}>
                          <strong>Archivos de Custodia: 5 Muestras Registradas (TRC Mode)</strong>
                        </td>
                        <td align="right">
                          <font color={isVeilLifted ? '#FF6666' : '#66FF66'}>
                            <strong>[ FILTRO DE DETECCIÓN: ANNO_2000_v1.0 ]</strong>
                          </font>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* PHOTO LIST */}
                  {archivePhotos.map((photo) => {
                    const displayTitle = isVeilLifted ? photo.title : photo.clinicalTitle;
                    const displayFilename = isVeilLifted ? photo.filename : photo.clinicalFilename;
                    const displayDesc = isVeilLifted ? photo.description : photo.clinicalDescription;
                    return (
                      <table 
                        key={photo.id}
                        width="100%" 
                        cellSpacing="0" 
                        cellPadding="6" 
                        style={{ 
                          border: isVeilLifted ? '1px solid #8B0000' : '1px solid #00AA00', 
                          backgroundColor: '#050505', 
                          marginBottom: '20px',
                          fontFamily: 'Courier New'
                        }}
                      >
                        <tbody>
                          {/* File header bar */}
                          <tr style={{ backgroundColor: isVeilLifted ? '#2D0505' : '#0B2214' }}>
                            <td colSpan={2} style={{ padding: '5px 8px', borderBottom: isVeilLifted ? '1px solid #8B0000' : '1px solid #00AA00' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: 'bold', color: isVeilLifted ? '#FF9999' : '#00FF00', fontSize: '11px' }}>
                                  🗃️ {displayTitle} <span style={{ fontSize: '10px', fontWeight: 'normal', color: '#888', marginLeft: '6px' }}>({displayFilename})</span>
                                </span>
                                <span style={{ fontSize: '10px', color: '#666' }}>
                                  Captura: {photo.date}
                                </span>
                              </div>
                            </td>
                          </tr>

                          {/* Columns */}
                          <tr valign="top">
                            {/* Left Stats Column - DeviantArt style */}
                            <td width="130" style={{ borderRight: '1px dashed #222', padding: '8px', fontSize: '10px', color: '#888', backgroundColor: '#070707' }}>
                              <div style={{ marginBottom: '6px' }}><strong>Autor:</strong> <br/><span style={{ color: '#AAA' }}>{photo.author}</span></div>
                              <div style={{ marginBottom: '6px' }}><strong>Descargas:</strong> <br/><span style={{ color: '#AAA' }}>{photo.downloads}</span></div>
                              <div style={{ marginBottom: '6px' }}><strong>Tamaño:</strong> <br/><span style={{ color: '#AAA' }}>{photo.size}</span></div>
                              <div style={{ marginBottom: '6px' }}><strong>Res:</strong> <br/><span style={{ color: '#AAA' }}>{photo.resolution}</span></div>
                              <div style={{ marginBottom: '6px' }}><strong>Asepsia:</strong> <br/><span style={{ color: isVeilLifted ? '#FF3333' : '#00FF00', fontWeight: 'bold' }}>{photo.asepsia}</span></div>
                              <div style={{ marginBottom: '6px' }}><strong>Técnica:</strong> <br/><span style={{ color: '#AAA' }}>{photo.tecnica}</span></div>
                              <div style={{ marginBottom: '2px' }}><strong>Estado:</strong> <br/><span style={{ color: '#AAA' }}>{photo.status}</span></div>
                            </td>

                            {/* Right Image/Desc Column */}
                            <td style={{ padding: '8px' }}>
                              <div style={{ textAlign: 'center', backgroundColor: '#000000', padding: '8px', border: '1px inset #222', marginBottom: '10px' }}>
                                <img 
                                  src={photo.src} 
                                  alt={photo.alt}
                                  referrerPolicy="no-referrer"
                                  style={{ 
                                    maxWidth: '100%', 
                                    maxHeight: '230px', 
                                    border: isVeilLifted ? '2px solid #8B0000' : '2px solid #00FF00',
                                    backgroundColor: '#0a0a0a'
                                  }} 
                                />
                                {photo.id === "photo-01" && (
                                  <div style={{ fontSize: '9px', color: '#FF6600', marginTop: '5px', textAlign: 'center', fontWeight: 'bold' }}>
                                    ⚠️ SELLO DE FECHA DE CÁMERA DE INICIADOS OBSERVADO: [93 11 11]
                                  </div>
                                )}
                              </div>

                              <p style={{ fontSize: '11px', color: '#CCCCCC', lineHeight: '1.4', textAlign: 'justify', marginBottom: '8px' }}>
                                <strong>Detalle del Registro:</strong> {displayDesc}
                              </p>

                              {/* Interactive Links */}
                              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', borderTop: '1px solid #111', paddingTop: '6px', fontSize: '10px' }}>
                                <a 
                                  href={`#view-${photo.id}`} 
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setSelectedPhoto(photo);
                                    playTone(550, 0.25);
                                  }} 
                                  style={{ color: '#8888FF', textDecoration: 'underline' }}
                                >
                                  [ EXPANDIR EXPEDIENTE / FULL VIEW ]
                                </a>
                                <font color="#333">|</font>
                                <a 
                                  href={`#download-${photo.id}`} 
                                  onClick={(e) => {
                                    e.preventDefault();
                                    playTone(880, 0.15);
                                    setWebringStatus(`SANGUIS TERMINAL: Descargando copia binaria de ${photo.id}... Registro de red actualizado.`);
                                  }} 
                                  style={{ color: '#8888FF', textDecoration: 'underline' }}
                                >
                                  [ DESCARGAR REGISTRO ]
                                </a>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    );
                  })}
                </div>

                {/* THE GUESTBOOK / REGISTRO DE ALMAS SECTION */}
                <div id="libro-firmas" style={{ marginBottom: '20px' }}>
                  <table width="100%" cellSpacing="0" cellPadding="6" style={{ backgroundColor: isVeilLifted ? '#1F0505' : '#081710', marginBottom: '15px' }}>
                    <tbody>
                      <tr>
                        <td>
                          <font face="Times New Roman" size="4">
                            <strong style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>
                              {isVeilLifted ? "V. REGISTRO DE ALMAS CONGREGADAS (LIBRO DE VISITAS)" : "V. REGISTRO COOPERATIVO DE PACIENTES REGISTRADOS"}
                            </strong>
                          </font>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <p style={{ fontSize: '12px', color: '#CCCCCC', marginBottom: '15px' }}>
                    {isVeilLifted ? (
                      "Deje su testimonio de fe, su súplica de purificación o comparta su sumisión al Elegido. El templo lee cada palabra. Los infieles y saboteadores serán rastreados e incluidos en el Contador de Almas Descartadas."
                    ) : (
                      "Espacio regulado para que los miembros beneficiarios del fideicomiso expresen comentarios confidenciales acerca de su evolución o tratamiento de asepsia."
                    )}
                  </p>

                  {/* Submit comments to guestbook */}
                  <form onSubmit={handleAddGuestbook} style={{ marginBottom: '20px', padding: '12px', border: '1px solid #333', backgroundColor: '#0A0A0A' }}>
                    <table width="100%" cellSpacing="0" cellPadding="4">
                      <tbody>
                        <tr>
                          <td width="100">
                            <font face="Courier New" size="1" color="#888">
                              <strong>ALIAS / CODIGO:</strong>
                            </font>
                          </td>
                          <td>
                            <input 
                              type="text" 
                              value={guestAlias}
                              onChange={(e) => setGuestAlias(e.target.value)}
                              placeholder={isVeilLifted ? "Heredero_Sede / Buscador" : "Fideicomisario_Registrado"}
                              className="retro-input" 
                              required
                            />
                          </td>
                        </tr>
                        <tr>
                          <td valign="top" style={{ paddingTop: '8px' }}>
                            <font face="Courier New" size="1" color="#888">
                              <strong>TESTIMONIO / FE:</strong>
                            </font>
                          </td>
                          <td style={{ paddingTop: '5px' }}>
                            <textarea 
                              rows={3}
                              value={guestComment}
                              onChange={(e) => setGuestComment(e.target.value)}
                              placeholder={isVeilLifted ? "Deseo consagrar mi descendencia consanguínea a las Actas del Linaje de 1820..." : "Escriba aquí su consulta de viabilidad genómica..."}
                              className="retro-input"
                              style={{ resize: 'none', height: '60px' }}
                              required
                            />
                          </td>
                        </tr>
                        <tr>
                          <td></td>
                          <td align="right" style={{ paddingTop: '10px' }}>
                            <button 
                              type="submit" 
                              className="retro-button"
                              style={{ fontSize: '11px' }}
                            >
                              {isVeilLifted ? "Firmar en el Registro de Almas" : "Registrar Comentario Clínico"}
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </form>

                  {/* Rendering Guestbook list */}
                  <div style={{ maxHeight: '350px', overflowY: 'auto', border: '1px solid #222222', padding: '5px' }}>
                    {guestBook.map((entry, idx) => (
                      <div key={idx} className="registry-entry" style={{ borderLeft: isVeilLifted ? '3px solid #8B0000' : '3px solid #00FF00', marginBottom: '10px' }}>
                        <table width="100%" cellSpacing="0" cellPadding="2">
                          <tbody>
                            <tr>
                              <td>
                                <font face="Courier New" size="2">
                                  <strong style={{ color: isVeilLifted ? '#FF3333' : '#00FF00' }}>{entry.alias}</strong>
                                </font>
                                <font face="Courier New" size="1" color="#666666">
                                  {` (${entry.location})`}
                                </font>
                              </td>
                              <td align="right">
                                <font face="Courier New" size="1" color="#666666">
                                  <code>{entry.date}</code>
                                </font>
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={2} style={{ paddingTop: '5px' }}>
                                <p style={{ fontSize: '12px', color: '#CCCCCC', fontStyle: 'italic', lineHeight: '1.4' }}>
                                  "{isVeilLifted ? entry.comment : entry.clinicalComment}"
                                </p>
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={2} align="right" style={{ paddingTop: '3px' }}>
                                <font face="Courier New" size="1" color={isVeilLifted ? "#8B0000" : "#00FF00"}>
                                  <strong>ESTADO: {entry.status}</strong>
                                </font>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>

                </div>

              </td>

            </tr>
          </tbody>
        </table>

        {/* WEB 1.0 FOOTER MARGINS AND RETRO WIDGETS */}
        <div style={{ marginTop: '30px' }}>
          
          {/* CAUTION STRIPES */}
          <div className={isVeilLifted ? "caution-stripes-red" : "caution-stripes-green"} />

          {/* SANGUIS WEBRING WIDGET */}
          <div className="webring-widget" style={{ marginTop: '15px', marginBottom: '15px' }}>
            <table width="100%" cellSpacing="0" cellPadding="4" border={0}>
              <tbody>
                <tr>
                  <td align="center">
                    <font face="Courier New" size="2" color={isVeilLifted ? "#FF4444" : "#00FF00"}>
                      <strong>✦ ESTE SITIO PERTENECE AL [ SANGUIS WEBRING ] ✦</strong>
                    </font>
                    <div style={{ fontSize: '11px', color: '#888888', marginTop: '5px' }}>
                      Página #1820 del anillo consanguíneo de la elite global.<br />
                      <span style={{ margin: '0 10px' }}>
                        <a href="#webring-prev" onClick={(e) => { e.preventDefault(); playTone(300); setWebringStatus("SANGUIS TERMINAL: Conectando con 'Capilla_Subterranea_Andes'..."); }} style={{ color: '#8888FF', textDecoration: 'underline' }}>[ ANTERIOR ]</a>
                      </span>
                      |
                      <span style={{ margin: '0 10px' }}>
                        <a href="#webring-rand" onClick={(e) => { e.preventDefault(); playTone(450); setWebringStatus("SANGUIS TERMINAL: Conectando con 'Archivo_Clinico_Viena'..."); }} style={{ color: '#8888FF', textDecoration: 'underline' }}>[ ALEATORIO ]</a>
                      </span>
                      |
                      <span style={{ margin: '0 10px' }}>
                        <a href="#webring-next" onClick={(e) => { e.preventDefault(); playTone(600); setWebringStatus("SANGUIS TERMINAL: Conectando con 'Iniciados_del_Bisiesto_Sede_Kyoto'..."); }} style={{ color: '#8888FF', textDecoration: 'underline' }}>[ SIGUIENTE ]</a>
                      </span>
                    </div>
                    {webringStatus && (
                      <div className="blink" style={{ marginTop: '10px', fontSize: '10px', color: isVeilLifted ? '#FF3333' : '#00FF00', fontFamily: 'Courier New', backgroundColor: '#070707', padding: '4px', border: '1px dashed #333', display: 'inline-block' }}>
                        {webringStatus}
                      </div>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 88x31 BADGES */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div className="badge-container">
              <div className={`retro-badge-8831 ${isVeilLifted ? "badge-sanguis-sect" : "badge-sanguis-clin"}`}>
                <span>SANGUIS</span>
                <strong>v.1820</strong>
              </div>
              <div className="retro-badge-8831 badge-blue">
                <span>NETSCAPE</span>
                <strong>NAVIGATOR</strong>
              </div>
              <div className="retro-badge-8831 badge-gold">
                <span>HTML 4.0</span>
                <strong>VALID</strong>
              </div>
              <div className="retro-badge-8831 badge-sanguis-sect">
                <span>NOTEPAD</span>
                <strong>MADE</strong>
              </div>
              <div className="retro-badge-8831 badge-blue">
                <span>IE 5.0</span>
                <strong>COMPATIBLE</strong>
              </div>
            </div>
            <div style={{ marginTop: '8px' }}>
              <font face="Courier New" size="1" color="#444444">
                BEST VIEWED WITH NETSCAPE NAVIGATOR 4.0 OR INTERNET EXPLORER 5.0 @ 800x600 RESOLUTION
              </font>
            </div>
          </div>

          {/* TRADITIONAL WEB 1.0 FOOTER TABLE */}
          <table width="100%" cellSpacing="0" cellPadding="10" style={{ borderTop: isVeilLifted ? '4px double #8B0000' : '4px double #00FF00', backgroundColor: '#050505' }}>
            <tbody>
              <tr>
                <td align="center">
                  <div style={{ marginBottom: '8px' }}>
                    <CultSymbol 
                      size={36} 
                      color={isVeilLifted ? "#FF1111" : "#00FF00"} 
                    />
                  </div>
                  <font face="Courier New" size="1" color="#666666">
                    COOP. REPRODUCTIVA EXCLUSIVA © ANNO SACRO 1820-2026 — TODOS LOS DERECHOS DE LINAJE RESERVADOS.<br />
                    <span style={{ color: isVeilLifted ? '#8B0000' : '#00FF00', fontWeight: 'bold' }}>CONSERVATIO DIVINA IN CONFINIO EST — CREER ES PURIFICAR</span>
                  </font>
                </td>
              </tr>
            </tbody>
          </table>

        </div>

        {/* RETRO WINDOWS 2000 IMAGE VIEWER MODAL */}
        {selectedPhoto && (
          <div 
            style={{ 
              position: 'fixed', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '100%', 
              backgroundColor: 'rgba(0, 0, 0, 0.85)', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              zIndex: 10000,
              padding: '10px'
            }}
            onClick={() => setSelectedPhoto(null)}
          >
            <div 
              style={{ 
                width: '640px', 
                backgroundColor: '#D4D0C8', // Windows 2000 classic gray
                border: '3px outset #FFFFFF', 
                boxShadow: '4px 4px 15px rgba(0,0,0,0.6)',
                fontFamily: 'Arial, sans-serif',
                color: '#000000',
                padding: '3px'
              }}
              onClick={(e) => e.stopPropagation()} // Stop bubbling
            >
              {/* Windows Title Bar */}
              <div 
                style={{ 
                  backgroundColor: isVeilLifted ? '#8B0000' : '#000080', // Crimson vs Windows Navy
                  color: '#FFFFFF', 
                  padding: '4px 6px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  fontWeight: 'bold',
                  fontSize: '12px',
                  letterSpacing: '0.5px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span>🖼️</span>
                  <span>Sanguis Image Viewer - {isVeilLifted ? selectedPhoto.title : selectedPhoto.clinicalTitle} [{isVeilLifted ? selectedPhoto.filename : selectedPhoto.clinicalFilename}]</span>
                </div>
                <button 
                  onClick={() => { setSelectedPhoto(null); playTone(300, 0.1); }}
                  style={{ 
                    backgroundColor: '#D4D0C8', 
                    color: '#000000', 
                    border: '1px outset #FFFFFF', 
                    fontWeight: 'bold', 
                    fontSize: '10px', 
                    width: '16px', 
                    height: '16px', 
                    lineHeight: '1', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0
                  }}
                >
                  X
                </button>
              </div>

              {/* Windows Menu Bar */}
              <div 
                style={{ 
                  display: 'flex', 
                  gap: '12px', 
                  padding: '4px 6px', 
                  borderBottom: '1px solid #808080', 
                  fontSize: '11px', 
                  color: '#000000'
                }}
              >
                <span style={{ cursor: 'default' }}><span style={{ textDecoration: 'underline' }}>A</span>rchivo</span>
                <span style={{ cursor: 'default' }}><span style={{ textDecoration: 'underline' }}>E</span>dición</span>
                <span style={{ cursor: 'default' }}><span style={{ textDecoration: 'underline' }}>V</span>er</span>
                <span style={{ cursor: 'default' }}><span style={{ textDecoration: 'underline' }}>A</span>yuda</span>
              </div>

              {/* Viewer Screen (Black area) */}
              <div 
                style={{ 
                  backgroundColor: '#000000', 
                  border: '2px inset #FFFFFF', 
                  padding: '15px', 
                  textAlign: 'center',
                  marginTop: '4px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                <img 
                  src={selectedPhoto.src} 
                  alt={selectedPhoto.alt} 
                  referrerPolicy="no-referrer"
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '380px', 
                    border: '1px solid #555' 
                  }}
                />
                
                {selectedPhoto.id === "photo-01" && (
                  <div style={{ fontSize: '11px', color: '#FF6600', marginTop: '8px', fontFamily: 'Courier New', fontWeight: 'bold' }}>
                    ⚠️ MUESTRA ORIGINAL: 11-Noviembre-1993. Sello de emulsión química activo.
                  </div>
                )}
              </div>

              {/* Description Panel */}
              <div 
                style={{ 
                  padding: '8px', 
                  fontSize: '11px', 
                  color: '#000000', 
                  lineHeight: '1.4',
                  backgroundColor: '#F1EFEA',
                  border: '1px inset #808080',
                  marginTop: '4px',
                  fontFamily: 'Courier New'
                }}
              >
                <strong>REGISTRO:</strong> {isVeilLifted ? selectedPhoto.title : selectedPhoto.clinicalTitle} | <strong>EXPEDIENTE:</strong> {isVeilLifted ? selectedPhoto.filename : selectedPhoto.clinicalFilename} | <strong>AUTOR:</strong> {selectedPhoto.author}
                <p style={{ marginTop: '5px', color: '#333333' }}>
                  {isVeilLifted ? selectedPhoto.description : selectedPhoto.clinicalDescription}
                </p>
              </div>

              {/* Windows Status Bar */}
              <div 
                style={{ 
                  border: '1px inset #FFFFFF', 
                  padding: '3px 6px', 
                  fontSize: '10px', 
                  color: '#404040', 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  marginTop: '4px',
                  backgroundColor: '#D4D0C8'
                }}
              >
                <span>Muestra: 100% de aumento</span>
                <span>Canal Cifrado Sanguis 1820</span>
                <span>Estado: Asepsia Confirmada</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
