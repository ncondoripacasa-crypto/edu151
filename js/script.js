/**
 * ============================================================
 * INFORMÁTICA BÁSICA EDU-151 - Universidad La Salle Bolivia
 * script.js - Lógica de Gamificación y Interactividad
 * ============================================================
 */

'use strict';

/* ═══════════════════════════════════════════════════════════
   1. ESTADO GLOBAL Y CONFIGURACIÓN
═══════════════════════════════════════════════════════════ */

const STATE_KEY = 'edu151_state';

const DEFAULT_STATE = {
  xp: 0,
  level: 1,
  completedLevels: [],
  earnedBadges: [],
  quizScores: [],
  labSolved: [],
  pcBuilt: false,
  pcScore: 0,
  studyTime: 0,           // en minutos
  sessionStart: null,
  totalCorrect: 0,
  totalAnswered: 0,
  theme: 'dark',
};

let state = loadState();

// Timer de estudio
let studyInterval = null;

/* ═══════════════════════════════════════════════════════════
   2. PERSISTENCIA EN LOCALSTORAGE
═══════════════════════════════════════════════════════════ */

function loadState() {
  try {
    const saved = localStorage.getItem(STATE_KEY);
    return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : { ...DEFAULT_STATE };
  } catch { return { ...DEFAULT_STATE }; }
}

function saveState() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) { console.warn('LocalStorage no disponible.', e); }
}

function resetState() {
  if (confirm('¿Estás seguro de que quieres reiniciar todo tu progreso?')) {
    state = { ...DEFAULT_STATE, theme: state.theme };
    saveState();
    location.reload();
  }
}

/* ═══════════════════════════════════════════════════════════
   3. DATOS DEL CONTENIDO
═══════════════════════════════════════════════════════════ */

// ── Componentes de Hardware ──────────────────────────────
const HARDWARE_PARTS = [
  {
    id: 'motherboard', icon: '🖥️', name: 'Placa Madre',
    hint: 'El cerebro central',
    desc: 'Circuito principal que conecta e integra todos los componentes de la computadora. Es la base de comunicación del sistema.',
    fact: 'También llamada "Motherboard" o "Mainboard". Determina los tipos de CPU y RAM compatibles.'
  },
  {
    id: 'cpu', icon: '⚡', name: 'Procesador (CPU)',
    hint: 'Unidad Central de Proceso',
    desc: 'Realiza millones de operaciones matemáticas por segundo. Interpreta y ejecuta todas las instrucciones del software.',
    fact: 'Intel Core i9 puede superar los 5 GHz. Cuantos más núcleos, más tareas simultáneas.'
  },
  {
    id: 'ram', icon: '🔋', name: 'Memoria RAM',
    hint: 'Memoria de trabajo',
    desc: 'Almacenamiento temporal ultrarrápido donde la CPU guarda datos e instrucciones en uso activo. Es volátil: pierde datos al apagarse.',
    fact: 'DDR5 puede alcanzar 6400 MT/s. 8GB es mínimo hoy, 16GB es el estándar recomendado.'
  },
  {
    id: 'ssd', icon: '💾', name: 'Disco SSD',
    hint: 'Almacenamiento rápido',
    desc: 'Solid State Drive: usa chips de memoria flash sin partes móviles. Extremadamente rápido y silencioso comparado con el HDD.',
    fact: 'Un SSD NVMe puede alcanzar 7000 MB/s de lectura. Hasta 10 veces más rápido que un HDD.'
  },
  {
    id: 'hdd', icon: '🗄️', name: 'Disco HDD',
    hint: 'Almacenamiento masivo',
    desc: 'Hard Disk Drive: almacena datos en platos magnéticos giratorios. Mayor capacidad a menor costo por GB que el SSD.',
    fact: 'Puede almacenar hasta 20 TB. Ideal para archivos grandes que no requieren acceso frecuente.'
  },
  {
    id: 'psu', icon: '🔌', name: 'Fuente de Poder',
    hint: 'Alimentación eléctrica',
    desc: 'Convierte la corriente alterna (AC) del tomacorriente en corriente continua (DC) regulada para alimentar todos los componentes.',
    fact: 'Se mide en Watts. Un PC de juegos puede necesitar 750W o más. La certificación 80+ garantiza eficiencia.'
  },
  {
    id: 'gpu', icon: '🎮', name: 'Tarjeta Gráfica',
    hint: 'Procesador visual',
    desc: 'GPU especializada en renderizar gráficos 2D y 3D. Esencial para juegos, diseño 3D, edición de video e IA.',
    fact: 'Las GPUs modernas tienen miles de núcleos CUDA. También se usan para minería de datos e IA.'
  },
  {
    id: 'nic', icon: '📡', name: 'Tarjeta de Red',
    hint: 'Conectividad',
    desc: 'Permite la comunicación del PC con redes locales (LAN) e internet. Puede ser Ethernet (cable) o WiFi (inalámbrico).',
    fact: 'WiFi 6E puede alcanzar 9.6 Gbps teóricos. Ethernet Gigabit es estándar en PCs modernos.'
  },
  {
    id: 'fan', icon: '💨', name: 'Sistema de Enfriamiento',
    hint: 'Control de temperatura',
    desc: 'Disipadores y ventiladores que mantienen componentes a temperatura segura. Incluye pasta térmica para mejorar la conducción de calor.',
    fact: 'Un CPU puede generar hasta 125W de calor. La refrigeración líquida es más eficiente para overclock.'
  },
  {
    id: 'case', icon: '🗃️', name: 'Gabinete (Case)',
    hint: 'Chasis de la PC',
    desc: 'Estructura metálica que aloja y protege todos los componentes. Proporciona organización de cables y flujo de aire.',
    fact: 'Los formatos ATX, Micro-ATX e ITX definen el tamaño de placa madre y gabinete compatibles.'
  }
];

// ── Software ─────────────────────────────────────────────
const SOFTWARE_DATA = {
  sistema: [
    {
      icon: '⚙️', name: 'Sistema Operativo', type: 'Software de Sistema',
      desc: 'Gestiona el hardware y proporciona servicios a las aplicaciones. Es la capa fundamental del software.',
      examples: ['Windows 11', 'Ubuntu Linux', 'macOS Ventura'],
      color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      icon: '🔧', name: 'Controladores (Drivers)', type: 'Software de Sistema',
      desc: 'Traducen las instrucciones del SO para que el hardware pueda ejecutarlas correctamente.',
      examples: ['Driver GPU NVIDIA', 'Driver de Audio', 'Driver USB'],
      color: 'linear-gradient(135deg, #8b5cf6, #6d28d9)'
    },
    {
      icon: '🛡️', name: 'BIOS / UEFI', type: 'Firmware del Sistema',
      desc: 'Primer software que se ejecuta al encender la PC. Inicializa el hardware y carga el SO.',
      examples: ['UEFI BIOS AMI', 'Phoenix BIOS', 'UEFI MSI Click'],
      color: 'linear-gradient(135deg, #f97316, #c2410c)'
    },
    {
      icon: '🔄', name: 'Gestión de Procesos', type: 'Función del SO',
      desc: 'El SO administra qué programas se ejecutan, cuándo y con qué prioridad, optimizando el uso de CPU.',
      examples: ['Planificador de tareas', 'Administrador de tareas', 'htop (Linux)'],
      color: 'linear-gradient(135deg, #22c55e, #15803d)'
    }
  ],
  aplicacion: [
    {
      icon: '📝', name: 'Procesadores de Texto', type: 'Software de Aplicación',
      desc: 'Permiten crear, editar y formatear documentos de texto con herramientas avanzadas.',
      examples: ['Microsoft Word', 'LibreOffice Writer', 'Google Docs'],
      color: 'linear-gradient(135deg, #3b82f6, #2563eb)'
    },
    {
      icon: '📊', name: 'Hojas de Cálculo', type: 'Software de Aplicación',
      desc: 'Organizan datos en tablas, permiten fórmulas matemáticas y visualización en gráficos.',
      examples: ['Microsoft Excel', 'Google Sheets', 'LibreOffice Calc'],
      color: 'linear-gradient(135deg, #22c55e, #16a34a)'
    },
    {
      icon: '🎨', name: 'Diseño Gráfico', type: 'Software de Aplicación',
      desc: 'Herramientas para crear imágenes, logotipos, ilustraciones y diseño digital.',
      examples: ['Adobe Photoshop', 'Canva', 'GIMP (gratuito)'],
      color: 'linear-gradient(135deg, #f97316, #dc2626)'
    },
    {
      icon: '🎓', name: 'Herramientas Educativas', type: 'Software Educativo',
      desc: 'Plataformas digitales diseñadas para facilitar el proceso de enseñanza-aprendizaje.',
      examples: ['Moodle', 'Google Classroom', 'Zoom', 'Kahoot'],
      color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    }
  ],
  utilitarios: [
    {
      icon: '🦠', name: 'Antivirus / Antimalware', type: 'Utilitario de Seguridad',
      desc: 'Detecta, bloquea y elimina software malicioso que amenaza la seguridad del sistema.',
      examples: ['Windows Defender', 'Kaspersky', 'Malwarebytes'],
      color: 'linear-gradient(135deg, #ef4444, #b91c1c)'
    },
    {
      icon: '🌐', name: 'Navegadores Web', type: 'Utilitario de Internet',
      desc: 'Permiten acceder a páginas web, servicios online y recursos de internet.',
      examples: ['Google Chrome', 'Mozilla Firefox', 'Microsoft Edge'],
      color: 'linear-gradient(135deg, #3b82f6, #0284c7)'
    },
    {
      icon: '🗜️', name: 'Compresores de Archivos', type: 'Utilitario de Sistema',
      desc: 'Reducen el tamaño de archivos y crean paquetes comprimidos para facilitar el almacenamiento y envío.',
      examples: ['WinRAR', '7-Zip', 'WinZip'],
      color: 'linear-gradient(135deg, #f59e0b, #d97706)'
    },
    {
      icon: '☁️', name: 'Almacenamiento en la Nube', type: 'Servicio Online',
      desc: 'Guardan archivos en servidores remotos permitiendo acceso desde cualquier dispositivo.',
      examples: ['Google Drive', 'OneDrive', 'Dropbox'],
      color: 'linear-gradient(135deg, #06b6d4, #0284c7)'
    }
  ]
};

