'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface ComparisonSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function ComparisonSlider({
  beforeImage,
  afterImage,
  beforeLabel = '原图',
  afterLabel = '漫画风格',
}: ComparisonSliderProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 w-full">
      {/* Before Image (原图) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative w-full aspect-[3/4] overflow-hidden rounded-xl md:rounded-2xl bg-zinc-900"
      >
        <Image
          src={beforeImage}
          alt={beforeLabel}
          fill
          className="object-contain"
          priority
          unoptimized
        />
        {/* 标签 */}
        <div className="absolute top-3 left-3 md:top-4 md:left-4 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full bg-zinc-700/90 backdrop-blur-sm text-white text-xs md:text-sm font-medium">
          {beforeLabel}
        </div>
      </motion.div>

      {/* After Image (漫画风格) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative w-full aspect-[3/4] overflow-hidden rounded-xl md:rounded-2xl bg-zinc-900"
      >
        <Image
          src={afterImage}
          alt={afterLabel}
          fill
          className="object-contain"
          priority
          unoptimized
        />
        {/* 标签 */}
        <div className="absolute top-3 right-3 md:top-4 md:right-4 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full bg-purple-500/90 backdrop-blur-sm text-white text-xs md:text-sm font-medium">
          {afterLabel}
        </div>
      </motion.div>
    </div>
  );
}

