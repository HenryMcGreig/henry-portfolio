import Navigation from '@/components/Navigation';
import Hero       from '@/components/Hero';
import VideoGrid  from '@/components/VideoGrid';
import About      from '@/components/About';
import Contact    from '@/components/Contact';

export default function Page() {
  return (
    <main>
      <Navigation />
      <Hero />
      <VideoGrid />
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-20" aria-hidden="true">
        <div className="h-px bg-gradient-to-r from-transparent via-carbon-300/40 to-transparent" />
      </div>
      <About />
      <Contact />
    </main>
  );
}
