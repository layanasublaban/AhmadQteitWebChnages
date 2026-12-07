import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { Both } from './components/Both';
import { Method } from './components/Method';
import { Story } from './components/Story';
import { Results } from './components/Results';
import { Apply } from './components/Apply';
import { Footer } from './components/Footer';
import { useReveal } from './hooks/useReveal';

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Both />
        <Method />
        <Story />
        <Results />
        <Apply />
      </main>
      <Footer />
    </>
  );
}
