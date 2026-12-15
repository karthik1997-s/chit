import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TLink } from '@/components/ui/Curtain';
import { usePinnedProgress } from '@/components/ui/motion';
import { PRODUCTS } from '@/data/products';

const S = (name) => `/images/sections/${name}.jpg`;
const countFor = (cat) => {
  const n = PRODUCTS.filter((p) => p.category === cat).length;
  return `${n} ${n === 1 ? 'piece' : 'pieces'}`;
};

const WALLS = [
  {
    name: 'Gold',
    subtitle: '22K and 18K, BIS hallmarked',
    count: countFor('Gold'),
    img: S('temple-necklace'),
    alt: '22K antique temple gold necklace',
    to: '/collections?category=gold',
  },
  {
    name: 'Diamond',
    subtitle: 'Certified natural solitaires',
    count: countFor('Diamond'),
    img: S('diamond-solitaire'),
    alt: 'Certified natural diamond solitaire ring',
    to: '/collections?category=diamond',
  },
  {
    name: 'Rose Gold',
    subtitle: '18K blush gold & gemstones',
    count: countFor('Rose Gold'),
    img: S('rose-gold-bracelet'),
    alt: '18K rose gold emerald bracelet',
    to: '/collections?category=rose-gold',
  },
  {
    name: 'Silver',
    subtitle: '925 sterling silver bands',
    count: countFor('Silver'),
    img: S('silver-band'),
    alt: '925 sterling silver band ring',
    to: '/collections?category=silver',
  },
  {
    name: 'Coins',
    subtitle: '24K pure minted gold coins',
    count: countFor('Coins'),
    img: '/images/collections/coin-necklace.jpg',
    alt: '22K gold coin necklace on dark green silk',
    to: '/collections?category=coins',
  },
];

