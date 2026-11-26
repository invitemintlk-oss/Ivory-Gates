'use client';

import React, { useState, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

interface EnvelopeOpenerProps {
  onEnvelopeOpen: () => void;
}

function GuestNameOnEnvelope() {
  const searchParams = useSearchParams();
  const prefix = searchParams.get('p');
  const name = searchParams.get('n');

  if (prefix && name) {
    return (
      <span className="relative inline-block mt-4 px-6 py-2">
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-lg"></span>
        <span className="absolute bottom-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"></span>
        <span className="relative block font-serif italic text-2xl sm:text-3xl tracking-[0.15em] text-[#fdfbf7] drop-shadow-lg">
          {prefix} {name}
        </span>
      </span>
    );
  }
  
  return null;
}

export function EnvelopeOpener({ onEnvelopeOpen }: EnvelopeOpenerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleEnvelopeClick = () => {
    if (isAnimating || isOpen) return;

    setIsAnimating(true);
    setIsOpen(true);

    setTimeout(() => {
      setShowContent(true);
      onEnvelopeOpen();
    }, 2600);
  };

  const petals = Array.from({ length: 16 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2.5,
    duration: 10 + Math.random() * 8,
    scale: 0.5 + Math.random() * 0.9,
    drift: Math.random() * 120 - 60,
  }));

  const sparkles = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 3,
  }));

  return (
    <AnimatePresence mode="wait">
      {!showContent && (
        <motion.section
          key="envelope-section"
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.9, ease: 'easeInOut' },
          }}
          className="fixed inset-0 z-50 overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#4a0e17,#2a050a_80%)]" />

          {/* Soft ambient glow */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: [0.8, 1, 0.85],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="absolute top-[-12rem] left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[#a81c1c]/10 blur-3xl" />
            <div className="absolute bottom-[-10rem] left-1/2 h-[24rem] w-[36rem] -translate-x-1/2 rounded-full bg-[#f5e6c8]/[0.07] blur-3xl" />
          </motion.div>

          {/* Spotlight */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: [0.4, 0.6, 0.45],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="absolute left-1/2 top-0 h-[40rem] w-[24rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,240,200,0.16),rgba(255,240,200,0.04)_35%,transparent_72%)] blur-2xl" />
          </motion.div>

          {/* Christian-inspired geometric pattern overlay */}
          <div className="absolute inset-0 opacity-[0.08] mix-blend-screen pointer-events-none">
            <div
              className="h-full w-full"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 20px 20px, rgba(168, 28, 28,0.35) 1.2px, transparent 1.2px),
                  linear-gradient(rgba(168, 28, 28,0.12) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(168, 28, 28,0.12) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px, 80px 80px, 80px 80px',
                backgroundPosition: '0 0, 0 0, 0 0',
              }}
            />
          </div>

          {/* Top and bottom ornamental fade */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/25 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/30 to-transparent" />

          {/* Gold ceremonial rings */}
          <motion.div
            className="absolute -top-24 -right-24 h-72 w-72 rounded-full border border-[#a81c1c]/15"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full border border-[#a81c1c]/10"
            animate={{ rotate: -360 }}
            transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          />

          {/* Floating sparkles */}
          <div className="absolute inset-0 pointer-events-none">
            {sparkles.map((item) => (
              <motion.span
                key={item.id}
                className="absolute h-1 w-1 rounded-full bg-[#f8e6a6]"
                style={{ left: item.left, top: item.top }}
                animate={{
                  opacity: [0, 0.8, 0],
                  scale: [0.6, 1.2, 0.6],
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Floating lotus petals */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {petals.map((petal) => (
              <motion.div
                key={petal.id}
                className="absolute top-[-10%]"
                style={{ left: petal.left }}
                animate={{
                  y: ['0vh', '115vh'],
                  x: [0, petal.drift, petal.drift * -0.35],
                  rotate: [0, 120, 240],
                  opacity: [0, 0.8, 0.65, 0],
                }}
                transition={{
                  duration: petal.duration,
                  delay: petal.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <div
                  className="h-5 w-3 rounded-full bg-gradient-to-b from-[#fefefe] via-[#fdfbf7] to-[#e6d5b0] shadow-[0_0_14px_rgba(168, 28, 28,0.15)]"
                  style={{
                    transform: `scale(${petal.scale}) rotate(18deg)`,
                    borderRadius: '70% 30% 70% 30% / 70% 30% 70% 30%',
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Grain */}
          <div
            className="absolute inset-0 opacity-[0.06] mix-blend-soft-light pointer-events-none"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27 viewBox=%270 0 160 160%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.75%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27160%27 height=%27160%27 filter=%27url(%23n)%27 opacity=%271%27/%3E%3C/svg%3E")',
            }}
          />

          {/* Main content */}
          <div className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6">
            {/* Intro label */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.15 }}
              className="mb-10 text-center flex flex-col items-center gap-4"
            >
              <div className="flex flex-col items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-white/40" />
                <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-white/90">
                  A Homecoming<br/>Invitation
                </p>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/90 mt-2">
                  We Cordially Invite
                  <Suspense fallback={<div className="h-[30px]" />}>
                    <GuestNameOnEnvelope />
                  </Suspense>
                </div>
              </div>
              <p className="text-[13px] tracking-[0.2em] text-white/70">
                Unveil the moment
              </p>
            </motion.div>

            {/* Envelope stage */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="relative"
            >
              <motion.div
                className="absolute -inset-8 -z-20 rounded-[3rem] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(168, 28, 28,0.0),rgba(168, 28, 28,0.2),rgba(168, 28, 28,0.0),rgba(168, 28, 28,0.18),rgba(168, 28, 28,0.0))] blur-2xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              />

              {/* Outer aura */}
              <motion.div
                className="absolute inset-0 -z-10 rounded-[2.5rem] bg-[#a81c1c]/10 blur-3xl"
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.55, 0.8, 0.55],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Decorative frame */}
              <div className="absolute -inset-8 rounded-[32px] border border-white/20" />

              <motion.button
                type="button"
                onClick={handleEnvelopeClick}
                whileHover={!isOpen ? { scale: 1.015, y: -4 } : {}}
                whileTap={!isOpen ? { scale: 0.995 } : {}}
                className="group relative block cursor-pointer isolate"
              >
                <div className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-[#f4dc9c]/40 opacity-60" />

                {/* Envelope body */}
                <motion.div
                  animate={isOpen ? { y: 56, opacity: 0 } : { y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="relative h-[260px] w-[420px] overflow-hidden rounded-[28px] border border-[#7a1010]/30 bg-[#fcfaf8] shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
                >
                  {/* Inner texture */}
                  <div className="absolute inset-0 opacity-[0.08]">
                    <div
                      className="h-full w-full"
                      style={{
                        backgroundImage: `
                          radial-gradient(circle at center, rgba(168, 28, 28,0.25) 1px, transparent 1px)
                        `,
                        backgroundSize: '24px 24px',
                      }}
                    />
                  </div>

                  {/* Premium foil layers for closed-envelope look */}
                  <div className="pointer-events-none absolute inset-[8px] rounded-[22px] border border-[#f5a9a9]/40" />
                  <div className="pointer-events-none absolute inset-[14px] rounded-[18px] border border-[#a81c1c]/20" />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(255,255,255,0.26)_0%,transparent_36%,transparent_64%,rgba(255,255,255,0.2)_100%)]" />

                  {!isOpen && (
                    <>
                      <div className="pointer-events-none absolute left-5 top-5 h-8 w-8 rounded-lg border border-[#7a1010]/30" />
                      <div className="pointer-events-none absolute right-5 top-5 h-8 w-8 rounded-lg border border-[#7a1010]/30" />
                      <div className="pointer-events-none absolute bottom-5 left-5 h-8 w-8 rounded-lg border border-[#7a1010]/30" />
                      <div className="pointer-events-none absolute bottom-5 right-5 h-8 w-8 rounded-lg border border-[#7a1010]/30" />
                    </>
                  )}

                  {/* Top flap */}
                  <motion.div
                    initial={{ rotateX: 0 }}
                    animate={isOpen ? { rotateX: -180 } : { rotateX: 0 }}
                    transition={{
                      duration: 1.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute left-0 top-0 h-[54%] w-full origin-top"
                    style={{
                      transformStyle: 'preserve-3d',
                      perspective: '1600px',
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    }}
                  >
                    <div className="absolute inset-0 bg-[#591420] shadow-[0_18px_40px_rgba(0,0,0,0.22)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_50%)]" />

                    {/* Flap ornament */}
                    <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none">
                      <div className="rounded-full border border-white/25 h-[72px] w-[72px] flex items-center justify-center">
                        <Heart className="h-8 w-8 text-white/50" strokeWidth={1.5} />
                      </div>
                    </div>

                    {!isOpen && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                        className="pointer-events-none absolute inset-0 m-auto h-20 w-20 rounded-full border border-white/25"
                      />
                    )}
                  </motion.div>

                  {/* Side folds */}
                  <div
                    className="absolute bottom-0 left-0 h-[62%] w-1/2 bg-[linear-gradient(135deg,rgba(168, 28, 28,0.12),rgba(255,255,255,0.55))]"
                    style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
                  />
                  <div
                    className="absolute bottom-0 right-0 h-[62%] w-1/2 bg-[linear-gradient(225deg,rgba(168, 28, 28,0.12),rgba(255,255,255,0.55))]"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />

                  {/* Bottom section */}
                  <div className="absolute inset-x-0 bottom-0 flex h-[58%] flex-col items-center justify-end px-8 pb-5 sm:pb-7 text-center pointer-events-none">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={!isOpen ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="translate-y-2"
                    >
                      <h3 className="font-serif text-[1.4rem] tracking-[0.15em] text-[#591420] flex items-center justify-center gap-4">
                        <span>SENURA</span>
                        <span aria-hidden="true">&amp;</span>
                        <span>SHASHINI</span>
                      </h3>
                      <div className="mt-3 flex items-center justify-center gap-2">
                        <span className="h-[1px] w-12 bg-[#591420]/40" />
                        <span className="text-[#591420] text-[10px]">✦</span>
                        <span className="h-[1px] w-12 bg-[#591420]/40" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Wax seal */}
                  <motion.div
                    animate={!isOpen ? { scale: [1, 1.02, 1] } : { scale: 0.9, opacity: 0 }}
                    transition={{
                      duration: 3,
                      repeat: !isOpen ? Infinity : 0,
                      ease: 'easeInOut',
                    }}
                    className="absolute left-1/2 top-[54%] z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center pointer-events-none"
                  >
                    <div className="relative flex items-center justify-center h-full w-full">
                      <Heart className="absolute inset-0 h-full w-full text-[#d4af37] drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]" fill="currentColor" strokeWidth={0} />
                      <Heart className="absolute inset-0 h-full w-full scale-[0.85] text-[#591420]" fill="currentColor" strokeWidth={0} />
                      <span className="relative z-10 font-serif text-[15px] font-semibold text-white tracking-widest translate-y-[-2px]">
                        S ✦ S
                      </span>
                    </div>
                  </motion.div>

                  {/* Hover sheen */}
                  <motion.div
                    className="absolute inset-y-0 left-[-30%] w-[30%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    animate={!isOpen ? { left: ['-35%', '125%'] } : {}}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      repeatDelay: 1.8,
                      ease: 'easeInOut',
                    }}
                  />
                </motion.div>

                {/* Invitation card */}
                <motion.div
                  initial={{ y: 110, opacity: 0, scale: 0.96 }}
                  animate={
                    isOpen
                      ? { y: -8, opacity: 1, scale: 1 }
                      : { y: 110, opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    duration: 1.1,
                    delay: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute left-1/2 top-[56px] w-[360px] -translate-x-1/2"
                >
                  <div className="relative overflow-hidden rounded-[24px] border border-[#a81c1c]/35 bg-[linear-gradient(180deg,rgba(248,236,214,0.98)_0%,rgba(255,252,247,0.99)_100%)] px-8 py-10 shadow-[0_25px_60px_rgba(0,0,0,0.28)]">
                    {/* Card glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168, 28, 28,0.18),transparent_44%)]" />

                    {/* Card frame */}
                    <div className="absolute inset-3 rounded-[18px] border border-[#a81c1c]/25" />
                    <div className="absolute left-1/2 top-4 h-8 w-8 -translate-x-1/2 rounded-full border border-[#a81c1c]/50 bg-white/70 text-center text-[10px] leading-8 text-[#7a1010]">
                      SS
                    </div>

                    {/* Card ornament */}
                    <div className="relative text-center">
                      <div className="space-y-2 mb-3">
                        <p className="text-[9px] uppercase tracking-[0.28em] text-[#7a1010]">
                          Together with their families
                        </p>
                        <p className="text-[9px] leading-5 text-[#6a4d0d]">
                          <span className="font-semibold">MR. & MRS. WICKRAMASINGHE</span>
                        </p>
                        <p className="text-[9px] leading-5 text-[#6a4d0d]">
                          <span className="font-semibold">MR. & MRS. JAYASINGHE</span>
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-center gap-3">
                        <span className="h-px w-10 bg-[#a81c1c]/45" />
                        <span className="text-[#a81c1c]">❋</span>
                        <span className="h-px w-10 bg-[#a81c1c]/45" />
                      </div>

                      <h2 className="mt-5 font-serif text-4xl font-light tracking-[0.08em] text-[#7a1010]">
                        SENURA
                      </h2>
                      <p className="mt-1 font-serif text-lg italic text-[#a81c1c]">&</p>
                      <h2 className="font-serif text-4xl font-light tracking-[0.08em] text-[#7a1010]">
                        SHASHINI
                      </h2>

                      <p className="mx-auto mt-5 max-w-[240px] text-sm leading-7 text-[#5f5146]">
                        Invite you to their homecoming celebration filled with love, prayer, and grace.
                      </p>

                      <div className="mt-6 flex items-center justify-center gap-3">
                        <span className="h-px w-10 bg-[#a81c1c]/45" />
                        <span className="text-[#a81c1c]">✦</span>
                        <span className="h-px w-10 bg-[#a81c1c]/45" />
                      </div>

                      <p className="mt-5 text-[11px] uppercase tracking-[0.36em] text-[#7a1010]">
                        May 23, 2027
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.button>

              {/* Instruction moved outside the envelope for better readability on mobile */}
              <motion.button
                onClick={handleEnvelopeClick}
                initial={{ opacity: 0, y: 10 }}
                animate={!isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className="mx-auto mt-12 block rounded-full border border-white/20 bg-white/10 px-8 py-4 text-[12px] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Tap seal to open
              </motion.button>
            </motion.div>
          </div>

        </motion.section>
      )}
    </AnimatePresence>
  );
}