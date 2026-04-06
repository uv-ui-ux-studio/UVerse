import { Navbar } from './components/Navbar';
import { StorySections } from './components/StorySections';
import { CinematicScroll } from './components/CinematicScroll';
import { ScrollTopButton } from './components/ScrollTopButton';

export default function App() {
  return (
    <main className="relative h-[500vh] overflow-x-hidden">
      {/* Scrollytelling Background Layer */}
      <CinematicScroll />
      
      {/* Glassmorphic Navigation */}
      <Navbar />
      
      {/* 5 Layered Parallax Story Sections */}
      <StorySections />

      
      {/* GSAP Scroll To Top */}
      <ScrollTopButton />
    </main>
  );
}
