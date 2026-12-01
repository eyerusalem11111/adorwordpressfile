import React, { useRef, useState, useEffect } from 'react';

interface ScrollAnimationProps {
  children: React.ReactNode;
  animation: 'flip-3d' | 'split-y' | 'multi-left' | 'multi-right' | 'multi-up' | 'pixel-gather';
  delay?: number;
  className?: string;
  triggerOnce?: boolean;
}

export const ScrollAnimation: React.FC<ScrollAnimationProps> = ({
  children,
  animation,
  delay = 0,
  className = '',
  triggerOnce = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
    if (inViewport) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '40px 0px 40px 0px',
      }
    );

    observer.observe(el);

    // Fallback safety timer so cards inside transformed parents never stay invisible
    const safetyTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [triggerOnce]);

  const animClass =
    animation === 'flip-3d'
      ? 'animate-flip-3d'
      : animation === 'split-y'
      ? 'animate-split-y'
      : animation === 'multi-left'
      ? 'animate-multi-left'
      : animation === 'multi-right'
      ? 'animate-multi-right'
      : 'animate-multi-up';

  return (
    <div
      ref={ref}
      className={`${className} ${isVisible ? animClass : 'opacity-0'}`}
      style={{
        animationDelay: isVisible ? `${Math.min(delay, 240)}ms` : '0ms',
        animationFillMode: 'both',
      }}
    >
      {children}
    </div>
  );
};


