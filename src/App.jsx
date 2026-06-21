import { hotelConfig } from "./data/hotelConfig.js";
import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { BookingStrip } from "./components/BookingStrip.jsx";
import { Suites } from "./components/Suites.jsx";
import { Amenities } from "./components/Amenities.jsx";
import { Experiences } from "./components/Experiences.jsx";
import { Gallery } from "./components/Gallery.jsx";
import { Dining } from "./components/Dining.jsx";
import { Reviews } from "./components/Reviews.jsx";
import { Faq } from "./components/Faq.jsx";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./components/Footer.jsx";
import { FloatingContact } from "./components/FloatingContact.jsx";

export default function App() {
  return (
    <div
      className="site-shell"
      style={{
        "--color-primary": hotelConfig.theme.primary,
        "--color-primary-soft": hotelConfig.theme.primarySoft,
        "--color-secondary": hotelConfig.theme.secondary,
        "--color-accent": hotelConfig.theme.accent,
        "--color-wine": hotelConfig.theme.wine,
        "--color-ink": hotelConfig.theme.ink,
        "--color-muted": hotelConfig.theme.muted,
        "--color-soft": hotelConfig.theme.soft,
      }}
    >
      <Header config={hotelConfig} />
      <main>
        <Hero config={hotelConfig} />
        <BookingStrip config={hotelConfig} />
        <Suites config={hotelConfig} />
        <Amenities config={hotelConfig} />
        <Experiences config={hotelConfig} />
        <Gallery config={hotelConfig} />
        <Dining config={hotelConfig} />
        <Reviews config={hotelConfig} />
        <Faq config={hotelConfig} />
        <Contact config={hotelConfig} />
      </main>
      <Footer config={hotelConfig} />
      <FloatingContact config={hotelConfig} />
    </div>
  );
}
