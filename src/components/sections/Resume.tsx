import { useState } from 'react';
import { experienceData } from '@/data/experience';
import { educationData } from '@/data/education';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Resume() {
  // State for collapsible experience items (first item open by default)
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleExperience = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section id="resume" className="py-20 bg-background relative">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Trayectoria</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Resumen Profesional
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Haz clic sobre cualquier experiencia laboral para desplegar sus detalles y logros principales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Column 1: Collapsible Experience */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 pb-2 border-b border-border/60">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Experiencia Laboral</h3>
                <span className="text-xs text-muted-foreground">(Clic para desplegar)</span>
              </div>
            </div>

            <div className="space-y-4 relative before:absolute before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-border/60 pl-8">
              {experienceData.map((exp, index) => {
                const isOpen = openIndices.includes(index);
                return (
                  <div key={index} className="relative group">
                    {/* Timeline Node */}
                    <div
                      className={`absolute -left-8 top-4 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        isOpen
                          ? 'bg-primary border-primary scale-110 shadow-[0_0_10px_rgba(59,130,246,0.6)]'
                          : 'bg-background border-muted-foreground/60 group-hover:border-primary'
                      }`}
                    />

                    <Card
                      onClick={() => toggleExperience(index)}
                      className={`border-border/60 transition-all duration-300 shadow-sm hover:shadow-md bg-card/80 backdrop-blur-sm rounded-2xl cursor-pointer overflow-hidden ${
                        isOpen ? 'border-primary/50 ring-1 ring-primary/20' : 'hover:border-primary/40'
                      }`}
                    >
                      <CardContent className="p-4 sm:p-5 space-y-2">
                        {/* Header Row */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                              <span>{exp.company}</span>
                            </h4>
                            <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                              <MapPin className="h-3 w-3 text-primary shrink-0" /> {exp.modality}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <Badge variant="blue" className="text-[11px] gap-1 py-0.5 hidden sm:inline-flex">
                              <Calendar className="h-3 w-3" />
                              {exp.period}
                            </Badge>
                            <motion.div
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="p-1 rounded-full bg-accent/50 text-muted-foreground"
                            >
                              <ChevronDown className="h-4 w-4 text-primary" />
                            </motion.div>
                          </div>
                        </div>

                        {/* Date badge on mobile */}
                        <div className="sm:hidden pt-1">
                          <Badge variant="blue" className="text-[10px] gap-1 py-0.5">
                            <Calendar className="h-3 w-3" />
                            {exp.period}
                          </Badge>
                        </div>

                        {/* Collapsible Details */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: 'easeInOut' }}
                              className="overflow-hidden"
                            >
                              <ul className="space-y-2 pt-3 border-t border-border/40 text-xs sm:text-sm text-muted-foreground">
                                {exp.tasks.map((task, tIndex) => (
                                  <li key={tIndex} className="flex items-start gap-2.5">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">{task}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2: Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 pb-2 border-b border-border/60">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Educación</h3>
            </div>

            <div className="space-y-6 relative before:absolute before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-border/60 pl-8">
              {educationData.map((edu, index) => (
                <div key={index} className="relative group">
                  {/* Timeline Node */}
                  <div className="absolute -left-8 top-1.5 w-4 h-4 rounded-full bg-background border-2 border-indigo-500 group-hover:scale-125 transition-transform duration-200" />

                  <Card className="border-border/60 hover:border-indigo-500/50 transition-all duration-300 shadow-sm hover:shadow-md bg-card/80 backdrop-blur-sm rounded-2xl">
                    <CardContent className="p-5 space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="text-base font-bold text-foreground group-hover:text-indigo-400 transition-colors">
                            {edu.institution}
                          </h4>
                          <span className="text-xs font-semibold text-primary mt-0.5 block">
                            {edu.degree}
                          </span>
                        </div>
                        <Badge variant="secondary" className="text-[11px] gap-1 py-0.5">
                          <Calendar className="h-3 w-3" />
                          {edu.period}
                        </Badge>
                      </div>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">
                        {edu.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
