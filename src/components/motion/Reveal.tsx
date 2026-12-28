import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { easeOut } from '../../lib/motion';

type Props = { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'p' | 'li' };

/** Content rises out of a light blur once, the first time it enters the viewport. */
export function Reveal({ children, delay = 0, className, as = 'div' }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, filter: 'blur(8px)' }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: reduce ? 0.3 : 0.9, delay, ease: easeOut }}
    >
      {children}
    </Tag>
  );
}
