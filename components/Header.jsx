"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, User } from 'lucide-react';
import SignUpModal from './SignUpModal';
import styles from './Header.module.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Hotel del Principado
        </Link>
        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          <Link href="/rooms" onClick={() => setMenuOpen(false)}>Rooms</Link>
          <Link href="/discovery" onClick={() => setMenuOpen(false)}>Discovery</Link>
          <Link href="/services" onClick={() => setMenuOpen(false)}>Services</Link>
        </nav>
        <div className={styles.guestPortal}>
          <button className={styles.loginBtn} onClick={() => setIsModalOpen(true)}>
            <User size={18} strokeWidth={1.5} />
            <span>LOG IN / SIGN UP</span>
          </button>
          <button className={styles.preCheckInBtn}>PRE CHECK-IN</button>
        </div>
        <button 
          className={styles.hamburger} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      <SignUpModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </header>
  );
}
