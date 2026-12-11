import { profileData } from '@/data/profile';
import { useTypewriter } from '@/hooks/useTypewriter';
import { Button } from '../ui/button';
import { ArrowDown, FolderGit2, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  const { text } = useTypewriter({
    words: profileData.rolesTyped,
    loop: true,
    typeSpeed: 80,
    deleteSpeed: 45,
    delaySpeed: 1600,
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between pt-16 lg:pt-0 overflow-hidden bg-transparent"
    >
      {/* Glow Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.18),transparent_70%)] pointer-events-none" />

      {/* Main Hero Content */}
      <div className="container mx-auto px-6 relative z-10 my-auto py-16 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 max-w-3xl"
        >
          {/* Avatar on mobile */}
          <div className="flex justify-center mb-4 lg:hidden">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-75"></div>
              <img
                src={profileData.avatar}
                alt={profileData.name}
                className="relative w-32 h-32 rounded-full object-cover border-4 border-background shadow-xl"
              />
            </div>
          </div>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase border border-primary/20 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Disponible para proyectos y oportunidades
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground">
            Hola, soy{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
              {profileData.name}
            </span>
          </h1>

          {/* Typewriter text with continuous infinite write and erase */}
          <div className="text-xl sm:text-3xl font-medium text-muted-foreground min-h-[3.5rem] flex items-center justify-center gap-1">
            <span>Soy </span>
            <span className="text-foreground font-semibold border-b-2 border-primary pb-0.5">
              {text}
            </span>
            <span className="w-0.5 h-7 bg-primary animate-pulse ml-0.5" />
          </div>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Ingeniero de Sistemas enfocado en crear aplicaciones web y móviles modernas, eficientes y con un diseño impecable.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              variant="gradient"
              onClick={() => scrollToSection('portfolio')}
              className="rounded-full px-7 gap-2 shadow-lg shadow-blue-500/25 text-base"
            >
              <FolderGit2 className="h-5 w-5" />
              <span>Ver Portafolio</span>
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="rounded-full px-7 gap-2 border-border/80 hover:bg-accent text-base"
            >
              <Mail className="h-5 w-5 text-primary" />
              <span>Contáctame</span>
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Descubrir más placed at the very bottom edge */}
      <div className="relative z-10 pb-6 pt-2 flex flex-col items-center">
        <motion.button
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          onClick={() => scrollToSection('about')}
          className="flex flex-col items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
        >
          <span className="text-xs font-semibold tracking-wider uppercase group-hover:text-primary">Descubrir más</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-primary" />
        </motion.button>
      </div>
    </section>
  );
}
