import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs text-[#687488] mb-3">Technical skills</p>
          <h2
            id="skills-heading"
            className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#F3F5F8] leading-[1.06]"
          >
            Tools &amp; foundations<span className="text-[#34D399]">.</span>
          </h2>
        </div>

        {/* Interactive filter buttons */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 text-xs font-mono rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'border-[#34D399]/50 bg-[#34D399]/10 text-[#34D399]'
                : 'border-white/[0.08] bg-transparent text-[#A0A9B8] hover:border-white/[0.2] hover:text-[#F3F5F8]'
            }`}
          >
            All ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1.5 text-xs font-mono rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category.id
                  ? 'border-[#34D399]/50 bg-[#34D399]/10 text-[#34D399]'
                  : 'border-white/[0.08] bg-transparent text-[#A0A9B8] hover:border-white/[0.2] hover:text-[#F3F5F8]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal numbered editorial rows */}
      <div className="mt-10 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
        {visibleCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 sm:py-7 items-baseline transition-colors duration-150 hover:bg-white/[0.015]"
          >
            <div className="md:col-span-4 flex items-baseline gap-5">
              <span className="font-mono text-xs text-[#687488] tabular-nums shrink-0">
                {category.index}
              </span>
              <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-normal text-[#F3F5F8]">
                {category.label}
              </h3>
            </div>

            <div className="md:col-span-8">
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#A0A9B8]">
                {category.items.map((item, itemIdx) => (
                  <span key={item}>
                    <span className="text-[#D8DEE9] hover:text-[#34D399] transition-colors">
                      {item}
                    </span>
                    {itemIdx < category.items.length - 1 && (
                      <span aria-hidden="true" className="mx-2.5 text-white/20">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
