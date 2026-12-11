import { useState } from 'react';
import { technologiesData, toolsData } from '@/data/skills';
import { Card } from '../ui/card';
import { Code, Wrench } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPhp,
  FaPython,
  FaLaravel,
  FaReact,
  FaShopify,
  FaDatabase,
  FaGitAlt,
  FaNodeJs,
  FaGithub,
  FaNpm,
  FaBootstrap,
  FaDocker,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiDotnet,
  SiPostgresql,
  SiTailwindcss,
  SiSpringboot,
  SiVite,
  SiShadcnui,
} from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<'tec' | 'tools'>('tec');

  const renderSkillIcon = (iconName: string) => {
    const iconClass = "h-10 w-10 transition-transform duration-300 group-hover:scale-110";
    switch (iconName) {
      case 'html5': return <FaHtml5 className={`${iconClass} text-orange-500`} />;
      case 'css3': return <FaCss3Alt className={`${iconClass} text-blue-500`} />;
      case 'javascript': return <FaJs className={`${iconClass} text-yellow-500`} />;
      case 'typescript': return <SiTypescript className={`${iconClass} text-blue-400`} />;
      case 'php': return <FaPhp className={`${iconClass} text-indigo-400`} />;
      case 'python': return <FaPython className={`${iconClass} text-sky-400`} />;
      case 'csharp': return <TbBrandCSharp className={`${iconClass} text-purple-400`} />;
      case 'laravel': return <FaLaravel className={`${iconClass} text-red-500`} />;
      case 'spring': return <SiSpringboot className={`${iconClass} text-emerald-500`} />;
      case 'react': return <FaReact className={`${iconClass} text-cyan-400`} />;
      case 'dotnet': return <SiDotnet className={`${iconClass} text-purple-400`} />;
      case 'shopify': return <FaShopify className={`${iconClass} text-emerald-400`} />;
      case 'sql': return <FaDatabase className={`${iconClass} text-blue-400`} />;
      case 'postgres': return <SiPostgresql className={`${iconClass} text-sky-400`} />;
      case 'docker': return <FaDocker className={`${iconClass} text-sky-500`} />;
      case 'vite': return <SiVite className={`${iconClass} text-yellow-400`} />;
      case 'shadcn': return <SiShadcnui className={`${iconClass} text-foreground`} />;
      case 'git': return <FaGitAlt className={`${iconClass} text-orange-500`} />;
      case 'node': return <FaNodeJs className={`${iconClass} text-emerald-500`} />;
      case 'github': return <FaGithub className={`${iconClass} text-foreground`} />;
      case 'npm': return <FaNpm className={`${iconClass} text-red-500`} />;
      case 'bootstrap': return <FaBootstrap className={`${iconClass} text-purple-400`} />;
      case 'tailwind': return <SiTailwindcss className={`${iconClass} text-teal-400`} />;
      default: return <FaDatabase className={`${iconClass} text-primary`} />;
    }
  };

  const currentData = activeCategory === 'tec' ? technologiesData : toolsData;

  return (
    <section id="skills" className="py-20 bg-muted/20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Stack Técnico</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Habilidades & Herramientas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Explora la diversidad de lenguajes, frameworks y tecnologías con los que desarrollo soluciones eficientes.
          </p>
        </motion.div>

        {/* Custom Mechanical Switch / Toggle */}
        <div className="flex justify-center mb-12">
          <div className="relative flex items-center p-1.5 bg-card/90 border border-border/80 rounded-2xl shadow-xl backdrop-blur-md w-full max-w-md overflow-hidden">
            <motion.div
              className="absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-0.375rem)] bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/30 pointer-events-none"
              animate={{
                x: activeCategory === 'tec' ? '0%' : '100%',
              }}
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 32,
              }}
            />

            <button
              type="button"
              onClick={() => setActiveCategory('tec')}
              className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors cursor-pointer select-none ${
                activeCategory === 'tec' ? 'text-white' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Code className="h-4 w-4" />
              <span>Tecnologías</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveCategory('tools')}
              className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-3 text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors cursor-pointer select-none ${
                activeCategory === 'tools' ? 'text-white' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Wrench className="h-4 w-4" />
              <span>Herramientas</span>
            </button>
          </div>
        </div>

        {/* Animated Grid Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6"
          >
            {currentData.map((item, index) => (
              <Card
                key={index}
                className="group relative p-5 border-border/60 hover:border-primary/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 rounded-2xl bg-card/80 backdrop-blur-sm flex flex-col items-center justify-center text-center space-y-3 cursor-default"
              >
                <div className="p-3 rounded-2xl bg-accent/50 group-hover:bg-accent transition-colors">
                  {renderSkillIcon(item.iconName)}
                </div>
                <span className="font-semibold text-sm text-foreground tracking-tight">
                  {item.name}
                </span>
              </Card>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
