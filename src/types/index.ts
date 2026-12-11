export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface ProfileData {
  name: string;
  role: string;
  rolesTyped: string[];
  birthDate: string;
  phone: string;
  phoneWhatsappUrl: string;
  location: string;
  email: string;
  degree: string;
  bio: string;
  longBio: string;
  avatar: string;
  profileBg: string;
  socials: SocialLink[];
}

export interface EducationItem {
  institution: string;
  period: string;
  degree: string;
  description: string;
}

export interface ExperienceItem {
  company: string;
  period: string;
  modality: string;
  location: string;
  tasks: string[];
}

export interface SkillItem {
  name: string;
  iconName: string;
}

export interface ProjectRepo {
  name: string;
  url: string;
  type: 'github' | 'demo' | 'locked';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  img: string;
  technologies: string[];
  repositorio: ProjectRepo[];
  videoUrl?: string;
  modalImage?: string;
}
