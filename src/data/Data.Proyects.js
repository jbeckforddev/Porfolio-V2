import { JS, HTML, React, CSS, oboeEdits, calc, portfolio, vite, TS, Next, node, Baileys, SQLite, AuraBot, ApiShot, Astro } from "./../assets/index.js"

const PROYECT_DATA = [
  {
    title: 'Aura Reed Bot',
    description: 'Bot de WhatsApp que te da el privilegio de entretenimiento, crear medios, presonalizacion y mucho más, en una manera divertida y entretenida.',
    imgSrc: AuraBot.src,
    imgScreen: 'Banner de Aura Bot',
    frameworks: ['TypeScript', 'Node', 'SQLite', 'Baileys'],
    tags: [node.src, TS.src, SQLite.src, Baileys.src],
    githubLink: 'https://github.com/jbeckforddev/Aura-Bot-2.0',
    liveLink: 'https://whatsapp.com/channel/0029VbDiWm4JkK77W1KvXN0m',
    status: 3,
    isOpenSource: true
  },
  {
    title: 'Aetheryx API',
    description: 'Una API rest privada que te facilita la creacion de tus apps Favoritas',
    imgSrc: ApiShot.src,
    imgScreen: 'Página de Aetheryx API',
    frameworks: ['TypeScript', 'Node', 'SQLite', 'Astro', 'CSS'],
    tags: [node.src, TS.src, Astro.src, CSS.src, SQLite.src],
    githubLink: '',
    liveLink: 'https://api.aetheryx.xyz/',
    status: 2,
    isOpenSource: false
  },
  {
    title: 'Oboe Edits',
    description: 'Un sitio Loading Page donde se especializa ofrecer servicios de edición de alta calidad.',
    imgSrc: oboeEdits.src,
    imgScreen: 'Captura de pantalla del sitio Oboe Edits',
    frameworks: ['ReactJS', 'JavaScript', 'CSS', 'Vite'],
    tags: [React.src, JS.src, CSS.src, vite.src],
    githubLink: 'https://github.com/jbeckforddev/Oboe-Edits',
    liveLink: 'https://oboe-edits.vercel.app/',
    status: 0,
    isOpenSource: true
  },
  {
    title: 'Calculadora',
    description: 'Un proyecto personal hecho destacadamente para el aprendizaje, fue creado durante el curso de JavaScript.',
    imgSrc: calc.src,
    imgScreen: 'Captura de pantalla De la calculadora',
    frameworks: ['HTML', 'CSS', 'JavaScript'],
    tags: [HTML.src, CSS.src, JS.src],
    githubLink: 'https://github.com/jbeckforddev/calculadora',
    liveLink: 'https://jbeckforddev.github.io/calculadora/',
    status: 3,
    isOpenSource: true
  },
  {
    title: 'Porfolio V1',
    description: 'Un proyecto personal hecho destacadamente para el aprendizaje, fue creado durante el curso de JavaScript.',
    imgSrc: portfolio.src,
    imgScreen: 'Captura de pantalla De la mi primer portafolio',
    frameworks: ['HTML', 'CSS', 'JavaScript'],
    tags: [HTML.src, CSS.src, JS.src],
    githubLink: 'https://github.com/jbeckforddev/portfolio',
    liveLink: 'https://jbeckforddev.github.io/portfolio',
    status: 0,
    isOpenSource: true
  },
];

export default PROYECT_DATA