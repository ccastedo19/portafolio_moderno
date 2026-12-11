import { profileData } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import {
  Home,
  User,
  Award,
  FolderGit2,
  Mail,
  FileText
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa';
import { toast } from 'sonner';

const navItems = [
  { id: 'hero', label: 'Inicio', icon: Home },
  { id: 'about', label: 'Sobre mí', icon: User },
  { id: 'skills', label: 'Habilidades', icon: Award },
  { id: 'portfolio', label: 'Portafolio', icon: FolderGit2 },
  { id: 'contact', label: 'Contáctame', icon: Mail },
];

export function Sidebar() {
  const activeSection = useActiveSection(['hero', 'about', 'skills', 'portfolio', 'contact']);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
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
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-72 bg-card/90 backdrop-blur-xl border-r border-border/60 z-40 p-6 justify-between transition-all duration-300 shadow-2xl">
      {/* Top Section: Avatar & Info */}
      <div className="flex flex-col items-center text-center space-y-4 pt-2">
        <div className="relative group cursor-pointer" onClick={() => scrollToSection('hero')}>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
          <img
            src={profileData.avatar}
            alt={profileData.name}
            className="relative w-28 h-28 rounded-full object-cover border-2 border-background shadow-md group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-foreground via-blue-100 to-foreground bg-clip-text">
            {profileData.name}
          </h1>
          <p className="text-xs text-primary font-medium mt-1">
            {profileData.role}
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-2 pt-1">
          {profileData.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-accent/80 transition-all duration-200"
              title={social.name}
            >
              {getSocialIcon(social.icon)}
            </a>
          ))}
        </div>
      </div>

      <Separator className="my-2" />

      {/* Middle Section: Navigation */}
      <nav className="flex-1 my-2 flex flex-col justify-center space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group text-left cursor-pointer ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-blue-500/25 font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent/70'
              }`}
            >
              <Icon className={`h-4 w-4 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <Separator className="my-2" />

      {/* Bottom Section: Download CV Button */}
      <div className="pt-2">
        <Button
          variant="outline"
          onClick={handleDownloadCV}
          className="w-full flex items-center justify-center gap-2 rounded-xl text-xs font-semibold py-2.5 border-primary/40 hover:border-primary hover:bg-primary/15 transition-all duration-300 shadow-sm"
        >
          <FileText className="h-4 w-4 text-primary" />
          <span>Descargar CV</span>
        </Button>
      </div>
    </aside>
  );
}
