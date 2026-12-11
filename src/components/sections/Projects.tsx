import { useState } from 'react';
import { projectsData } from '@/data/projects';
import type { ProjectItem } from '@/types';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Eye, ExternalLink, Lock, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'motion/react';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const getRepoButton = (repo: ProjectItem['repositorio'][0]) => {
    if (repo.type === 'github') {
      return (
        <Button
          key={repo.name}
          asChild
          variant="outline"
          size="sm"
          className="gap-2 rounded-xl text-xs font-semibold border-border hover:border-primary"
        >
          <a href={repo.url} target="_blank" rel="noopener noreferrer">
            <FaGithub className="h-4 w-4" />
            <span>{repo.name}</span>
          </a>
        </Button>
      );
    }
    if (repo.type === 'demo') {
      return (
        <Button
          key={repo.name}
          asChild
          variant="gradient"
          size="sm"
          className="gap-2 rounded-xl text-xs font-semibold"
        >
          <a href={repo.url} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" />
            <span>{repo.name}</span>
          </a>
        </Button>
      );
    }
    return (
      <Badge key={repo.name} variant="destructive" className="gap-1.5 py-1.5 px-3 text-xs font-medium">
        <Lock className="h-3.5 w-3.5" />
        <span>{repo.name}</span>
      </Badge>
    );
  };

  return (
    <section id="portfolio" className="py-20 bg-background relative">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Trabajos Recientes</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Portafolio de Proyectos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Explora mis proyectos destacados, desde sistemas ERP y e-commerce hasta plataformas de préstamos y ventas.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card
                onClick={() => setSelectedProject(project)}
                className="group relative overflow-hidden border-border/60 hover:border-primary/50 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl bg-card cursor-pointer flex flex-col h-full"
              >
                {/* Image Container with Overlay */}
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <Eye className="h-4 w-4" />
                      Ver Detalles
                    </span>
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-5 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <Badge key={tIdx} variant="secondary" className="text-[10px] font-medium px-2 py-0.5">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0.5 text-muted-foreground">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Project Modal Dialog */}
        <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
          <DialogContent className="max-w-4xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto rounded-3xl">
            {selectedProject && (
              <div className="space-y-6">
                <DialogHeader className="space-y-2">
                  <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                    <span>{selectedProject.title}</span>
                  </DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>

                {/* Media Container: Video embed OR Screenshot Image */}
                {selectedProject.videoUrl ? (
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-border bg-black shadow-lg">
                    <iframe
                      title={`Video demostrativo de ${selectedProject.title}`}
                      src={selectedProject.videoUrl}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="relative w-full max-h-[450px] rounded-2xl overflow-hidden border border-border/70 bg-card shadow-lg flex items-center justify-center">
                    <img
                      src={selectedProject.modalImage || selectedProject.img}
                      alt={selectedProject.title}
                      className="w-full h-auto object-cover object-top max-h-[450px]"
                    />
                  </div>
                )}

                {/* Modal Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Technologies */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Code2 className="h-4 w-4 text-primary" /> Tecnologías Utilizadas
                    </h4>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedProject.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="blue" className="text-xs py-1 px-3">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Repositories & Live Demos */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <ExternalLink className="h-4 w-4 text-primary" /> Enlaces & Demostración
                    </h4>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {selectedProject.repositorio.map((repo) => getRepoButton(repo))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
