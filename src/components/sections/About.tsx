import { profileData, calculateAge } from '@/data/profile';
import { Card } from '../ui/card';
import { Calendar, Phone, MapPin, Award, Mail, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export function About() {
  const currentAge = calculateAge(profileData.birthDate);

  const personalInfo = [
    { label: 'Nacimiento', value: '30 Junio 2001', icon: Calendar },
    { label: 'Teléfono', value: profileData.phone, icon: Phone },
    { label: 'Ciudad', value: profileData.location, icon: MapPin },
    { label: 'Edad', value: `${currentAge} años`, icon: Award },
    { label: 'Grado', value: profileData.degree, icon: GraduationCap },
    { label: 'Email', value: profileData.email, icon: Mail },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Conóceme</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Sobre Mí
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            {profileData.bio}
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Profile Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-md">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
              <Card className="relative overflow-hidden border-border/60 shadow-xl rounded-2xl bg-card">
                <img
                  src={profileData.profileBg}
                  alt={profileData.name}
                  className="w-full h-auto object-cover object-center max-h-[460px] transform group-hover:scale-105 transition-transform duration-500"
                />
              </Card>
            </div>
          </motion.div>

          {/* Personal Info & Description Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <Card className="border-border/60 shadow-lg bg-card/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground">
                  Cesar Castedo Saucedo
                </h3>
                <p className="text-sm text-primary font-medium mt-1">
                  Ingeniería de Sistemas • Desarrollador full-stack
                </p>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {personalInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <div
                      key={info.label}
                      className="flex items-center gap-3 p-3 rounded-xl bg-accent/40 border border-border/40 hover:bg-accent/70 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="overflow-hidden">
                        <span className="text-[11px] font-semibold uppercase text-muted-foreground tracking-wider block">
                          {info.label}
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-foreground truncate block">
                          {info.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed Bio */}
              <div className="pt-4 border-t border-border/60">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {profileData.longBio}
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
