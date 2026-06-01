"use client";
import Image from 'next/image';
import Carousel from '@/components/Carousel';
import { Wifi, Coffee, Tv, Bath, Wind, Key, Lock, Phone, Droplets } from 'lucide-react';
import { useAntigravityStagger, useAntigravityParallax } from '@/hooks/useAntigravity';
import styles from './rooms.module.css';

export default function Rooms() {
  useAntigravityStagger('.stagger-fade', '.room-card', 0.2);
  useAntigravityParallax('.parallax-room', 0.2);

  return (
    <div className={styles.roomsContainer}>
      <header className={styles.pageHeader}>
        <h1>The Sanctuaries</h1>
        <p>Your personal retreat into quiet luxury.</p>
      </header>

      <div className={styles.roomList}>
        {/* Room Card 1 */}
        <article className={`${styles.roomCard} room-card`}>
          {/* Panel 1: Intro */}
          <div className={styles.panel}>
            <div className={styles.panelLeft}>
              <div className={styles.imgWrap}>
                <Carousel folder={'HABITACIONES'} />
              </div>
            </div>
            <div className={`${styles.panelRight} stagger-fade`}>
              <h2>The Grand Suite</h2>
              <p>Experience expansive views and unparalleled comfort. Designed for the discerning traveler who expects nothing but the best. Marble accents and warm lighting create a perfect cinematic atmosphere.</p>
            </div>
          </div>

          {/* Panel 2: Amenities */}
          <div className={`${styles.panel} ${styles.panelReverse}`}>
            <div className={styles.panelLeft}>
              <div className={styles.grid3x3}>
                <div className={styles.iconWrap}><Wifi/></div>
                <div className={styles.iconWrap}><Coffee/></div>
                <div className={styles.iconWrap}><Tv/></div>
                <div className={styles.iconWrap}><Bath/></div>
                <div className={styles.iconWrap}><Wind/></div>
                <div className={styles.iconWrap}><Key/></div>
                <div className={styles.iconWrap}><Lock/></div>
                <div className={styles.iconWrap}><Phone/></div>
                <div className={styles.iconWrap}><Droplets/></div>
              </div>
            </div>
            <div className={`${styles.panelRight} stagger-fade`}>
              <div className={styles.imgWrapSecondary}>
                <div className={styles.thumbGrid}>
                  <div className={styles.thumb}><Image src="/FOTOS_REALES_DEL_HOTEL/HABITACIONES/Habitacion-real-01.jpeg" alt="Habitacion 1" fill style={{objectFit: 'cover'}} /></div>
                  <div className={styles.thumb}><Image src="/FOTOS_REALES_DEL_HOTEL/HABITACIONES/Habitacion-real-02.jpeg" alt="Habitacion 2" fill style={{objectFit: 'cover'}} /></div>
                  <div className={styles.thumb}><Image src="/FOTOS_REALES_DEL_HOTEL/HABITACIONES/habitacion-marco-minimalista.jpeg" alt="Habitacion marco" fill style={{objectFit: 'cover'}} /></div>
                </div>
              </div>
            </div>
          </div>

          {/* Panel 3: Booking */}
          <div className={styles.panel}>
            <div className={styles.panelLeft}>
              <div className={styles.imgWrapSecondary}>
                <div className={styles.thumbGrid}>
                  <div className={styles.thumb}><Image src="/FOTOS_REALES_DEL_HOTEL/HABITACIONES/HABITACION.jpeg" alt="Habitacion general" fill style={{objectFit: 'cover'}} /></div>
                  <div className={styles.thumb}><Image src="/FOTOS_REALES_DEL_HOTEL/HABITACIONES/Habitacion-real-02.jpeg" alt="Habitacion 2" fill style={{objectFit: 'cover'}} /></div>
                  <div className={styles.thumb}><Image src="/FOTOS_REALES_DEL_HOTEL/HABITACIONES/Habitacion-real-01.jpeg" alt="Habitacion 1" fill style={{objectFit: 'cover'}} /></div>
                </div>
              </div>
            </div>
            <div className={`${styles.panelRight} stagger-fade ${styles.bookingPanel}`}>
              <h3>Ready to Disconnect?</h3>
              <p>Reserve your sanctuary today and begin your journey into absolute tranquility.</p>
              <button className="cta-button">Book The Grand Suite</button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
