import React from 'react';

interface MobileFormViewportAssistProps {
  containerRef: React.RefObject<HTMLElement | null>;
  currentStep?: number;
  totalSteps?: number;
  onPrimaryAction?: () => void;
  primaryActionLabel?: string;
}

/**
 * Neutralized auxiliary viewport bar:
 * Registration modals now rely exclusively on a single contextual navigation bar
 * at the natural bottom of the active step container and native dynamic viewport (dvh)
 * CSS rules with scroll-padding-bottom, preventing duplicate "Prev/Next/Done" bars
 * and eliminating conflicting JS scroll/height recalculations when the mobile virtual keyboard opens.
 */
export const MobileFormViewportAssist: React.FC<MobileFormViewportAssistProps> = () => {
  return null;
};
