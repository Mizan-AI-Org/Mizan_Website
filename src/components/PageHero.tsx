import type { ReactNode } from 'react';
import { motion } from 'motion/react';

type Props = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** Dark ink page header shared by inner pages, matching the home hero. */
export function PageHero({ eyebrow, title, lede, children, className = '' }: Props) {
  return (
    <section className={`hx-hero hx-pagehero ${className}`}>
      <div className="hx-hero__aurora" aria-hidden />
      <div className="hx-hero__grid-bg" aria-hidden />
      <div className="container-custom hx-pagehero__inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="hx-pagehero__copy"
        >
          <p className="mz-eyebrow mz-eyebrow--dark">
            <span className="mz-dot" aria-hidden /> {eyebrow}
          </p>
          <h1 className="hx-pagehero__title">{title}</h1>
          {lede && <p className="hx-lede">{lede}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
