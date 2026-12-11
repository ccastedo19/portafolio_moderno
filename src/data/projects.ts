import type { ProjectItem } from '../types';
import img1 from '../assets/img/portfolio-1.jpg';
import img2 from '../assets/img/portfolio-2.jpg';
import img3 from '../assets/img/portfolio-3.jpg';
import capturaJhimbo from '../assets/img/captura_jhimbo.png';
import capturaAerocentro from '../assets/img/captura_aerocentro.png';
import capturaComputercity from '../assets/img/captura_computercity.png';

export const projectsData: ProjectItem[] = [
  {
    id: "erp",
    title: "SISTEMA DE GESTIÓN ERP",
    description: "Sistema ERP para gestionamiento integral de empresas, control de inventario y facturación.",
    img: img1,
    technologies: ["PHP", "SQL Server", "Bootstrap", "JavaScript", "HTML5", "CSS3"],
    repositorio: [
      { name: "GitHub", url: "https://github.com/ccastedo19/sistema_erp", type: "github" }
    ],
    videoUrl: "https://www.youtube.com/embed/gYhVdLIlLQU?si=QW3EGd5pDyezW9BG"
  },
  {
    id: "landing",
    title: "PLANTILLA PARA WEB",
    description: "Plantilla adaptable y optimizada para landing page institucional y promocional.",
    img: img2,
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repositorio: [
      { name: "GitHub", url: "https://github.com/ccastedo19/Prueba-BECA", type: "github" },
      { name: "Demo Live", url: "https://lan-page-beca.netlify.app/", type: "demo" }
    ],
    videoUrl: "https://www.youtube.com/embed/W_obeWxmGdY?si=nZsba5sgGSTwzgSX"
  },
  {
    id: "ecommerce",
    title: "SISTEMA DE ECOMMERCE",
    description: "Plataforma de comercio electrónico desarrollada para la empresa Barracuda.",
    img: img3,
    technologies: ["Shopify", "Liquid", "JavaScript", "HTML5", "CSS3"],
    repositorio: [
      { name: "Privado (Sin vista)", url: "#", type: "locked" }
    ],
    videoUrl: "https://www.youtube.com/embed/P3Z8ObUdXTE?si=IvUyQeThfEZhYMSk"
  },
  {
    id: "jhimbo",
    title: "SISTEMA ECOMMERCE JHIMBO.COM",
    description: "Sistema ecommerce de ventas y catálogo completo para la empresa Jhimbo Importadora.",
    img: capturaJhimbo,
    technologies: ["Laravel 10", "Blade", "SQL Server", "Bootstrap"],
    repositorio: [
      { name: "jhimbo.com", url: "https://jhimbo.com", type: "demo" }
    ],
    modalImage: capturaJhimbo
  },
  {
    id: "aerocentro",
    title: "SISTEMA DE PRÉSTAMOS Y RECEPCIONES AEROCENTRO",
    description: "Sistema de gestión y control para préstamos y recepciones de insumos e inventario en Aerocentro.",
    img: capturaAerocentro,
    technologies: ["Laravel 10", "SQL Server", "TypeScript", "shadcn/ui", "Vite"],
    repositorio: [
      { name: "aerocentro.site", url: "https://aerocentro.site", type: "demo" }
    ],
    modalImage: capturaAerocentro
  },
  {
    id: "computercity",
    title: "SISTEMA DE VENTAS COMPUTERCITY",
    description: "Sistema integral de gestión de ventas, facturación y control de productos para ComputerCity.",
    img: capturaComputercity,
    technologies: ["TypeScript", "Vite", "shadcn/ui", "Spring Boot", "Docker"],
    repositorio: [
      { name: "computercity.site", url: "https://computercity.site", type: "demo" }
    ],
    modalImage: capturaComputercity
  }
];
