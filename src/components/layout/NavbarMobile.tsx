import { useState } from 'react';
import { profileData } from '@/data/profile';
import { Button } from '../ui/button';
import { Menu, X, Home, User, Award, FolderGit2, Mail, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa';
import { toast } from 'sonner';

const navItems = [
  { id: 'hero', label: 'Inicio', icon: Home },
  { id: 'about', label: 'Sobre mí', icon: User },
  { id: 'skills', label: 'Habilidades', icon: Award },
  { id: 'portfolio', label: 'Portafolio', icon: FolderGit2 },
  { id: 'contact', label: 'Contáctame', icon: Mail },
];

export function NavbarMobile() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    setIsOpen(false);
    const cvUrl = '/CV_Cesar_Castedo.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'CV_Cesar_Castedo.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Descargando CV...");
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'github': return <FaGithub className="h-4 w-4" />;
      case 'linkedin': return <FaLinkedin className="h-4 w-4" />;
      case 'facebook': return <FaFacebook className="h-4 w-4" />;
      case 'instagram': return <FaInstagram className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-card/95 backdrop-blur-md border-b border-border/60 z-40 px-4 flex items-center justify-between shadow-md">
      {/* Brand Profile */}
      <div className="flex items-center gap-3" onClick={() => scrollToSection('hero')}>
        <img
          src={profileData.avatar}
          alt={profileData.name}
          className="w-10 h-10 rounded-full object-cover border border-primary/50"
        />
        <div>
          <h2 className="text-sm font-bold leading-tight">{profileData.name}</h2>
          <p className="text-[11px] text-primary font-medium">{profileData.role}</p>
        </div>
      </div>

      {/* Menu Trigger */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir menú"
        className="rounded-full"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-16 bg-background/95 backdrop-blur-xl z-50 flex flex-col p-6 justify-between animate-in fade-in-0 duration-200">
          <div className="space-y-6">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center gap-4 px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-accent transition-colors text-left"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={handleDownloadCV}
              className="w-full flex items-center justify-center gap-2 rounded-xl py-3 border-primary/40 text-sm font-semibold"
            >
              <FileText className="h-4 w-4 text-primary" />
              <span>Descargar CV</span>
            </Button>

            <div className="flex justify-center gap-4 pt-2">
              {profileData.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-accent text-foreground hover:text-primary transition-colors"
                >
                  {getSocialIcon(social.icon)}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
