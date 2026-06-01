"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Cubic bezier for Antigravity standard easing (smooth, elastic deceleration)
export const AG_EASE = "CustomEase.create('ag', 'M0,0 C0.19,1 0.22,1 1,1')";

/**
 * Hook for staggered entrances of lists/grids.
 * Applies a 150ms-300ms delay stagger.
 */
export const useAntigravityStagger = (selector, triggerSelector, delay = 0) => {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    gsap.fromTo(elements, 
      { opacity: 0, y: 50 },
      {
        scrollTrigger: {
          trigger: triggerSelector || elements[0],
          start: "top 85%",
        },
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2, // 200ms stagger
        ease: "power3.out",
        delay: delay
      }
    );
  }, [selector, triggerSelector, delay]);
};

/**
 * Hook for deep parallax scrolling elements.
 */
export const useAntigravityParallax = (selector, speed = 1) => {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => {
      gsap.to(el, {
        yPercent: speed * 30, // Move 30% of its height based on speed
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    });
  }, [selector, speed]);
};

/**
 * Hook for the subtle Y-axis floating animation (Idle State)
 */
export const useAntigravityIdleFloat = (selector) => {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el, index) => {
      gsap.to(el, {
        y: "-=15",
        duration: 2 + (index * 0.2),
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    });
  }, [selector]);
};
