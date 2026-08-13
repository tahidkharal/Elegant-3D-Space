import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  HeartHandshake,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from 'lucide-react';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import heroStillLife from '@/assets/hero-still-life.jpg';

const queryClient = new QueryClient();

const services = [
  { number: '01', title: 'Manucure signature', detail: 'Soin précis · finition naturelle', price: 'sur mesure' },
  { number: '02', title: 'Nail art', detail: 'Dessins délicats · détail libre', price: 'sur devis' },
  { number: '03', title: 'Bohaé Head Spa', detail: 'Rituel cuir chevelu · lâcher prise', price: 'sur réservation' },
];

const reviews = [
  {
    name: 'Emma Smanio',
    text: 'Faustine a réalisé un travail magnifique, chaque main est façonnée avec une précision rare. Une atmosphère cosy et un accueil chaleureux.',
    note: 'Visité en juin',
  },
  {
    name: 'Claire Félix',
    text: 'Méticuleuse, délicate, patiente — Faustine est toujours prête à réaliser les manucures les plus complexes. Une adresse précieuse.',
    note: 'Visité en décembre',
  },
  {
    name: 'Véronique Chapuis',
    text: 'Très professionnelle et bienveillante. Le salon est impeccable, agréable, et Faustine prend vraiment le temps de répondre.',
    note: 'Visité en juin',
  },
];

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.dm-reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item) => item.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function BookingPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <div
      className={`dm-booking-overlay ${open ? 'open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Réserver un rendez-vous"
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      data-testid="dialog-booking"
    >
      <div className="dm-booking-panel">
        <div className="dm-booking-header">
          <h2>Votre moment commence ici.</h2>
          <button className="dm-close" onClick={onClose} aria-label="Fermer" data-testid="button-close-booking">
            <X size={17} />
          </button>
        </div>
        <p>Choisissez votre rituel et laissez Faustine préparer votre parenthèse sur mesure à Valenciennes.</p>
        <div className="dm-booking-links">
          <a className="dm-booking-link" href="https://www.planity.com/" target="_blank" rel="noreferrer" data-testid="link-planity-booking">
            <span>Réserver en ligne · Planity</span><ArrowUpRight size={16} />
          </a>
          <a className="dm-booking-link" href="tel:+33786385138" data-testid="link-phone-booking">
            <span>Appeler le +33 7 86 38 51 38</span><Phone size={16} />
          </a>
          <a className="dm-booking-link" href="https://maps.google.com/?q=4+Rue+Sainte-Catherine,+59300+Valenciennes,+France" target="_blank" rel="noreferrer" data-testid="link-map-booking">
            <span>4 Rue Sainte-Catherine · Valenciennes</span><MapPin size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const artRef = useRef<HTMLDivElement>(null);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openBooking = () => {
    setMenuOpen(false);
    setBookingOpen(true);
  };

  const handleArtMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!artRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = artRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    artRef.current.style.transform = `rotateX(${y * -5}deg) rotateY(${x * 5}deg)`;
  };

  const resetArt = () => {
    if (artRef.current) artRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  const navTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="dm-page">
      <header className={`dm-nav ${scrolled ? 'is-scrolled' : ''}`} data-testid="header-navigation">
        <a href="#top" className="dm-logo" aria-label="Dulce Mariposa, accueil" data-testid="link-home">
          <span className="dm-mark">d</span>
          <span className="dm-wordmark">Dulce Mariposa<small>beauty atelier · Valenciennes</small></span>
        </a>
        <nav className="dm-nav-links" aria-label="Navigation principale">
          <a href="#ritual" data-testid="link-nav-ritual">L'atelier</a>
          <a href="#services" data-testid="link-nav-services">Rituels</a>
          <a href="#reviews" data-testid="link-nav-reviews">Mots doux</a>
          <a href="#visit" data-testid="link-nav-visit">Venir</a>
        </nav>
        <button className="dm-nav-book" onClick={openBooking} data-testid="button-nav-booking">Prendre rendez-vous <ArrowUpRight size={14} /></button>
        <button className="dm-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <div className={`dm-mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <nav>
          <a href="#ritual" onClick={() => navTo('ritual')} data-testid="link-mobile-ritual">L'atelier</a>
          <a href="#services" onClick={() => navTo('services')} data-testid="link-mobile-services">Rituels</a>
          <a href="#reviews" onClick={() => navTo('reviews')} data-testid="link-mobile-reviews">Mots doux</a>
          <a href="#visit" onClick={() => navTo('visit')} data-testid="link-mobile-visit">Venir</a>
        </nav>
        <div className="dm-mobile-footer"><span>4 Rue Sainte-Catherine</span><span>Valenciennes · 59300</span></div>
      </div>

      <section className="dm-hero" id="top">
        <div className="dm-hero-grid">
          <div className="dm-hero-copy-block">
            <div className="dm-hero-kicker dm-reveal"><span />Beauty atelier · Valenciennes</div>
            <h1 className="dm-reveal dm-delay-1">A little <em>ritual</em> for you.</h1>
            <p className="dm-hero-copy dm-reveal dm-delay-2">Des mains dessinées avec soin. Un cuir chevelu apaisé. Une adresse confidentielle où le temps ralentit.</p>
            <div className="dm-hero-actions dm-reveal dm-delay-3">
              <button className="dm-primary-button" onClick={openBooking} data-testid="button-hero-booking">Réserver votre parenthèse <ArrowUpRight size={15} /></button>
              <button className="dm-ghost-button" onClick={() => navTo('ritual')} data-testid="button-discover-ritual">Découvrir <ArrowDown size={14} /></button>
            </div>
          </div>
          <div className="dm-hero-art dm-reveal dm-delay-2" ref={artRef} onMouseMove={handleArtMove} onMouseLeave={resetArt} data-testid="image-hero-still-life">
            <div className="dm-hero-image"><img src={heroStillLife} alt="Composition douce et sculpturale de l'atelier Dulce Mariposa" /></div>
            <div className="dm-art-note">le geste juste</div>
          </div>
        </div>
        <div className="dm-scroll-cue">Entrer dans l'atelier</div>
      </section>

      <div className="dm-marquee" aria-label="Dulce Mariposa, un rituel pour vous">
        <div className="dm-marquee-track">
          {Array.from({ length: 4 }).map((_, index) => <span key={index}>Manucure d'exception <i /> Head Spa Bohaé <i /> Le temps pour soi <i /></span>)}
        </div>
      </div>

      <section className="dm-section" id="ritual">
        <div className="dm-section-inner">
          <div className="dm-intro">
            <div>
              <div className="dm-eyebrow dm-reveal">01 · L'atelier</div>
              <h2 className="dm-reveal dm-delay-1">La beauté dans le <em>détail.</em></h2>
            </div>
            <div className="dm-intro-copy dm-reveal dm-delay-2">
              <p><strong>Dulce Mariposa</strong> est un petit salon de quartier pensé comme une pièce à soi. Ici, Faustine écoute, observe, puis travaille lentement — jusqu'à ce que chaque détail tombe juste.</p>
              <a href="#services" className="dm-inline-link" data-testid="link-explore-rituals">Explorer les rituels <ChevronRight size={14} /></a>
            </div>
          </div>
          <div className="dm-studio-rail">
            <div className="dm-studio-photo dm-reveal dm-delay-1" aria-label="La lumière chaleureuse de l'atelier" data-testid="visual-studio"></div>
            <div className="dm-studio-caption dm-reveal dm-delay-2">Une atmosphère<br />chaude · nette · sincère<br /><br />LGBTQ+ friendly</div>
          </div>
        </div>
      </section>

      <section className="dm-section dm-dark-section" id="services">
        <div className="dm-section-inner">
          <div className="dm-service-layout">
            <div className="dm-service-intro">
              <div className="dm-eyebrow dm-reveal">02 · Rituels</div>
              <h2 className="dm-reveal dm-delay-1">Ce qui vous fera <em>fondre.</em></h2>
              <p className="dm-reveal dm-delay-2">Chaque rendez-vous est une conversation entre vos envies et le geste de Faustine. Pas de formule automatique — seulement la bonne attention, au bon moment.</p>
            </div>
            <div className="dm-service-list dm-reveal dm-delay-2">
              {services.map((service) => (
                <button className="dm-service" key={service.number} onClick={openBooking} data-testid={`button-service-${service.number}`}>
                  <span className="dm-service-number">{service.number}</span>
                  <span><h3>{service.title}</h3><p>{service.detail}</p></span>
                  <span className="dm-service-price">{service.price}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="dm-section" id="headspa">
        <div className="dm-section-inner">
          <div className="dm-headspa">
            <div className="dm-headspa-art dm-reveal" aria-label="Composition abstraite inspirée du rituel Bohaé Head Spa" data-testid="visual-headspa"></div>
            <div className="dm-headspa-copy">
              <div className="dm-eyebrow dm-reveal">03 · L'expérience Bohaé</div>
              <h2 className="dm-reveal dm-delay-1">Défaire les nœuds. <em>Respirer.</em></h2>
              <p className="dm-reveal dm-delay-2">Un rituel du cuir chevelu qui invite le corps entier à relâcher. Des pressions lentes, des textures enveloppantes, et cette sensation rare de sortir plus légère qu'en arrivant.</p>
              <span className="dm-pill dm-reveal dm-delay-3">Bohaé Head Spa · 4.7 / 5</span>
            </div>
          </div>
        </div>
      </section>

      <section className="dm-section dm-reviews" id="reviews">
        <div className="dm-section-inner">
          <div className="dm-eyebrow dm-reveal">04 · Mots doux</div>
          <h2 className="dm-reveal dm-delay-1">Elles repartent avec le <em>sourire.</em></h2>
          <div className="dm-review-grid">
            {reviews.map((review, index) => (
              <article className="dm-review dm-reveal" key={review.name} style={{ transitionDelay: `${index * 120}ms` }} data-testid={`card-review-${index}`}>
                <div className="dm-stars" aria-label="5 étoiles"><Star size={13} fill="currentColor" strokeWidth={1} /><Star size={13} fill="currentColor" strokeWidth={1} /><Star size={13} fill="currentColor" strokeWidth={1} /><Star size={13} fill="currentColor" strokeWidth={1} /><Star size={13} fill="currentColor" strokeWidth={1} /></div>
                <blockquote>“{review.text}”</blockquote>
                <div className="dm-review-meta">{review.name}</div>
                <div className="dm-review-source">{review.note} · Google</div>
              </article>
            ))}
          </div>
          <div className="dm-rating dm-reveal"><strong>5.0</strong><span><Star size={13} fill="currentColor" strokeWidth={1} /><br />13 avis vérifiés</span></div>
        </div>
      </section>

      <section className="dm-section" id="visit">
        <div className="dm-section-inner">
          <div className="dm-location">
            <div className="dm-location-card dm-reveal">
              <div className="dm-eyebrow">05 · Venir</div>
              <h3>Une porte<br />à pousser<br />doucement.</h3>
              <div className="dm-detail"><MapPin /><span>4 Rue Sainte-Catherine<br />59300 Valenciennes, France</span></div>
              <div className="dm-detail"><Phone /><a href="tel:+33786385138" data-testid="link-footer-phone">+33 7 86 38 51 38</a></div>
              <div className="dm-detail"><HeartHandshake /><span>LGBTQ+ friendly</span></div>
            </div>
            <div className="dm-location-copy">
              <div className="dm-eyebrow dm-reveal">Le studio vous attend</div>
              <h2 className="dm-reveal dm-delay-1">On se retrouve <em>bientôt ?</em></h2>
              <p className="dm-reveal dm-delay-2">Pour une première visite ou votre rituel habituel, écrivez à Faustine ou réservez directement en ligne.</p>
              <button className="dm-primary-button dm-reveal dm-delay-3" onClick={openBooking} data-testid="button-location-booking">Choisir mon moment <CalendarDays size={15} /></button>
            </div>
          </div>
        </div>
      </section>

      <footer className="dm-footer">
        <div className="dm-footer-inner">
          <div className="dm-footer-title dm-reveal">See you in the <em>studio.</em></div>
          <div className="dm-footer-bottom">
            <span>Dulce Mariposa · Valenciennes</span>
            <a href="tel:+33786385138" data-testid="link-footer-call">+33 7 86 38 51 38</a>
            <span>© {new Date().getFullYear()} · Beauty with care</span>
          </div>
        </div>
      </footer>
      <BookingPanel open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;