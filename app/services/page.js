"use client";
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Carousel from '@/components/Carousel';
import { useAntigravityStagger } from '@/hooks/useAntigravity';
import { useEffect } from 'react';
import styles from './services.module.css';

export default function Services() {
  useAntigravityStagger('.stagger-service', '.services-grid', 0.2);
  useAntigravityStagger('.fade-up', '.events-section', 0.4);

  useEffect(() => {
    const root = document.documentElement;
    // Apply services background (falls back to --services-bg defined in globals)
    root.style.setProperty('--page-background', getComputedStyle(root).getPropertyValue('--services-bg') || '#d9d9d9');
    return () => {
      // Remove the page-specific background so other pages can set their own
      root.style.removeProperty('--page-background');
    };
  }, []);

  return (
    <div className={styles.servicesContainer}>
      {/* Hero Service */}
      <section className={styles.heroService}>
        <button className={styles.navArrow} aria-label="Previous Service">
          <ArrowLeft size={32} strokeWidth={1} />
        </button>
        <div className={styles.heroImageWrapper}>
          <Carousel folder={'AREAS_DEL_HOTEL'} />
          <div className={styles.heroOverlay}>
            <h2>Life Engineering Spa</h2>
            <p>Restore your balance.</p>
          </div>
        </div>
        <button className={styles.navArrow} aria-label="Next Service">
          <ArrowRight size={32} strokeWidth={1} />
        </button>
      </section>

    {/* Sub galleries: Dining and Monuments */}
    <section className={styles.subGalleries}>
      <div className={styles.galleryRow}>
        <div className={styles.galleryCard}>
          <h4>Dining Highlights</h4>
          <Carousel folder={'COMIDA'} autoPlay={false} interval={4000} />
        </div>
        <div className={styles.galleryCard}>
          <h4>Nearby Monuments</h4>
          <Carousel folder={'MONUMENTOS'} autoPlay={false} interval={4000} />
        </div>
      </div>
    </section>

      {/* General Services (Middle) */}
      <section className={styles.generalServices}>
        <div className="services-grid">
          <div className={styles.grid}>
            {/* Column 1 */}
            <div className={`${styles.serviceCard} stagger-service`}>
                    <div className={styles.cardImage}>
                      <Image src="/FOTOS_REALES_DEL_HOTEL/COMIDA/desayuno.jpeg" alt="Desayuno" fill style={{objectFit: 'cover'}} />
                    </div>
              <div className={styles.cardContent}>
                <h3>Fine Dining</h3>
                <p>Curated menus by Michelin-starred chefs, focusing on local, sustainable ingredients in a breathtaking setting.</p>
              </div>
            </div>

            {/* Column 2 */}
            <div className={`${styles.serviceCard} stagger-service`}>
              <div className={styles.cardImage}>
                <Image src="/FOTOS_REALES_DEL_HOTEL/BAR.jpeg" alt="Lounge" fill style={{objectFit: 'cover'}} />
              </div>
              <div className={styles.cardContent}>
                <h3>The Obsidian Bar</h3>
                <p>Exclusive cocktails and rare spirits. A perfect place to unwind and reflect on the day's journey.</p>
              </div>
            </div>

            {/* Column 3 */}
            <div className={`${styles.serviceCard} stagger-service`}>
              <div className={styles.cardImage}>
                <Image src="/FOTOS_REALES_DEL_HOTEL/RESTAURANT.jpeg" alt="Concierge" fill style={{objectFit: 'cover'}} />
              </div>
              <div className={styles.cardContent}>
                <h3>Private Concierge</h3>
                <p>Bespoke experiences tailored to your desires. From private gallery tours to yacht charters.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events & Spaces */}
      <section className="events-section">
        <div className={`${styles.eventsContainer} fade-up`}>
          <div className={styles.eventsContent}>
             <h2>Events & Gatherings</h2>
             <p>Host your high-end events in our state-of-the-art cinematic ballrooms. Designed for profound impact.</p>
             <button className="cta-button">Inquire Now</button>
          </div>
          <div className={styles.eventsImageWrapper}>
            <Image src="/FOTOS_REALES_DEL_HOTEL/events_hero_1777927979466.png" alt="Event Spaces" fill style={{objectFit: 'cover'}} />
            <div className={styles.eventsNav}>
              <button><ArrowLeft size={24} strokeWidth={1} /></button>
              <button><ArrowRight size={24} strokeWidth={1} /></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
