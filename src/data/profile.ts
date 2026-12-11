import type { ProfileData } from '../types';
import profileImg from '../assets/img/profile-img.jpg';

export const profileData: ProfileData = {
  name: "Cesar Castedo",
  role: "Desarrollador Full-Stack",
  rolesTyped: [
    "Desarrollador Full-Stack",
    "Ingeniero de Sistemas",
  ],
  birthDate: "2001-06-30",
  phone: "+591 76000898",
  phoneWhatsappUrl: "https://wa.link/hy8x29",
  location: "Santa Cruz, Bolivia",
  email: "cesar.castedo1@gmail.com",
  degree: "Licenciatura",
  avatar: profileImg,
  profileBg: profileImg,
  bio: "Mi nombre es Cesar Castedo, un apasionado Ingeniero de Sistemas Full Stack especializado en desarrollo web y móvil. Me entusiasma la programación y constantemente busco expandir mis conocimientos y habilidades en nuevas tecnologías y métodos para ofrecer soluciones innovadoras y efectivas.",
  longBio: "Ingeniero de Sistemas y desarrollador Full-Stack, especializado en aplicaciones web, sistemas de gestión e integración de APIs. Enfocado en crear soluciones eficientes y escalables.",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/ccastedo19",
      icon: "github"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/cesar-castedo-saucedo-823b51284/",
      icon: "linkedin"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/CesarCastedoS",
      icon: "facebook"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/alecastedo2/",
      icon: "instagram"
    }
  ]
};

export function calculateAge(birthDateString: string): number {
  const birthDate = new Date(birthDateString);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}
