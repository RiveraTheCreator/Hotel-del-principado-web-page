"use client";
import { useState } from 'react';
import { X } from 'lucide-react';
import styles from './SignUpModal.module.css';

export default function SignUpModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={`${styles.modalContainer} glass-panel`} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose} aria-label="Close">
          <X size={24} strokeWidth={1.5} />
        </button>

        {!submitted ? (
          <div className={styles.formContent}>
            <h2>Join the Disconnection</h2>
            <p>Enter your details to create your guest portal account.</p>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <input type="text" placeholder="Full Name" required />
              </div>
              <div className={styles.inputGroup}>
                <input type="email" placeholder="Email Address" required />
              </div>
              <div className={styles.inputGroup}>
                <input type="tel" placeholder="Phone Number" required />
              </div>
              <div className={styles.inputGroup}>
                <input type="text" placeholder="Preferred Dates (Optional)" />
              </div>
              <button type="submit" className="cta-button">Sign Up</button>
            </form>
          </div>
        ) : (
          <div className={styles.successContent}>
            <h2>Datos confirmados.</h2>
            <p>Tu CÓDIGO PROVISIONAL ha sido enviado a tu correo.</p>
          </div>
        )}
      </div>
    </div>
  );
}
