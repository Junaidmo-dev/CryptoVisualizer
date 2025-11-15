'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
gsap.registerPlugin(ScrambleTextPlugin);
const ScrambleHoverToggle = () => {
  const textRef = useRef(null);
  const cardRef = useRef(null);
  useEffect(() => {
    const textElement = textRef.current;
    const cardElement = cardRef.current;
    if (!textElement || !cardElement) return;
    const originalText = "Hello, welcome to the Hackathon at AMC Engineering College!";
    const cipherText = "Khoor, zhofrph wr wkh Kdfndwkrq dw DPF Hqjlqhhulqj Froohjh!";
    // Start with cipher text
    textElement.textContent = cipherText;
    const animationConfig = {
      duration: 1.2,
      ease: "power2.inOut",
      scrambleText: {
        characters: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ",
        speed: 0.6,
        revealDelay: 0.1,
        tweenLength: false,
      },
    };
    const showOriginal = () => {
      gsap.to(textElement, {
        ...animationConfig,
        scrambleText: { ...animationConfig.scrambleText, text: originalText },
      });
    };
    const showCipher = () => {
      gsap.to(textElement, {
        ...animationConfig,
        scrambleText: { ...animationConfig.scrambleText, text: cipherText },
      });
    };
    cardElement.addEventListener("mouseenter", showOriginal);
    cardElement.addEventListener("mouseleave", showCipher);
    
    
    return () => {
      cardElement.removeEventListener("mouseenter", showOriginal);
      cardElement.removeEventListener("mouseleave", showCipher);
    };
  }, []);
  return (
    <div
      ref={cardRef}
      style={{
        width: '90%',
        maxWidth: '600px',
        padding: '2rem 3rem',
        borderRadius: '20px',
        background: 'rgba(255, 255, 255, 0.15)',
        boxShadow: '0 8px 40px rgba(0, 0, 0, 0.2)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        margin: '3rem auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        transition: 'box-shadow 0.3s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 12px 45px rgba(0, 0, 0, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.2)';
      }}
    >
      <h1
        ref={textRef}
        style={{
          color: 'white',
          fontFamily: 'Poppins, sans-serif',
          fontWeight: '500',
          fontSize: '1.3rem',
          letterSpacing: '0.5px',
          lineHeight: '1.6',
          overflowWrap: 'break-word',
          margin: 0,
          userSelect: 'none',
          position: 'absolute',
          whiteSpace: 'pre-wrap',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          padding: '0 1rem',
        }}
      >
        Hello World
      </h1>
    </div>
  );
};
export default ScrambleHoverToggle;