export function FiveWallsSection() {
  const [p, setP] = useState(0);
  const ref = usePinnedProgress(setP);
  const active = Math.min(
    WALLS.length - 1,
    Math.max(0, Math.floor(p * WALLS.length))
  );

  return (
    <section
      ref={ref}
      aria-label="Five walls, one for every kind of gift"
      style={{
        height: `${WALLS.length * 60}vh`,
        background: 'linear-gradient(to bottom, transparent 0%, #0B0907 10%, #0B0907 90%, transparent 100%)',
      }}
      className="relative"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-16">
        {/* Scroll-driven large outline typography in the background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[26%] -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(80px,13vw,180px)] uppercase leading-none tracking-wider opacity-60 transition-transform duration-150 ease-out"
          style={{
            WebkitTextStroke: '1px rgba(216, 184, 138, 0.16)',
            color: 'transparent',
            transform: `translateX(${10 - p * 45}%)`,
          }}
        >
          GOLD · DIAMOND · ROSE GOLD · SILVER · COINS
        </div>

        {/* Subtle warm radial glow behind the circular showcase */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle 340px at 28% 55%, rgba(216, 184, 138, 0.14), transparent 72%)',
          }}
        />

        <div className="relative mx-auto grid w-full max-w-[1360px] items-center gap-5 px-5 sm:gap-8 sm:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Left: Tall editorial portrait with category pill */}
          <div className="flex justify-center">
            <div
              className="relative h-[220px] w-[190px] overflow-hidden rounded-[24px] border border-champagne/20 bg-olive shadow-2xl sm:h-[320px] sm:w-[270px] lg:h-[min(50vh,460px)] lg:w-[min(38vh,360px)]"
            >
              {WALLS.map((wall, idx) => (
                <img
                  key={wall.name}
                  src={wall.img}
                  alt={wall.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out"
                  style={{
                    opacity: idx === active ? 1 : 0,
                    transform: idx === active ? 'scale(1)' : 'scale(1.05)',
                  }}
                />
              ))}
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-champagne/30 bg-night/80 px-4 py-1.5 backdrop-blur-sm">
                <span className="text-[11px] uppercase tracking-[0.2em] text-champagne">
                  {WALLS[active].name}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Heading + card-style category selector */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-champagne/75">
              The showroom walls
            </p>
            <h2 className="mt-2 font-display text-[clamp(30px,3.8vw,50px)] leading-[1.06] text-pearl">
              Five walls, one for
              <br />
              every kind of gift.
            </h2>

            <div className="mt-6 grid gap-2.5">
              {WALLS.map((wall, idx) => {
                const isActive = idx === active;
                return (
                  <TLink
                    key={wall.name}
                    to={wall.to}
                    className={`group flex items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-300 ${
                      isActive
                        ? 'border-champagne/40 bg-pearl/[0.06]'
                        : 'border-pearl/10 bg-transparent hover:border-pearl/25'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-[11px] tracking-[0.2em] transition-colors ${
                          isActive ? 'text-champagne' : 'text-pearl/35'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <span
                          className={`block font-display text-lg transition-colors sm:text-xl ${
                            isActive
                              ? 'text-pearl'
                              : 'text-pearl/55 group-hover:text-pearl/90'
                          }`}
                        >
                          {wall.name}
                        </span>
                        {isActive && (
                          <span className="block text-xs text-pearl/65">
                            {wall.subtitle}
                          </span>
                        )}
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-4 w-4 transition-all duration-300 ${
                        isActive
                          ? 'text-champagne opacity-100'
                          : 'text-pearl/30 opacity-0 group-hover:opacity-70'
                      }`}
                    />
                  </TLink>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const SHOWCASE_SLIDES = [
  {
    index: '01',
    eyebrow: 'Heritage 22K Gold',
    title: 'Hand-carved temple gold, made to be passed down.',
    subtitle:
      'From Lakshmi coin harams to matte-finish kadas, every piece is BIS 916 hallmarked and crafted for heirloom wear.',
    img: '/images/collections/lakshmi-haram-set.jpg',
    alt: 'Ashtalakshmi 22K temple gold haram and jhumkas',
    to: '/collections?category=gold',
    cta: 'Explore Gold',
  },
  {
    index: '02',
    eyebrow: 'Certified Diamonds',
    title: 'Natural solitaires that catch light without shouting.',
    subtitle:
      'IGI-certified VVS-EF diamonds set in 18K gold — balanced proportions for both milestone evenings and everyday grace.',
    img: '/images/collections/diamond-leaf-necklace.jpg',
    alt: 'Vana leaf marquise diamond necklace',
    to: '/collections?category=diamond',
    cta: 'Explore Diamonds',
  },
  {
    index: '03',
    eyebrow: '18K Rose Gold & Gems',
    title: 'Warm blush gold paired with deep rubies and emeralds.',
    subtitle:
      'Modern silhouettes in 18K rose gold, handset with faceted gemstones for effortless layering and gifting.',
    img: '/images/collections/ruby-drop-earrings.jpg',
    alt: 'Pear ruby and diamond rose gold drop earrings',
    to: '/collections?category=rose-gold',
    cta: 'Explore Rose Gold',
  },
  {
    index: '04',
    eyebrow: '24K Pure Bullion',
    title: 'Sealed 999.9 gold coins for auspicious beginnings.',
    subtitle:
      'Tamper-proof minted coins in 1g to 20g denominations, ready for weddings, festivals, and long-term savings.',
    img: '/images/collections/coin-necklace.jpg',
    alt: '22K gold coin necklace on dark green silk',
    to: '/collections?category=coins',
    cta: 'Explore Coins',
  },
];

export function CategoryShowcaseSection() {
  const [p, setP] = useState(0);
  const ref = usePinnedProgress(setP);
  const current = Math.min(
    SHOWCASE_SLIDES.length - 1,
    Math.max(0, Math.floor(p * SHOWCASE_SLIDES.length))
  );

  const slide = SHOWCASE_SLIDES[current];
  const total = String(SHOWCASE_SLIDES.length).padStart(2, '0');

  return (
    <section
      ref={ref}
      aria-label="Category spotlight"
      style={{ height: `${SHOWCASE_SLIDES.length * 80}vh` }}
      className="relative bg-transparent"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 45% 55% at 72% 50%, rgba(216, 184, 138, 0.12), transparent 70%)',
          }}
        />

        <div className="relative mx-auto grid w-full max-w-[1360px] items-center gap-6 px-5 pt-14 sm:gap-10 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:pt-0">
          {/* Left: Counter, title, subtitle, and dots */}
          <div>
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-champagne/80">
              <span>{slide.index}</span>
              <span className="inline-block h-px w-6 bg-pearl/25" />
              <span className="text-pearl/45">{total}</span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(48px,6.5vw,84px)] leading-[0.98] text-pearl">
              {slide.eyebrow}
            </h2>

            <p className="mt-4 max-w-sm text-sm text-pearl/65">{slide.title}</p>

            {/* Carousel dots */}
            <div className="mt-16 flex items-center gap-2.5" role="tablist" aria-label="Categories">
              {SHOWCASE_SLIDES.map((item, idx) => {
                const isActive = idx === current;
                return (
                  <span
                    key={item.eyebrow}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={item.eyebrow}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? 'w-8 bg-champagne' : 'w-2 bg-pearl/25'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right: Large rounded-square product image */}
          <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-[24px] border border-pearl/10 bg-olive shadow-2xl sm:max-w-[400px] lg:max-w-[540px]">
            {SHOWCASE_SLIDES.map((item, idx) => (
              <img
                key={item.eyebrow}
                src={item.img}
                alt={item.alt}
                className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out"
                style={{
                  opacity: idx === current ? 1 : 0,
                  transform: idx === current ? 'scale(1)' : 'scale(1.04)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
