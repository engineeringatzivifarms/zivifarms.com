import { useEffect } from 'react';
import { useReveal } from '../hooks/useReveal';
import Hero from '../components/Hero';
import Platform from '../components/Platform';
import Ecosystem from '../components/Ecosystem';
import Impact from '../components/Impact';
import Challenges from '../components/Challenges';
import WhatWeDo from '../components/WhatWeDo';
import HowItWorks from '../components/HowItWorks';
import FutureCrops from '../components/FutureCrops';
import TechStack from '../components/TechStack';
import UseCases from '../components/UseCases';
import Contact from '../components/Contact';
import MushVisionApp from '../components/MushVisionApp';
import HardwareDevice from '../components/HardwareDevice';
import PressStrip from '../components/PressStrip';

export default function Home() {
  useReveal();

  // Re-trigger reveals when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <Hero />
      <PressStrip />
      <Challenges />
      <WhatWeDo />
      <HardwareDevice />
      <MushVisionApp />
      <HowItWorks />
      <FutureCrops />
      <Contact />
    </main>
  );
}
