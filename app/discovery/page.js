"use client";
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useAntigravityParallax } from '@/hooks/useAntigravity';
import styles from './discovery.module.css';

const CATEGORIES = [
  { id: 1, name: 'History', desc: 'Explore the roots of the Principality.' },
  { id: 2, name: 'Nature', desc: 'Hidden trails and serene landscapes.' },
  { id: 3, name: 'Culture', desc: 'Museums, galleries, and local art.' },
  { id: 4, name: 'Gastronomy', desc: 'Taste the authentic flavors.' },
  { id: 5, name: 'Nightlife', desc: 'Exclusive lounges and vibrant clubs.' },
  { id: 6, name: 'Shopping', desc: 'High-end boutiques and local artisans.' },
  { id: 7, name: 'Architecture', desc: 'Marvel at historical facades.' },
  { id: 8, name: 'Events', desc: 'Festivals and seasonal gatherings.' },
  { id: 9, name: 'Secret Spots', desc: 'Only known to the locals.' },
];

export default function Discovery() {
  const [activeCard, setActiveCard] = useState(null);
  const [originCoords, setOriginCoords] = useState({ x: 0, y: 0 });
  const overlayRef = useRef(null);

  useAntigravityParallax('.parallax-slow', 0.1);
  useAntigravityParallax('.parallax-med', 0.3);
  useAntigravityParallax('.parallax-fast', 0.5);

  const handleCircleClick = (e, cat) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    setOriginCoords({ x, y });
    setActiveCard(cat);
    document.body.classList.add('ag-dim-active', 'dimmed');
  };

  const closeOverlay = () => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        scale: 0,
        opacity: 0,
        x: originCoords.x - window.innerWidth / 2,
        y: originCoords.y - window.innerHeight / 2,
        duration: 0.6,
        ease: "power3.in",
        onComplete: () => {
          setActiveCard(null);
          document.body.classList.remove('dimmed');
          setTimeout(() => document.body.classList.remove('ag-dim-active'), 800);
        }
      });
    }
  };

  useEffect(() => {
    if (activeCard && overlayRef.current) {
      gsap.fromTo(overlayRef.current,
        {
          scale: 0,
          opacity: 0,
          x: originCoords.x - window.innerWidth / 2,
          y: originCoords.y - window.innerHeight / 2,
        },
        {
          scale: 1,
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.75)"
        }
      );
    }
  }, [activeCard, originCoords]);

  return (
    <div className={styles.discoveryContainer}>
      <div className={styles.heroGallery}>
        <div className={`${styles.gallerySlot} parallax-slow`}>
          <Image src="/FOTOS_REALES_DEL_HOTEL/MONUMENTOS/monumento-angel.jpeg" alt="Monumento Angel" fill style={{objectFit: 'cover'}} />
        </div>
        <div className={`${styles.gallerySlot} ${styles.slotCenter} parallax-fast`}>
          <Image src="/FOTOS_REALES_DEL_HOTEL/MONUMENTOS/monumento-bellas-artes.jpeg" alt="Bellas Artes" fill style={{objectFit: 'cover'}} />
        </div>
        <div className={`${styles.gallerySlot} parallax-med`}>
          <Image src="/FOTOS_REALES_DEL_HOTEL/MONUMENTOS/monumento-fuente.jpeg" alt="Fuente" fill style={{objectFit: 'cover'}} />
        </div>
      </div>

      <div className={styles.gridSection}>
        <h2 className={styles.gridTitle}>The Local Secrets</h2>
        <div className={styles.circleGrid}>
          {CATEGORIES.map(cat => (
            <button 
              key={cat.id} 
              className={styles.circleBtn}
              onClick={(e) => handleCircleClick(e, cat)}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {activeCard && (
        <div className={styles.overlayContainer} onClick={closeOverlay}>
          <div 
            ref={overlayRef} 
            className={`${styles.infoCard} glass-panel`}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>{activeCard.name}</h3>
            <p>{activeCard.desc}</p>
            <button className={styles.closeBtn} onClick={closeOverlay}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
