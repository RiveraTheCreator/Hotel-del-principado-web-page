"use client";
import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import styles from './Carousel.module.css';

export default function Carousel({ folder = 'AREAS_DEL_HOTEL', autoPlay = true, interval = 5000 }) {
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    fetch(`/api/images?folder=${encodeURIComponent(folder)}`)
      .then((res) => res.json())
      .then((data) => {
        if (mounted && Array.isArray(data)) setImages(data);
      })
      .catch(() => {});
    return () => { mounted = false; };
  }, [folder]);

  useEffect(() => {
    if (!autoPlay || images.length <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, images, interval]);

  function prev() {
    setIndex((i) => (i - 1 + images.length) % images.length);
  }

  function next() {
    setIndex((i) => (i + 1) % images.length);
  }

  if (!images || images.length === 0) return null;

  return (
    <div className={styles.carousel}>
      <button className={styles.nav} onClick={prev} aria-label="Prev">‹</button>
      <div className={styles.slideWrap}>
        {images.map((src, i) => (
          <div key={src} className={`${styles.slide} ${i === index ? styles.active : ''}`}>
            <Image src={src} alt={`slide-${i}`} fill style={{ objectFit: 'cover' }} priority={i === 0} />
          </div>
        ))}
      </div>
      <button className={styles.nav} onClick={next} aria-label="Next">›</button>
      <div className={styles.dots}>
        {images.map((_, i) => (
          <button key={i} className={`${styles.dot} ${i === index ? styles.dotActive : ''}`} onClick={() => setIndex(i)} aria-label={`Go to ${i+1}`} />
        ))}
      </div>
    </div>
  );
}
