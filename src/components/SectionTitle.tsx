import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = { id?: string; title: string; subtitle?: string; right?: ReactNode };

export function SectionTitle({ id, title, subtitle, right }: Props) {
  return (
    <div id={id} className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-2xl font-semibold text-textDeep md:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-3xl text-sm text-slate-600 md:text-base">{subtitle}</p>}
      </motion.div>
      {right}
    </div>
  );
}