// ── Sistemas Operativos ──────────────────────────────────
const OS_DATA = [
  {
    id: 'windows', logo: '🪟', name: 'Windows 11', share: '72% cuota mundial',
    desc: 'El sistema operativo de escritorio más popular del mundo, desarrollado por Microsoft.',
    ventajas: ['Compatibilidad universal de software', 'Gran base de usuarios y soporte', 'Mejor ecosistema de juegos', 'Interfaz familiar e intuitiva'],
    desventajas: ['Mayor costo de licencia', 'Más vulnerable a malware', 'Consume más recursos', 'Actualizaciones forzadas'],
    caracteristicas: ['Interfaz gráfica avanzada (GUI)', 'Microsoft Store integrada', 'Windows Subsystem for Linux', 'DirectX 12 para gráficos']
  },
  {
    id: 'linux', logo: '🐧', name: 'Linux (Ubuntu)', share: '3% escritorio / 90% servidores',
    desc: 'Sistema operativo de código abierto, gratuito, altamente personalizable y seguro.',
    ventajas: ['Completamente gratuito', 'Altamente seguro y estable', 'Código abierto y personalizable', 'Ideal para programación y servidores'],
    desventajas: ['Curva de aprendizaje mayor', 'Menos software comercial', 'Menor compatibilidad de juegos', 'Requiere conocimientos técnicos'],
    caracteristicas: ['Núcleo (Kernel) Linux', 'Sistema de permisos avanzado', 'Terminal de comandos potente', 'Múltiples distribuciones (distros)']
  },
  {
    id: 'macos', logo: '🍎', name: 'macOS Sonoma', share: '15% cuota mundial',
    desc: 'Sistema operativo exclusivo de Apple, diseñado para Mac. Conocido por su elegancia y estabilidad.',
    ventajas: ['Integración perfecta con hardware Apple', 'Alta seguridad y privacidad', 'Experiencia de usuario premium', 'Excelente para diseño y edición'],
    desventajas: ['Solo disponible en hardware Apple', 'Precio elevado del hardware', 'Menos opciones de personalización', 'Ecosistema cerrado'],
    caracteristicas: ['Basado en UNIX (Darwin)', 'Integración con iPhone e iPad', 'Final Cut Pro y Logic Pro', 'Arquitectura Apple Silicon (M-series)']
  },
  {
    id: 'android', logo: '🤖', name: 'Android', share: '72% móviles globales',
    desc: 'Sistema operativo móvil desarrollado por Google, basado en Linux. El más usado en smartphones.',
    ventajas: ['Gran variedad de dispositivos', 'Altamente personalizable', 'Google Play Store con millones de apps', 'Código abierto (AOSP)'],
    desventajas: ['Fragmentación entre versiones', 'Actualizaciones tardías según fabricante', 'Mayor riesgo de malware en Play Store', 'Consumo de batería variable'],
    caracteristicas: ['Basado en kernel Linux', 'Asistente Google integrado', 'Soporte multi-dispositivo', 'NFC, AR y sensores avanzados']
  },
  {
    id: 'ios', logo: '📱', name: 'iOS / iPadOS', share: '27% móviles globales',
    desc: 'Sistema operativo de Apple para iPhone y iPad. Reconocido por su fluidez y seguridad.',
    ventajas: ['Alta seguridad y privacidad', 'Actualizaciones garantizadas por años', 'Ecosistema apps de calidad', 'Rendimiento optimizado hardware-software'],
    desventajas: ['Exclusivo de Apple (cerrado)', 'Precio elevado de dispositivos', 'Menos personalización', 'Sin carga lateral de apps'],
    caracteristicas: ['App Store con revisión estricta', 'Face ID y Touch ID avanzado', 'AirDrop y Continuity con Mac', 'ARKit para realidad aumentada']
  }
];

// ── Casos de Laboratorio ─────────────────────────────────
const LAB_CASES = [
  {
    id: 'no-power',
    icon: '🔴',
    title: 'La computadora no enciende',
    difficulty: 'Fácil',
    diffClass: 'diff-easy',
    scenario: 'El estudiante presiona el botón de encendido pero la computadora no responde. No hay luces ni sonidos.',
    options: ['Verificar conexión del cable de poder al tomacorriente y al PC', 'Reinstalar el sistema operativo', 'Actualizar los drivers de video', 'Formatear el disco duro'],
    correct: 0,
    explanation: '✅ ¡Correcto! Lo primero siempre es verificar la alimentación eléctrica: el cable de poder, el interruptor de la fuente de poder y el tomacorriente.'
  },
  {
    id: 'no-internet',
    icon: '📡',
    title: 'No hay conexión a internet',
    difficulty: 'Fácil',
    diffClass: 'diff-easy',
    scenario: 'El estudiante puede encender la PC pero el navegador dice "Sin conexión a internet". Los demás en la casa sí tienen internet.',
    options: ['Llamar a cambiar el computador', 'Verificar el cable de red o reconectar el WiFi y reiniciar el router', 'Desinstalar el sistema operativo', 'Comprar una nueva tarjeta de red inmediatamente'],
    correct: 1,
    explanation: '✅ ¡Exacto! Primero verificar la conexión física (cable) o WiFi, luego reiniciar el router. Si funciona en otros dispositivos, es un problema local de la PC.'
  },
  {
    id: 'no-keyboard',
    icon: '⌨️',
    title: 'El teclado no funciona',
    difficulty: 'Medio',
    diffClass: 'diff-medium',
    scenario: 'El teclado USB conectado no responde. La computadora enciende normalmente pero no detecta el teclado.',
    options: ['Reinstalar Windows completamente', 'Desconectar y reconectar el USB, probar en otro puerto, o reiniciar el PC', 'Comprar una computadora nueva', 'Reformatear el disco duro'],
    correct: 1,
    explanation: '✅ ¡Perfecto! El primer paso es desconectar/reconectar y probar otro puerto USB. Si persiste, probar en otra PC para saber si es el teclado o el puerto.'
  },
  {
    id: 'black-screen',
    icon: '🖥️',
    title: 'Pantalla en negro',
    difficulty: 'Difícil',
    diffClass: 'diff-hard',
    scenario: 'La PC enciende (se escuchan ventiladores y luces LED activas) pero el monitor muestra una pantalla completamente negra.',
    options: ['Comprar un monitor nuevo de inmediato', 'Verificar cable de video, probar otro monitor, revisar la tarjeta gráfica reinsertada', 'Llamar al fabricante y esperar', 'Reinstalar todos los drivers antes de revisar hardware'],
    correct: 1,
    explanation: '✅ ¡Correcto! Si la PC enciende pero no hay imagen, revisar el cable de video (HDMI/DP), el monitor (con otro dispositivo) y la tarjeta gráfica (reinsertarla). Podría ser falla de GPU o monitor.'
  },
  {
    id: 'slow-pc',
    icon: '🐢',
    title: 'Equipo muy lento',
    difficulty: 'Medio',
    diffClass: 'diff-medium',
    scenario: 'La computadora tarda mucho en abrir programas, el sistema operativo va muy lento y el ventilador suena constantemente.',
    options: ['Limpiar el polvo del interior, cerrar programas innecesarios, verificar virus y desfragmentar o revisar el SSD/HDD', 'Comprar más monitores para dividir la carga', 'Actualizar el navegador web', 'Cambiar el fondo de pantalla a un color oscuro'],
    correct: 0,
    explanation: '✅ ¡Exacto! Un PC lento puede deberse a: sobrecalentamiento (polvo), RAM insuficiente, malware, inicio con muchos programas, o disco duro degradado. Diagnosticar paso a paso.'
  },
  {
    id: 'virus',
    icon: '🦠',
    title: 'Sospecha de virus informático',
    difficulty: 'Difícil',
    diffClass: 'diff-hard',
    scenario: 'Aparecen ventanas emergentes extrañas, el PC va lento, el antivirus fue desactivado y aparecen íconos desconocidos en el escritorio.',
    options: ['Ignorar los síntomas y continuar usando el PC normalmente', 'Desconectar de internet, ejecutar escaneo con antivirus actualizado y, si persiste, restaurar el sistema o reinstalar el SO', 'Instalar más programas para compensar', 'Apagar y no encender más el equipo'],
    correct: 1,
    explanation: '✅ ¡Perfecto! Ante sospecha de virus: 1) Desconectar de internet. 2) Escanear con antivirus. 3) Usar Malwarebytes. 4) Si persiste, restaurar punto anterior o reinstalar el SO.'
  }
];

