'use client';

import { ReactNode, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  target?: string;
  download?: boolean;
}

export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  target,
  download,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.6 };
  const elasticX = useSpring(x, springConfig);
  const elasticY = useSpring(y, springConfig);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = el.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const pullX = (clientX - centerX) * 0.35;
      const pullY = (clientY - centerY) * 0.35;
      x.set(pullX);
      y.set(pullY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [x, y]);

  const buttonContent = (
    <motion.div
      style={{ x: elasticX, y: elasticY }}
      className="relative flex items-center justify-center w-full h-full"
    >
      {children}
    </motion.div>
  );

  const finalClassName = cn(
    'relative overflow-hidden transition-colors duration-300',
    className
  );

  return (
    <div ref={ref} className="inline-block relative">
      {href ? (
        href.startsWith('#') ? (
          <a
            href={href}
            onClick={onClick}
            className={finalClassName}
          >
            {buttonContent}
          </a>
        ) : (
          <Link
            href={href}
            target={target}
            download={download}
            onClick={onClick}
            className={finalClassName}
          >
            {buttonContent}
          </Link>
        )
      ) : (
        <button
          onClick={onClick}
          className={finalClassName}
        >
          {buttonContent}
        </button>
      )}
    </div>
  );
}