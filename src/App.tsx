import { CustomCursor } from './components/CustomCursor';
import { InteractiveBackground } from './components/InteractiveBackground';
import { Sidebar } from './components/layout/Sidebar';
import { NavbarMobile } from './components/layout/NavbarMobile';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Resume } from './components/sections/Resume';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { Toaster } from './components/ui/sonner';

export function App() {
  return (
    <>
      <CustomCursor />
      <InteractiveBackground />
      <Toaster position="bottom-right" />
      <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary">
        {/* Navigation */}
        <Sidebar />
        <NavbarMobile />

        {/* Main Content Area */}
        <main className="relative z-10 lg:pl-72 transition-all duration-300">
          <Hero />
          <About />
          <Resume />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}

export default App;
