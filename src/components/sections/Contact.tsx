import { profileData } from '@/data/profile';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Mail, Copy, Check, ExternalLink } from 'lucide-react';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { useState } from 'react';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    toast.success("¡Email copiado!", {
      description: `Se copió ${email} al portapapeles.`
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-20 bg-muted/30 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Contacto Directo</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Contáctame
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            ¿Tienes un proyecto en mente o deseas comunicarte conmigo? Puedes escribirme directamente a través de cualquiera de estos canales:
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card className="border-border/60 hover:border-primary/50 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl bg-card/80 backdrop-blur-sm p-6 text-center space-y-4 flex flex-col items-center justify-between h-full">
              <div className="p-4 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Mail className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Correo Electrónico</h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium">{profileData.email}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopyEmail(profileData.email)}
                className="w-full gap-2 rounded-xl text-xs font-semibold border-border hover:border-primary"
              >
                {copiedEmail ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4 text-primary" />}
                <span>{copiedEmail ? '¡Copiado!' : 'Copiar Email'}</span>
              </Button>
            </Card>
          </motion.div>

          {/* WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card className="border-border/60 hover:border-emerald-500/50 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl bg-card/80 backdrop-blur-sm p-6 text-center space-y-4 flex flex-col items-center justify-between h-full">
              <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <FaWhatsapp className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">WhatsApp</h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium">{profileData.phone}</p>
              </div>
              <Button
                asChild
                variant="gradient"
                size="sm"
                className="w-full gap-2 rounded-xl text-xs font-semibold"
              >
                <a href={profileData.phoneWhatsappUrl} target="_blank" rel="noopener noreferrer">
                  <span>Abrir WhatsApp</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </Card>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Card className="border-border/60 hover:border-indigo-500/50 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl bg-card/80 backdrop-blur-sm p-6 text-center space-y-4 flex flex-col items-center justify-between h-full">
              <div className="p-4 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <FaLinkedin className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">LinkedIn</h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium">Cesar Castedo Saucedo</p>
              </div>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="w-full gap-2 rounded-xl text-xs font-semibold border-border hover:border-indigo-500"
              >
                <a href={profileData.socials.find(s => s.name === 'LinkedIn')?.url} target="_blank" rel="noopener noreferrer">
                  <span>Ver Perfil</span>
                  <ExternalLink className="h-4 w-4 text-indigo-500" />
                </a>
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