// ── Quiz ─────────────────────────────────────────────────
const QUIZ_QUESTIONS = [
  {
    q: '¿Qué componente de la computadora se conoce como el "cerebro" del sistema y ejecuta todas las instrucciones?',
    options: ['Memoria RAM', 'Procesador (CPU)', 'Disco Duro', 'Tarjeta Gráfica'],
    correct: 1,
    explanation: 'La CPU (Central Processing Unit) o Procesador es el cerebro de la computadora. Ejecuta las instrucciones de los programas realizando millones de operaciones por segundo.',
    points: 100
  },
  {
    q: '¿Cuál es la diferencia principal entre un SSD y un HDD?',
    options: ['El SSD consume más energía', 'El HDD es más rápido que el SSD', 'El SSD usa chips de memoria flash sin partes móviles, el HDD usa platos magnéticos giratorios', 'Son exactamente iguales'],
    correct: 2,
    explanation: 'El SSD (Solid State Drive) usa memoria flash y es hasta 10 veces más rápido que el HDD (Hard Disk Drive), que usa discos magnéticos mecánicos con partes móviles.',
    points: 150
  },
  {
    q: '¿Qué es la memoria RAM?',
    options: ['Un tipo de disco duro permanente', 'Memoria temporal de trabajo que almacena datos en uso activo, volátil al apagarse', 'Un procesador gráfico', 'El sistema operativo de la PC'],
    correct: 1,
    explanation: 'La RAM (Random Access Memory) es memoria volátil y temporal. Almacena los datos e instrucciones que la CPU necesita en tiempo real. Al apagar el PC, se borra su contenido.',
    points: 100
  },
  {
    q: '¿Cuál de los siguientes es un ejemplo de Software de Sistema?',
    options: ['Microsoft Word', 'Google Chrome', 'El Sistema Operativo Windows', 'Adobe Photoshop'],
    correct: 2,
    explanation: 'El Sistema Operativo (Windows, Linux, macOS) es Software de Sistema porque gestiona el hardware y proporciona la plataforma para que funcionen las aplicaciones.',
    points: 100
  },
  {
    q: '¿Qué función tiene la fuente de poder (PSU) en una computadora?',
    options: ['Procesar gráficos para el monitor', 'Conectar la PC a internet', 'Convertir la corriente alterna AC en corriente continua DC regulada para los componentes', 'Almacenar los archivos del usuario'],
    correct: 2,
    explanation: 'La PSU (Power Supply Unit) convierte la corriente alterna (AC) del tomacorriente en corriente continua (DC) a voltajes específicos (3.3V, 5V, 12V) que necesitan los componentes internos.',
    points: 150
  },
  {
    q: '¿Qué sistema operativo tiene mayor cuota de mercado en servidores web?',
    options: ['Windows Server', 'Linux', 'macOS', 'Android'],
    correct: 1,
    explanation: 'Linux domina los servidores con más del 90% de cuota de mercado por su estabilidad, seguridad, código abierto y bajo costo. La mayoría de la internet corre sobre Linux.',
    points: 150
  },
  {
    q: '¿Qué es la Placa Madre (Motherboard)?',
    options: ['El dispositivo de almacenamiento principal', 'El programa que arranca el sistema', 'El circuito principal que interconecta todos los componentes de la computadora', 'El ventilador del procesador'],
    correct: 2,
    explanation: 'La Placa Madre es el circuito impreso principal. Contiene los slots para CPU, RAM, GPU y conecta mediante buses todos los componentes, permitiendo su comunicación.',
    points: 100
  },
  {
    q: '¿Cuál es el primer paso recomendado cuando una computadora no enciende?',
    options: ['Formatear el disco duro', 'Reinstalar el sistema operativo', 'Verificar la conexión del cable de alimentación eléctrica', 'Comprar una computadora nueva'],
    correct: 2,
    explanation: 'El diagnóstico siempre empieza por lo más básico: verificar si el cable de poder está bien conectado tanto al tomacorriente como a la fuente de poder del PC.',
    points: 100
  },
  {
    q: '¿Qué tipo de software es un antivirus?',
    options: ['Software de Sistema', 'Software Utilitario de Seguridad', 'Software Educativo', 'Hardware de red'],
    correct: 1,
    explanation: 'Un antivirus es un Software Utilitario de Seguridad que detecta, bloquea y elimina programas maliciosos (malware, virus, troyanos, ransomware) del sistema.',
    points: 100
  },
  {
    q: '¿Cuál de los siguientes NO es un dispositivo de entrada?',
    options: ['Teclado', 'Mouse', 'Monitor', 'Micrófono'],
    correct: 2,
    explanation: 'El Monitor es un dispositivo de SALIDA porque muestra información al usuario. Los dispositivos de entrada (teclado, mouse, micrófono) envían datos hacia la computadora.',
    points: 150
  }
];

// ── Insignias ────────────────────────────────────────────
const BADGES = [
  {
    id: 'explorer', emoji: '🚀', name: 'Explorador Digital',
    desc: 'Comenzaste tu aventura en el mundo de la informática',
    requirement: 'Iniciar la plataforma'
  },
  {
    id: 'hardware_expert', emoji: '🔩', name: 'Experto en Hardware',
    desc: 'Conociste todos los componentes físicos de una computadora',
    requirement: 'Ver todas las flip cards de hardware'
  },
  {
    id: 'software_expert', emoji: '💻', name: 'Experto en Software',
    desc: 'Dominaste los conceptos de software de sistema y aplicación',
    requirement: 'Explorar todos los módulos de software'
  },
  {
    id: 'technician', emoji: '🛠️', name: 'Técnico Junior',
    desc: 'Ensamblaste exitosamente tu primera PC virtual',
    requirement: 'Completar el simulador de armado de PC'
  },
  {
    id: 'troubleshooter', emoji: '🔍', name: 'Solucionador de Problemas',
    desc: 'Resolviste todos los casos del laboratorio de soporte técnico',
    requirement: 'Resolver todos los casos del laboratorio'
  },
  {
    id: 'master', emoji: '🎓', name: 'Maestro de Informática Básica',
    desc: '¡Completaste toda la unidad temática EDU-151!',
    requirement: 'Completar el quiz con 70% o más de aciertos'
  }
];

