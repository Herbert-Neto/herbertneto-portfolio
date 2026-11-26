import { Footer, Header } from './components';
import {
  About,
  Contact,
  Hero,
  Projects,
  Services,
  Technologies,
} from './sections';

function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background text-text flex flex-col">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:border focus:border-accent focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-text"
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal" className="flex-1">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Technologies />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
