import { profileData } from '@/data/profile';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 bg-card border-t border-border/60 text-center text-xs text-muted-foreground relative">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {profileData.name}. Todos los derechos reservados.</p>
        <p className="flex items-center gap-1">
          Desarrollado con <span className="text-blue-500 font-semibold">React</span>, <span className="text-blue-600 font-semibold">TypeScript</span> & <span className="text-teal-500 font-semibold">Tailwind CSS</span>
        </p>
        <button
          onClick={scrollToTop}
          className="p-2 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          title="Volver arriba"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