// ── Recursos Educativos ──────────────────────────────────
const RESOURCES = [
  {
    icon: '📄', iconBg: 'linear-gradient(135deg, #ef4444, #b91c1c)',
    type: 'PDF', title: 'Guía Completa de Hardware',
    desc: 'Documento de referencia con todos los componentes, especificaciones y diagramas visuales.',
    action: 'Ver Guía →', link: '#'
  },
  {
    icon: '🎥', iconBg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    type: 'Video Tutorial', title: 'Cómo Armar una PC Paso a Paso',
    desc: 'Video tutorial completo mostrando el proceso de ensamblado de una computadora real.',
    action: 'Ver Video →', link: 'https://www.youtube.com/watch?v=IhX0fOUYd8Q'
  },
  {
    icon: '🖼️', iconBg: 'linear-gradient(135deg, #22c55e, #15803d)',
    type: 'Infografía', title: 'Mapa de Componentes de PC',
    desc: 'Infografía visual con todos los componentes de hardware y su función explicada gráficamente.',
    action: 'Ver Infografía →', link: '#'
  },
  {
    icon: '📚', iconBg: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    type: 'Guía de Estudio', title: 'Sistemas Operativos: Comparativa',
    desc: 'Análisis detallado de Windows, Linux, macOS, Android e iOS con tablas comparativas.',
    action: 'Ver Guía →', link: '#'
  },
  {
    icon: '🔗', iconBg: 'linear-gradient(135deg, #f97316, #c2410c)',
    type: 'Recurso Online', title: 'Khan Academy - Computación',
    desc: 'Plataforma gratuita con lecciones interactivas sobre informática básica en español.',
    action: 'Acceder →', link: 'https://es.khanacademy.org/computing'
  },
  {
    icon: '🎮', iconBg: 'linear-gradient(135deg, #06b6d4, #0284c7)',
    type: 'Simulador', title: 'PCPartPicker - Constructor Virtual',
    desc: 'Herramienta online para simular la selección y compatibilidad de piezas de PC.',
    action: 'Explorar →', link: 'https://pcpartpicker.com'
  }
];

// ── Componentes del Simulador ────────────────────────────
const PC_PARTS_SIM = [
  { id: 'sim_motherboard', icon: '🖥️', label: 'Placa Madre', sub: 'ATX, Socket AM5', desc: '¡La Placa Madre es la base de todo! Conecta CPU, RAM y todos los periféricos.', points: 100 },
  { id: 'sim_cpu', icon: '⚡', label: 'Procesador CPU', sub: 'AMD Ryzen 9, 5GHz', desc: '¡Excelente! El CPU es el cerebro de la PC. Va directo en el socket de la placa madre.', points: 150 },
  { id: 'sim_ram', icon: '🔋', label: 'Memoria RAM', sub: '16GB DDR5', desc: '¡Perfecto! La RAM va en los slots DIMM de la placa madre. 16GB es ideal para multitarea.', points: 100 },
  { id: 'sim_ssd', icon: '💾', label: 'Disco SSD NVMe', sub: '1TB, 7000 MB/s', desc: '¡Genial! El SSD NVMe va en el slot M.2 de la placa madre. Velocidad máxima de almacenamiento.', points: 100 },
  { id: 'sim_gpu', icon: '🎮', label: 'Tarjeta Gráfica', sub: 'RTX 4070, 12GB VRAM', desc: '¡Increíble! La GPU va en el slot PCIe x16. Renderiza todos los gráficos de tu pantalla.', points: 150 },
  { id: 'sim_psu', icon: '🔌', label: 'Fuente de Poder', sub: '750W, 80+ Gold', desc: '¡Muy bien! La PSU alimenta todos los componentes. 750W es suficiente para esta build.', points: 100 },
];

/* ═══════════════════════════════════════════════════════════
   4. INICIALIZACIÓN Y ARRANQUE
═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderHardwareCards();
  renderSoftware();
  renderLearningMap();
  renderOSSection();
  renderLabCases();
  renderBadges();
  renderResources();
  renderStats();
  initQuiz();
  initPCBuilder();
  initParticles();
  initScrollObserver();
  initStudyTimer();
  initHeroAnimations();
  checkFirstVisit();
});

/* ═══════════════════════════════════════════════════════════
   5. TEMA (MODO OSCURO / CLARO)
═══════════════════════════════════════════════════════════ */

function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
  saveState();
}

function updateThemeIcon() {
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
}

/* ═══════════════════════════════════════════════════════════
   6. HERO ANIMATIONS
═══════════════════════════════════════════════════════════ */

function initHeroAnimations() {
  // Animación de escritura del código en la pantalla
  const codeLines = document.querySelectorAll('.code-line');
  codeLines.forEach((line, i) => {
    line.style.animationDelay = `${i * 0.4}s`;
  });

  // Contador de progreso del hero
  const heroFill = document.querySelector('.hero-progress-fill');
  if (heroFill) {
    setTimeout(() => {
      const pct = Math.min(100, Math.round((state.xp / 1000) * 100));
      heroFill.style.width = `${pct}%`;
    }, 500);
  }

  // Estadísticas de hero
  animateCounter('heroXpCount', state.xp);
  animateCounter('heroLevelCount', state.level);
  const pc = document.getElementById('heroCompletedCount');
  if (pc) pc.textContent = state.completedLevels.length;
}

function animateCounter(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 40);
}

/* ═══════════════════════════════════════════════════════════
   7. PARTÍCULAS HERO
═══════════════════════════════════════════════════════════ */

function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = 20;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.width = p.style.height = `${Math.random() * 4 + 2}px`;
    p.style.animationDuration = `${Math.random() * 10 + 8}s`;
    p.style.animationDelay = `${Math.random() * 10}s`;
    p.style.opacity = Math.random() * 0.6 + 0.2;
    container.appendChild(p);
  }
}

/* ═══════════════════════════════════════════════════════════
   8. MAPA DE APRENDIZAJE
═══════════════════════════════════════════════════════════ */

const LEVELS = [
  { num: 1, title: 'Introducción al Hardware', desc: 'Conceptos fundamentales de los componentes físicos de una PC', icon: '🖥️', badge: '🔩' },
  { num: 2, title: 'Dispositivos de Entrada', desc: 'Teclado, mouse, micrófono, cámara y más', icon: '⌨️', badge: '⌨️' },
  { num: 3, title: 'Dispositivos de Salida', desc: 'Monitor, impresora, parlantes y proyectores', icon: '🖨️', badge: '🖨️' },
  { num: 4, title: 'Procesamiento de Datos', desc: 'CPU, ciclos de reloj, núcleos y rendimiento', icon: '⚡', badge: '⚡' },
  { num: 5, title: 'Almacenamiento', desc: 'SSD, HDD, memorias USB y almacenamiento en la nube', icon: '💾', badge: '💾' },
  { num: 6, title: 'Armado y Desarmado de PC', desc: 'Proceso de ensamblaje paso a paso con seguridad', icon: '🔧', badge: '🛠️' },
  { num: 7, title: 'Software de Sistema', desc: 'Sistemas operativos, drivers y BIOS', icon: '⚙️', badge: '⚙️' },
  { num: 8, title: 'Software de Aplicación', desc: 'Herramientas ofimáticas, educativas y de diseño', icon: '💻', badge: '💻' },
  { num: 9, title: 'Sistemas Operativos', desc: 'Comparativa Windows, Linux, macOS, Android e iOS', icon: '🖥️', badge: '🖥️' },
  { num: 10, title: 'Solución de Problemas', desc: 'Diagnóstico y resolución de fallas comunes', icon: '🔍', badge: '🏆' },
];

function renderLearningMap() {
  const container = document.getElementById('levelMap');
  if (!container) return;

  container.innerHTML = LEVELS.map((lv, idx) => {
    const isCompleted = state.completedLevels.includes(lv.num);
    const isUnlocked = lv.num === 1 || state.completedLevels.includes(lv.num - 1) || isCompleted;
    const dotClass = isCompleted ? 'completed' : isUnlocked ? 'unlocked' : 'locked';
    const cardClass = isCompleted ? 'done' : isUnlocked ? 'active' : '';
    const badgeText = isCompleted ? `✓ ${lv.badge} Completado` : isUnlocked ? '▶ Disponible' : '🔒 Bloqueado';
    const badgeClass = isCompleted ? 'earned' : isUnlocked ? 'available' : 'locked';

    return `
      <div class="level-node fade-in stagger-${(idx % 5) + 1}" id="levelNode${lv.num}">
        <div class="level-dot ${dotClass}" onclick="unlockLevel(${lv.num})" title="Nivel ${lv.num}: ${lv.title}">
          ${isCompleted ? '✓' : isUnlocked ? lv.icon : '🔒'}
        </div>
        <div class="level-card ${cardClass}" onclick="unlockLevel(${lv.num})">
          <div class="level-number">NIVEL ${lv.num}</div>
          <div class="level-title">${lv.title}</div>
          <div class="level-desc">${lv.desc}</div>
          <span class="level-badge ${badgeClass}">${badgeText}</span>
        </div>
      </div>`;
  }).join('');
}

