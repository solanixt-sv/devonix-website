/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import { DemoHeroGeometric } from './components/DemoHero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Team from './components/Team';
import Reviews from './components/Reviews';
import Industries from './components/Industries';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Stats from './components/Stats';
import Chatbot from './components/Chatbot';
import CustomCursor from './components/ui/CustomCursor';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-blue-500 selection:text-white scroll-smooth font-sans dark">
      <CustomCursor />
      <Navbar />
      <main>
        <DemoHeroGeometric />
        <About />
        <Stats />
        <Services />
        <Team />
        <WhyChooseUs />
        <Reviews />
        <Industries />
        <Process />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

