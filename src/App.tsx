import Advantages from '@/components/Advantages';
import CallBar from '@/components/CallBar';
import Contacts from '@/components/Contacts';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Services from '@/components/Services';

function App() {
  return (
    <div className="font-body text-ink-900 antialiased">
      <Hero />
      <main>
        <Services />
        <Advantages />
        <CallBar />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;