function unlockLevel(num) {
  const isCompleted = state.completedLevels.includes(num);
  const isUnlocked = num === 1 || state.completedLevels.includes(num - 1) || isCompleted;

  if (!isUnlocked) {
    showToast('🔒 Nivel bloqueado', `Completa el nivel ${num - 1} primero`, 'warning');
    return;
  }

  if (!isCompleted) {
    state.completedLevels.push(num);
    addXP(LEVELS[num - 1] ? 80 : 50);
    saveState();
    renderLearningMap();
    updateNavStats();
    showToast('✨ ¡Nivel desbloqueado!', `${LEVELS[num - 1].title} completado`, 'success');
    triggerConfetti();

    if (num === 10) earnBadge('master');
    if (num === 6) earnBadge('technician');
  } else {
    showToast('ℹ️ Nivel completado', `Ya completaste el Nivel ${num}`, 'info');
  }
}

/* ═══════════════════════════════════════════════════════════
   9. MÓDULO HARDWARE - FLIP CARDS
═══════════════════════════════════════════════════════════ */

let flippedCards = new Set();

function renderHardwareCards() {
  const grid = document.getElementById('hardwareGrid');
  if (!grid) return;

  grid.innerHTML = HARDWARE_PARTS.map((part, i) => `
    <div class="flip-card fade-in stagger-${(i % 5) + 1}" onclick="onFlipCard('${part.id}')" id="card_${part.id}" tabindex="0" role="button" aria-label="Componente: ${part.name}. Haz clic para ver información.">
      <div class="flip-card-inner" id="inner_${part.id}">
        <div class="flip-card-front">
          <div class="component-icon">${part.icon}</div>
          <div class="component-name">${part.name}</div>
          <div class="component-hint">${part.hint}</div>
          <div class="flip-hint">👆 Haz clic para ver más</div>
        </div>
        <div class="flip-card-back">
          <div class="back-title">${part.name}</div>
          <div class="back-desc">${part.desc}</div>
          <div class="back-fact">💡 Dato: ${part.fact}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function onFlipCard(id) {
  const inner = document.getElementById(`inner_${id}`);
  if (!inner) return;

  const isFlipped = inner.style.transform === 'rotateY(180deg)';
  inner.style.transform = isFlipped ? '' : 'rotateY(180deg)';

  if (!isFlipped && !flippedCards.has(id)) {
    flippedCards.add(id);
    addXP(10);
    updateNavStats();
    saveState();

    if (flippedCards.size === HARDWARE_PARTS.length) {
      setTimeout(() => earnBadge('hardware_expert'), 500);
    }
  }
}

/* ═══════════════════════════════════════════════════════════
   10. MÓDULO SOFTWARE - TABS
═══════════════════════════════════════════════════════════ */

let swTabsVisited = new Set();

function renderSoftware() {
  renderSoftwareTab('sistema');
  renderSoftwareTab('aplicacion');
  renderSoftwareTab('utilitarios');
}

function renderSoftwareTab(category) {
  const panel = document.getElementById(`sw_${category}`);
  if (!panel) return;
  const grid = panel.querySelector('.software-grid');
  if (!grid) return;
  const items = SOFTWARE_DATA[category] || [];

  grid.innerHTML = items.map(item => `
    <div class="software-item fade-in">
      <div class="software-item-header">
        <div class="sw-icon" style="background: ${item.color}">${item.icon}</div>
        <div>
          <div class="sw-item-name">${item.name}</div>
          <div class="sw-item-type">${item.type}</div>
        </div>
      </div>
      <div class="sw-item-desc">${item.desc}</div>
      <div class="sw-examples">
        ${item.examples.map(ex => `<span class="sw-tag">${ex}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function switchSoftwareTab(tab) {
  document.querySelectorAll('.sw-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.software-panel').forEach(p => p.classList.remove('active'));

  const btn = document.getElementById(`tab_${tab}`);
  const panel = document.getElementById(`sw_${tab}`);
  if (btn) btn.classList.add('active');
  if (panel) panel.classList.add('active');

  swTabsVisited.add(tab);
  addXP(15);
  updateNavStats();
  saveState();

  if (swTabsVisited.size === 3) {
    setTimeout(() => earnBadge('software_expert'), 500);
  }
}

/* ═══════════════════════════════════════════════════════════
   11. SIMULADOR ARMADO DE PC
═══════════════════════════════════════════════════════════ */

let placedParts = new Set();
let pcBuildScore = state.pcScore || 0;
let draggedPart = null;

function initPCBuilder() {
  const cabinet = document.getElementById('pcCabinet');
  if (!cabinet) return;

  // Eventos de drag-and-drop escritorio
  cabinet.addEventListener('dragover', e => { e.preventDefault(); cabinet.classList.add('dragover'); });
  cabinet.addEventListener('dragleave', () => cabinet.classList.remove('dragover'));
  cabinet.addEventListener('drop', e => {
    e.preventDefault();
    cabinet.classList.remove('dragover');
    const partId = e.dataTransfer.getData('text/plain');
    if (partId) placePart(partId);
  });

  // Cargar partes ya colocadas del estado guardado
  if (state.pcBuilt) {
    PC_PARTS_SIM.forEach(p => {
      placedParts.add(p.id);
      markPartAsPlaced(p.id);
      addPartToCabinet(p);
    });
    pcBuildScore = state.pcScore;
    updateBuilderUI();
  }

  renderPartsList();
}

function renderPartsList() {
  const panel = document.getElementById('partsPanel');
  if (!panel) return;

  panel.innerHTML = PC_PARTS_SIM.map(part => {
    const isPlaced = placedParts.has(part.id);
    return `
      <div class="part-item ${isPlaced ? 'placed' : ''}"
           id="part_${part.id}"
           draggable="${!isPlaced}"
           onclick="clickToPlace('${part.id}')"
           ondragstart="onDragStart(event, '${part.id}')"
           ondragend="onDragEnd(event)"
           title="${isPlaced ? 'Ya instalado ✓' : 'Clic o arrastra para instalar'}">
        <span class="part-icon">${part.icon}</span>
        <div>
          <div class="part-label">${part.label}</div>
          <div class="part-sublabel">${part.sub}</div>
        </div>
        ${isPlaced ? '<span style="margin-left:auto;color:#4ade80">✓</span>' : ''}
      </div>`;
  }).join('');
}

function onDragStart(e, partId) {
  draggedPart = partId;
  e.dataTransfer.setData('text/plain', partId);
  document.getElementById(`part_${partId}`)?.classList.add('dragging');
}

function onDragEnd(e) {
  if (draggedPart) {
    document.getElementById(`part_${draggedPart}`)?.classList.remove('dragging');
    draggedPart = null;
  }
}

function clickToPlace(partId) {
  if (!placedParts.has(partId)) placePart(partId);
}

function placePart(partId) {
  if (placedParts.has(partId)) {
    showToast('ℹ️ Ya instalado', 'Este componente ya está en el gabinete', 'info');
    return;
  }

  const part = PC_PARTS_SIM.find(p => p.id === partId);
  if (!part) return;

  placedParts.add(partId);
  pcBuildScore += part.points;
  state.pcScore = pcBuildScore;

  // Ocultar label vacío
  const label = document.getElementById('cabinetLabel');
  if (label && placedParts.size === 1) label.classList.add('hidden');

  addPartToCabinet(part);
  markPartAsPlaced(partId);
  updateBuilderUI();

  showToast(`${part.icon} ¡Instalado!`, part.desc, 'success');
  addXP(part.points / 2);
  updateNavStats();

  if (placedParts.size === PC_PARTS_SIM.length) {
    state.pcBuilt = true;
    saveState();
    setTimeout(() => {
      earnBadge('technician');
      updateBuilderMessage('🎉 ¡Tu PC está completamente ensamblada! ¡Excelente trabajo!');
      triggerConfetti();
    }, 400);
  } else {
    saveState();
  }
}

function addPartToCabinet(part) {
  const cabinet = document.getElementById('pcCabinet');
  if (!cabinet) return;

  const el = document.createElement('div');
  el.className = 'placed-part';
  el.id = `placed_${part.id}`;
  el.innerHTML = `
    <span class="placed-part-icon">${part.icon}</span>
    <div>
      <div class="placed-part-name">${part.label}</div>
      <div class="placed-part-info">${part.sub}</div>
    </div>
    <span class="placed-check">✓</span>`;
  cabinet.appendChild(el);
}

function markPartAsPlaced(partId) {
  const item = document.getElementById(`part_${partId}`);
  if (item) { item.classList.add('placed'); item.draggable = false; }
}

function updateBuilderUI() {
  const scoreEl = document.getElementById('builderScore');
  if (scoreEl) scoreEl.textContent = pcBuildScore;
  updateBuilderMessage(getBuilderMessage());
}

function getBuilderMessage() {
  const total = PC_PARTS_SIM.length;
  const placed = placedParts.size;
  if (placed === 0) return '⬇️ Arrastra o haz clic en los componentes para instalarlos...';
  if (placed < total / 2) return `🔧 ¡Buen inicio! Has instalado ${placed} de ${total} componentes`;
  if (placed < total) return `⚡ ¡Casi lista! Faltan ${total - placed} componentes más`;
  return '🎉 ¡PC completamente ensamblada! ¡Excelente trabajo de técnico!';
}

function updateBuilderMessage(msg) {
  const el = document.getElementById('builderMessage');
  if (el) el.textContent = msg;
}

function resetPCBuilder() {
  placedParts.clear();
  pcBuildScore = 0;
  state.pcScore = 0;
  state.pcBuilt = false;

  const cabinet = document.getElementById('pcCabinet');
  if (cabinet) {
    document.querySelectorAll('.placed-part').forEach(el => el.remove());
    const label = document.getElementById('cabinetLabel');
    if (label) label.classList.remove('hidden');
  }

  renderPartsList();
  updateBuilderUI();
  saveState();
  showToast('🔄 Reiniciado', 'El simulador fue reiniciado', 'info');
}

/* ═══════════════════════════════════════════════════════════
   12. SISTEMAS OPERATIVOS
═══════════════════════════════════════════════════════════ */

function renderOSSection() {
  const grid = document.getElementById('osGrid');
  if (!grid) return;

  grid.innerHTML = OS_DATA.map(os => `
    <div class="os-card fade-in" id="os_${os.id}" onclick="showOSDetail('${os.id}')" tabindex="0" role="button" aria-label="Sistema operativo: ${os.name}">
      <div class="os-logo">${os.logo}</div>
      <div class="os-name">${os.name}</div>
      <div class="os-share">${os.share}</div>
    </div>
  `).join('');
}

function showOSDetail(id) {
  const os = OS_DATA.find(o => o.id === id);
  if (!os) return;

  document.querySelectorAll('.os-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`os_${id}`);
  if (card) card.classList.add('active');

  const panel = document.getElementById('osDetailPanel');
  if (!panel) return;

  panel.innerHTML = `
    <div class="os-detail-header">
      <span class="os-detail-logo">${os.logo}</span>
      <div>
        <div class="os-detail-name">${os.name}</div>
        <div class="os-detail-desc">${os.desc}</div>
      </div>
    </div>
    <div class="os-detail-cols">
      <div class="os-col ventajas">
        <h4>Ventajas</h4>
        <ul>${os.ventajas.map(v => `<li>${v}</li>`).join('')}</ul>
      </div>
      <div class="os-col desventajas">
        <h4>Desventajas</h4>
        <ul>${os.desventajas.map(d => `<li>${d}</li>`).join('')}</ul>
      </div>
      <div class="os-col caracteristicas">
        <h4>Características</h4>
        <ul>${os.caracteristicas.map(c => `<li>${c}</li>`).join('')}</ul>
      </div>
    </div>`;
  panel.classList.add('active');
  addXP(10);
  updateNavStats();
  saveState();
}

/* ═══════════════════════════════════════════════════════════
   13. LABORATORIO DE PROBLEMAS
═══════════════════════════════════════════════════════════ */

function renderLabCases() {
  const container = document.getElementById('labCasesGrid');
  if (!container) return;

  container.innerHTML = LAB_CASES.map(c => `
    <div class="lab-case fade-in" id="labCase_${c.id}">
      <div class="lab-case-header">
        <span class="lab-case-icon">${c.icon}</span>
        <span class="lab-case-title">${c.title}</span>
        <span class="lab-case-difficulty ${c.diffClass}">${c.difficulty}</span>
      </div>
      <div class="lab-case-body">
        <p class="lab-scenario">${c.scenario}</p>
        <div class="lab-options">
          ${c.options.map((opt, i) => `
            <div class="lab-option" id="labOpt_${c.id}_${i}" onclick="checkLabAnswer('${c.id}', ${i})" tabindex="0" role="button">
              <span class="lab-option-letter">${String.fromCharCode(65 + i)}</span>
              <span>${opt}</span>
            </div>`).join('')}
        </div>
        <div class="lab-feedback" id="labFeedback_${c.id}"></div>
      </div>
    </div>
  `).join('');
}

function checkLabAnswer(caseId, selectedIdx) {
  const c = LAB_CASES.find(x => x.id === caseId);
  if (!c) return;

  if (state.labSolved.includes(caseId)) {
    showToast('ℹ️ Ya resuelto', 'Ya respondiste este caso', 'info');
    return;
  }

  const isCorrect = selectedIdx === c.correct;

  // Desactivar opciones
  c.options.forEach((_, i) => {
    const opt = document.getElementById(`labOpt_${caseId}_${i}`);
    if (opt) {
      opt.classList.add('disabled');
      if (i === c.correct) opt.classList.add('correct');
      else if (i === selectedIdx && !isCorrect) opt.classList.add('wrong');
    }
  });

  const feedback = document.getElementById(`labFeedback_${caseId}`);
  if (feedback) {
    feedback.textContent = isCorrect ? c.explanation : `❌ Incorrecto. ${c.explanation}`;
    feedback.className = `lab-feedback show ${isCorrect ? 'ok' : 'fail'}`;
  }

  if (isCorrect) {
    state.labSolved.push(caseId);
    state.totalCorrect++;
    addXP(120);
    showToast('✅ ¡Correcto!', 'Solución aplicada con éxito. +120 XP', 'success');
    if (state.labSolved.length === LAB_CASES.length) setTimeout(() => earnBadge('troubleshooter'), 500);
  } else {
    addXP(20);
    showToast('❌ Incorrecto', 'Intenta analizar el problema paso a paso', 'error');
  }

  state.totalAnswered++;
  saveState();
  updateNavStats();
}

/* ═══════════════════════════════════════════════════════════
   14. QUIZ GAMIFICADO
═══════════════════════════════════════════════════════════ */

let quizState = {
  questions: [],
  current: 0,
  score: 0,
  correct: 0,
  timer: null,
  timeLeft: 25,
  answered: false,
  started: false
};

function initQuiz() {
  quizState.questions = shuffleArray([...QUIZ_QUESTIONS]).slice(0, 8);
  renderQuizQuestion();
}

function startQuiz() {
  const startBtn = document.getElementById('quizStartBtn');
  if (startBtn) startBtn.style.display = 'none';
  const body = document.getElementById('quizBody');
  if (body) body.style.display = 'block';
  quizState.started = true;
  quizState.current = 0;
  quizState.score = 0;
  quizState.correct = 0;
  quizState.questions = shuffleArray([...QUIZ_QUESTIONS]).slice(0, 8);
  renderQuizQuestion();
  startQuizTimer();
}

function renderQuizQuestion() {
  const q = quizState.questions[quizState.current];
  if (!q) return;

  // Contadores
  const counter = document.getElementById('quizCounter');
  if (counter) counter.textContent = `${quizState.current + 1} / ${quizState.questions.length}`;

  const progress = document.getElementById('quizProgressFill');
  if (progress) progress.style.width = `${(quizState.current / quizState.questions.length) * 100}%`;

  const scoreEl = document.getElementById('quizScoreDisplay');
  if (scoreEl) scoreEl.textContent = `Puntuación: ${quizState.score} XP`;

  // Pregunta
  const qEl = document.getElementById('quizQuestion');
  if (qEl) qEl.textContent = q.q;

  // Opciones con letras mezcladas
  const opts = document.getElementById('quizOptions');
  if (!opts) return;

  const shuffled = shuffleArray(q.options.map((text, idx) => ({ text, idx })));
  opts.innerHTML = shuffled.map((opt, i) => `
    <div class="quiz-option" id="qopt_${i}" onclick="selectQuizOption(${i}, ${opt.idx})" tabindex="0" role="button">
      <span class="quiz-option-key">${['A','B','C','D'][i]}</span>
      <span>${opt.text}</span>
    </div>
  `).join('');

  // Retroalimentación
  const fb = document.getElementById('quizFeedback');
  if (fb) { fb.className = 'quiz-feedback'; fb.textContent = ''; }

  quizState.answered = false;
  quizState.shuffledOpts = shuffled;

  resetQuizTimer();
  startQuizTimer();
}

function selectQuizOption(displayIdx, originalIdx) {
  if (quizState.answered) return;
  quizState.answered = true;
  clearInterval(quizState.timer);

  const q = quizState.questions[quizState.current];
  const isCorrect = originalIdx === q.correct;

  // Marcar opciones
  quizState.shuffledOpts.forEach((opt, i) => {
    const el = document.getElementById(`qopt_${i}`);
    if (!el) return;
    el.classList.add('disabled');
    if (opt.idx === q.correct) el.classList.add('correct');
    else if (i === displayIdx && !isCorrect) el.classList.add('wrong');
  });

  const fb = document.getElementById('quizFeedback');
  if (fb) {
    fb.textContent = `${isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto.'} ${q.explanation}`;
    fb.className = `quiz-feedback show ${isCorrect ? 'ok' : 'fail'}`;
  }

  if (isCorrect) {
    quizState.score += q.points;
    quizState.correct++;
    addXP(q.points);
    showToast(`✅ +${q.points} XP`, '¡Respuesta correcta!', 'success');
  } else {
    showToast('❌ Incorrecto', 'Revisa la explicación para aprender', 'error');
  }

  // Mostrar botón Siguiente automáticamente
  const footer = document.getElementById('quizFooter');
  if (footer) footer.style.display = 'flex';

  updateNavStats();
  saveState();
}

function nextQuizQuestion() {
  quizState.current++;
  if (quizState.current >= quizState.questions.length) {
    showQuizResults();
  } else {
    renderQuizQuestion();
  }
}

function startQuizTimer() {
  quizState.timeLeft = 25;
  updateTimerDisplay();
  quizState.timer = setInterval(() => {
    quizState.timeLeft--;
    updateTimerDisplay();

    const timerEl = document.getElementById('quizTimer');
    if (quizState.timeLeft <= 5 && timerEl) timerEl.classList.add('warning');
    else if (timerEl) timerEl.classList.remove('warning');

    if (quizState.timeLeft <= 0) {
      clearInterval(quizState.timer);
      if (!quizState.answered) {
        quizState.answered = true;
        document.querySelectorAll('.quiz-option').forEach(el => el.classList.add('disabled'));
        const q = quizState.questions[quizState.current];
        quizState.shuffledOpts.forEach((opt, i) => {
          if (opt.idx === q.correct) document.getElementById(`qopt_${i}`)?.classList.add('correct');
        });
        const fb = document.getElementById('quizFeedback');
        if (fb) { fb.textContent = `⏱️ ¡Tiempo agotado! ${q.explanation}`; fb.className = 'quiz-feedback show fail'; }
        showToast('⏱️ Tiempo', 'Se acabó el tiempo para esta pregunta', 'warning');
      }
    }
  }, 1000);
}

function resetQuizTimer() {
  clearInterval(quizState.timer);
  quizState.timeLeft = 25;
  updateTimerDisplay();
  const timerEl = document.getElementById('quizTimer');
  if (timerEl) timerEl.classList.remove('warning');
}

function updateTimerDisplay() {
  const el = document.getElementById('quizTimerCount');
  if (el) el.textContent = quizState.timeLeft;
}

function showQuizResults() {
  clearInterval(quizState.timer);

  const body = document.getElementById('quizBody');
  const footer = document.getElementById('quizFooter');
  const results = document.getElementById('quizResults');

  if (body) body.style.display = 'none';
  if (footer) footer.style.display = 'none';
  if (results) results.classList.add('show');

  const pct = Math.round((quizState.correct / quizState.questions.length) * 100);
  const scoreEl = document.getElementById('resultScoreNum');
  if (scoreEl) scoreEl.textContent = pct + '%';

  const titleEl = document.getElementById('resultTitle');
  const subtitleEl = document.getElementById('resultSubtitle');

  if (pct >= 80) {
    if (titleEl) titleEl.textContent = '🌟 ¡Desempeño Excelente!';
    if (subtitleEl) subtitleEl.textContent = `Respondiste ${quizState.correct} de ${quizState.questions.length} preguntas. Eres un maestro de la informática básica.`;
    earnBadge('master');
  } else if (pct >= 60) {
    if (titleEl) titleEl.textContent = '👍 ¡Buen Trabajo!';
    if (subtitleEl) subtitleEl.textContent = `Respondiste ${quizState.correct} de ${quizState.questions.length}. Sigue repasando para mejorar.`;
  } else {
    if (titleEl) titleEl.textContent = '📚 Sigue Aprendiendo';
    if (subtitleEl) subtitleEl.textContent = `Respondiste ${quizState.correct} de ${quizState.questions.length}. Repasa los módulos y vuelve a intentarlo.`;
  }

  // Guardar puntaje
  state.quizScores = state.quizScores || [];
  state.quizScores.push({ score: quizState.score, correct: quizState.correct, pct, date: new Date().toLocaleDateString() });
  saveState();

  updateRanking();
  triggerConfetti();
  addXP(quizState.score / 2);
}

function updateRanking() {
  const list = document.getElementById('rankingList');
  if (!list || !state.quizScores.length) return;

  const sorted = [...state.quizScores].sort((a, b) => b.score - a.score).slice(0, 5);
  const currentIdx = sorted.findIndex(s => s.score === quizState.score);

  list.innerHTML = sorted.map((s, i) => `
    <div class="ranking-item ${i === currentIdx ? 'current' : ''}">
      <span class="rank-position rank-${i + 1}">${i + 1}</span>
      <span class="rank-name">Intento ${sorted.length - i}</span>
      <span style="font-size:0.8rem;color:var(--text-muted)">${s.date}</span>
      <span class="rank-score">${s.score} XP</span>
    </div>
  `).join('');
}

function retryQuiz() {
  const body = document.getElementById('quizBody');
  const footer = document.getElementById('quizFooter');
  const results = document.getElementById('quizResults');

  if (body) body.style.display = 'block';
  if (footer) footer.style.display = 'flex';
  if (results) results.classList.remove('show');

  quizState.questions = shuffleArray([...QUIZ_QUESTIONS]).slice(0, 8);
  quizState.current = 0;
  quizState.score = 0;
  quizState.correct = 0;

  renderQuizQuestion();
  startQuizTimer();
}

/* ═══════════════════════════════════════════════════════════
   15. INSIGNIAS / BADGES
═══════════════════════════════════════════════════════════ */

function renderBadges() {
  const grid = document.getElementById('badgesGrid');
  if (!grid) return;

  grid.innerHTML = BADGES.map(badge => {
    const isEarned = state.earnedBadges.includes(badge.id);
    return `
      <div class="badge-item ${isEarned ? 'earned' : 'locked'} fade-in" id="badge_${badge.id}" title="${badge.requirement}">
        <span class="badge-emoji">${badge.emoji}</span>
        <div class="badge-name">${badge.name}</div>
        <div class="badge-desc">${badge.desc}</div>
        <div class="badge-status">${isEarned ? '✓ Obtenida' : '🔒 Bloqueada'}</div>
      </div>`;
  }).join('');
}

function earnBadge(id) {
  if (state.earnedBadges.includes(id)) return;

  const badge = BADGES.find(b => b.id === id);
  if (!badge) return;

  state.earnedBadges.push(id);
  addXP(200);
  saveState();
  renderBadges();
  updateNavStats();
  renderStats();

  // Toast especial de insignia
  showToast(`${badge.emoji} ¡Insignia desbloqueada!`, badge.name, 'success');
  triggerConfetti();

  // Actualizar contador en navbar
  const badgesEl = document.getElementById('navBadgesCount');
  if (badgesEl) badgesEl.textContent = state.earnedBadges.length;
}

/* ═══════════════════════════════════════════════════════════
   16. ESTADÍSTICAS
═══════════════════════════════════════════════════════════ */

function renderStats() {
  const totalXP = 1000;
  const pct = Math.min(100, Math.round((state.xp / totalXP) * 100));

  const levelEl = document.getElementById('statsLevel');
  if (levelEl) levelEl.textContent = state.level;

  const xpEl = document.getElementById('statsXp');
  if (xpEl) xpEl.textContent = state.xp;

  const xpFill = document.getElementById('statsXpFill');
  if (xpFill) xpFill.style.width = `${pct}%`;

  const xpText = document.getElementById('statsXpText');
  if (xpText) xpText.textContent = `${state.xp} / ${totalXP} XP para siguiente nivel`;

  const pctEl = document.getElementById('statsPct');
  if (pctEl) pctEl.textContent = pct + '%';

  const badgesEl = document.getElementById('statsBadges');
  if (badgesEl) badgesEl.textContent = state.earnedBadges.length;

  const completedEl = document.getElementById('statsCompleted');
  if (completedEl) completedEl.textContent = state.completedLevels.length + '/10';

  const timeEl = document.getElementById('statsTime');
  if (timeEl) timeEl.textContent = state.studyTime + ' min';

  // Ring de progreso
  const ring = document.getElementById('statsRing');
  if (ring) ring.style.setProperty('--progress', `${pct}%`);
}

function addXP(amount) {
  state.xp += amount;
  const xpPerLevel = 200;
  state.level = Math.floor(state.xp / xpPerLevel) + 1;
  renderStats();
  updateNavStats();
}

function updateNavStats() {
  const navXp = document.getElementById('navXp');
  if (navXp) navXp.textContent = state.xp;
  const navLevel = document.getElementById('navLevel');
  if (navLevel) navLevel.textContent = state.level;
  const navBadges = document.getElementById('navBadgesCount');
  if (navBadges) navBadges.textContent = state.earnedBadges.length;

  const fill = document.getElementById('navXpFill');
  if (fill) {
    const pct = Math.min(100, ((state.xp % 200) / 200) * 100);
    fill.style.width = `${pct}%`;
  }
}

/* ═══════════════════════════════════════════════════════════
   17. RECURSOS EDUCATIVOS
═══════════════════════════════════════════════════════════ */

function renderResources() {
  const grid = document.getElementById('resourcesGrid');
  if (!grid) return;

  grid.innerHTML = RESOURCES.map(r => `
    <div class="resource-card fade-in" onclick="openResource('${r.link}')">
      <div class="resource-icon" style="background: ${r.iconBg}">${r.icon}</div>
      <div class="resource-type">${r.type}</div>
      <div class="resource-title">${r.title}</div>
      <div class="resource-desc">${r.desc}</div>
      <div class="resource-action">${r.action}</div>
    </div>
  `).join('');
}

function openResource(link) {
  if (link && link !== '#') {
    window.open(link, '_blank', 'noopener');
    addXP(20);
    showToast('📚 Recurso abierto', 'Explorando recursos educativos. +20 XP', 'info');
  } else {
    showToast('📄 Recurso PDF', 'Este recurso estará disponible en la versión completa del curso', 'info');
  }
  updateNavStats();
  saveState();
}

/* ═══════════════════════════════════════════════════════════
   18. CERTIFICADO
═══════════════════════════════════════════════════════════ */

function openCertModal() {
  const modal = document.getElementById('certModal');
  if (modal) modal.classList.add('open');
}

function closeCertModal() {
  const modal = document.getElementById('certModal');
  if (modal) modal.classList.remove('open');
}

function generateCertificate() {
  const nameInput = document.getElementById('certName');
  const name = nameInput?.value?.trim();
  if (!name) { showToast('⚠️ Nombre requerido', 'Por favor ingresa tu nombre completo', 'warning'); return; }

  const canvas = document.getElementById('certCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = 900;
  canvas.height = 620;

  // Fondo con gradiente
  const grad = ctx.createLinearGradient(0, 0, 900, 620);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.5, '#1e3a8a');
  grad.addColorStop(1, '#312e81');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 900, 620);

  // Borde dorado
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, 860, 580);

  ctx.strokeStyle = 'rgba(245,158,11,0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, 840, 560);

  // Patrón de fondo
  ctx.fillStyle = 'rgba(255,255,255,0.02)';
  for (let x = 0; x < 900; x += 30) {
    for (let y = 0; y < 620; y += 30) {
      ctx.fillRect(x, y, 14, 14);
    }
  }

  // Título principal
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 16px Inter, Arial';
  ctx.textAlign = 'center';
  ctx.fillText('UNIVERSIDAD LA SALLE BOLIVIA', 450, 80);

  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '13px Inter, Arial';
  ctx.fillText('Carrera de Educación • Primer Semestre • Informática Básica EDU-151', 450, 105);

  // Línea decorativa
  const lineGrad = ctx.createLinearGradient(100, 120, 800, 120);
  lineGrad.addColorStop(0, 'transparent');
  lineGrad.addColorStop(0.5, '#f59e0b');
  lineGrad.addColorStop(1, 'transparent');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(100, 125); ctx.lineTo(800, 125);
  ctx.stroke();

  // Icono / trofeo
  ctx.font = '50px Arial';
  ctx.fillText('🎓', 450, 200);

  // Texto "CERTIFICADO DE COMPLETACIÓN"
  ctx.fillStyle = 'white';
  ctx.font = 'bold 28px Outfit, Inter, Arial';
  ctx.fillText('CERTIFICADO DE COMPLETACIÓN', 450, 255);

  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = '15px Inter, Arial';
  ctx.fillText('Se certifica que el/la estudiante:', 450, 295);

  // Nombre del estudiante
  const nameGrad = ctx.createLinearGradient(200, 330, 700, 360);
  nameGrad.addColorStop(0, '#60a5fa');
  nameGrad.addColorStop(0.5, '#a78bfa');
  nameGrad.addColorStop(1, '#34d399');
  ctx.fillStyle = nameGrad;
  ctx.font = 'bold 38px Outfit, Inter, Arial';
  ctx.fillText(name.toUpperCase(), 450, 360);

  // Línea bajo el nombre
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(200, 375); ctx.lineTo(700, 375);
  ctx.stroke();

  // Descripción
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '14px Inter, Arial';
  ctx.fillText('ha completado satisfactoriamente la Unidad Temática 1:', 450, 405);

  ctx.fillStyle = 'white';
  ctx.font = 'bold 16px Inter, Arial';
  ctx.fillText('"Clasificación de Partes y Componentes: Hardware y Software"', 450, 432);

  // Estadísticas
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '12px Inter, Arial';
  ctx.fillText(`XP Obtenidos: ${state.xp} • Nivel: ${state.level} • Insignias: ${state.earnedBadges.length}`, 450, 460);

  // Firma y fecha
  const dateStr = new Date().toLocaleDateString('es-BO', { year: 'numeric', month: 'long', day: 'numeric' });

  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = '13px Inter, Arial';
  ctx.textAlign = 'left';
  ctx.fillText('_________________________', 120, 520);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '11px Inter, Arial';
  ctx.fillText('Docente - Informática Básica', 120, 540);
  ctx.fillText('Universidad La Salle Bolivia', 120, 555);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = '13px Inter, Arial';
  ctx.fillText('_________________________', 780, 520);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = '11px Inter, Arial';
  ctx.fillText(`Fecha: ${dateStr}`, 780, 540);
  ctx.fillText('EDU-151 | Primer Semestre 2026', 780, 555);

  // Sello central
  ctx.textAlign = 'center';
  ctx.font = '30px Arial';
  ctx.fillText('🎯', 450, 530);

  showToast('🎓 Certificado generado', '¡Listo para descargar!', 'success');
  earnBadge('master');
}

function downloadCertificate() {
  const canvas = document.getElementById('certCanvas');
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = `Certificado_EDU151_InformaticaBasica.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('📥 Descargando', 'Tu certificado se está descargando', 'success');
  addXP(50);
  saveState();
}

/* ═══════════════════════════════════════════════════════════
   19. TIMER DE ESTUDIO
═══════════════════════════════════════════════════════════ */

function initStudyTimer() {
  state.sessionStart = Date.now();
  studyInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - state.sessionStart) / 60000);
    state.studyTime += elapsed;
    state.sessionStart = Date.now();
    saveState();
    renderStats();
  }, 60000);
}

/* ═══════════════════════════════════════════════════════════
   20. SCROLL OBSERVER (Animaciones de aparición)
═══════════════════════════════════════════════════════════ */

function initScrollObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════════════════════
   21. TOAST NOTIFICATIONS
═══════════════════════════════════════════════════════════ */

function showToast(title, msg, type = 'info') {
  const icons = { success: '✅', info: 'ℹ️', warning: '⚠️', error: '❌' };
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <div>
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${msg}</div>
    </div>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ═══════════════════════════════════════════════════════════
   22. CONFETTI
═══════════════════════════════════════════════════════════ */

function triggerConfetti() {
  const colors = ['#3b82f6','#8b5cf6','#22c55e','#f97316','#f59e0b','#ef4444','#06b6d4'];
  const count = 60;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty('--tx', `${(Math.random() - 0.5) * 300}px`);
    piece.style.animationDuration = `${Math.random() * 2 + 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.width = piece.style.height = `${Math.random() * 8 + 5}px`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3500);
  }
}

/* ═══════════════════════════════════════════════════════════
   23. PRIMER INICIO
═══════════════════════════════════════════════════════════ */

function checkFirstVisit() {
  if (!state.earnedBadges.includes('explorer')) {
    setTimeout(() => {
      earnBadge('explorer');
      showToast('🚀 ¡Bienvenido!', 'Has comenzado tu aventura en Informática Básica', 'success');
    }, 1500);
  }
  updateNavStats();
  renderStats();
}

/* ═══════════════════════════════════════════════════════════
   24. UTILIDADES
═══════════════════════════════════════════════════════════ */

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Cerrar modal al hacer clic fuera
document.addEventListener('click', (e) => {
  const modal = document.getElementById('certModal');
  if (modal && e.target === modal) closeCertModal();
});

// Tecla Escape cierra el modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCertModal();
});
