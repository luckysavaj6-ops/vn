import { motion } from 'framer-motion';
import {
  Bot,
  Compass,
  Cpu,
  Globe,
  Layers,
  Megaphone,
  Palette,
  Radar,
  Share2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const ICON_MAP = {
  'orb-pulse': Megaphone,
  'prism-radar': Radar,
  'ring-broadcast': Share2,
  'cube-matrix': Globe,
  'neural-core': Bot,
  'crystal-facet': Palette,
  'spark-node': Sparkles,
  'prism-shift': Layers,
  'circuit-core': Cpu,
  'vector-climb': TrendingUp,
  default: Compass,
};

export default function Icon3D({ type = 'default', size = 'md', theme = 'light' }) {
  const Icon = ICON_MAP[type] || ICON_MAP.default;
  const dim = size === 'sm' ? 'h-12 w-12' : 'h-16 w-16';
  const iconDim = size === 'sm' ? 'h-5 w-5' : 'h-7 w-7';
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative ${dim} flex items-center justify-center`}
      style={{ perspective: '600px' }}
    >
      {/* Ambient blue radial aura */}
      <div
        className={`absolute inset-0 rounded-2xl blur-xl transition-opacity duration-300 ${
          isDark
            ? 'bg-[#0F85D9]/25 opacity-65 group-hover:opacity-100'
            : 'bg-[#0F85D9]/18 opacity-45 group-hover:opacity-90'
        }`}
      />

      {/* Outer tilted 3D orbital ring */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className={`absolute inset-0 rounded-full border ${
          isDark ? 'border-[#74BFF4]/40' : 'border-[#0F85D9]/35'
        }`}
        style={{ transform: 'rotateX(62deg) rotateY(18deg)' }}
      />

      {/* Counter-rotating inner orbital ring */}
      <motion.div
        animate={{ rotateZ: -360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className={`absolute inset-1.5 rounded-full border border-dashed ${
          isDark ? 'border-[#0F85D9]/60' : 'border-[#090D16]/25'
        }`}
        style={{ transform: 'rotateX(-58deg) rotateY(22deg)' }}
      />

      {/* Floating 3D glass/metallic core */}
      <motion.div
        whileHover={{ rotateY: 18, rotateX: -12, scale: 1.08 }}
        animate={{ y: [0, -3, 0] }}
        transition={{
          y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
          default: { duration: 0.3 },
        }}
        className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border ${
          isDark
            ? 'border-[#74BFF4]/45 bg-gradient-to-br from-[#0F85D9]/45 via-[#090D16] to-[#090D16] shadow-[0_10px_25px_rgba(15,133,217,0.35)]'
            : 'border-[#0F85D9]/30 bg-gradient-to-br from-[#0F85D9] to-[#090D16] shadow-[0_10px_24px_rgba(15,133,217,0.28)]'
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Icon className={`${iconDim} text-white`} />
      </motion.div>
    </div>
  );
}
