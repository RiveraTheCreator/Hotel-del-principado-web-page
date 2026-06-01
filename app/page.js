"use client";
import { useEffect } from 'react';
import Image from 'next/image';
import Carousel from '@/components/Carousel';
import Link from 'next/link';
import { useAntigravityParallax, useAntigravityIdleFloat, useAntigravityStagger } from '@/hooks/useAntigravity';
import styles from './page.module.css';

export default function Home() {
  useAntigravityParallax('.parallax-img', 0.5);
  useAntigravityIdleFloat('.ag-float');
  useAntigravityStagger('.stagger-item', '.stagger-container', 0.5);

  return (
    <div className={styles.home}>
      <aside className={styles.sidebar}>
        <div className={styles.followText}>FOLLOW</div>
        <div className={styles.sidebarLine}></div>
      </aside>

      <div className={styles.content}>
        <div className={styles.leftCol}>
          <h1 className={styles.title}>The Art of<br/>Disconnection</h1>
          
          <div className={`${styles.cards} stagger-container`}>
            <Link href="/rooms" className={`${styles.card} glass-panel ag-float stagger-item`}>
              <h3>Rooms</h3>
              <p>Sanctuaries of rest</p>
            </Link>
            <Link href="/services" className={`${styles.card} glass-panel ag-float stagger-item`}>
              <h3>Dining</h3>
              <p>Culinary excellence</p>
            </Link>
            <Link href="/services" className={`${styles.card} glass-panel ag-float stagger-item`}>
              <h3>Spa</h3>
              <p>Life engineering</p>
            </Link>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.imageWrapper}>
            <Carousel folder={'AREAS_DEL_HOTEL'} />
          </div>
        </div>
      </div>
    </div>
  );
}
