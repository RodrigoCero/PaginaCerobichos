import { motion } from 'motion/react';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center gap-6 select-none"
    >
      {/* Scene */}
      <div className="relative w-64 h-64 flex items-end justify-center overflow-visible">

        {/* Fumigator nozzle coming from right */}
        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute right-0 bottom-16 z-10"
        >
          {/* Nozzle SVG */}
          <svg width="100" height="60" viewBox="0 0 100 60" fill="none">
            {/* Handle */}
            <rect x="50" y="20" width="50" height="16" rx="8" fill="#2d6a4f" />
            {/* Nozzle tip */}
            <polygon points="0,24 50,20 50,36 0,36" fill="#1b4332" />
            {/* Tip hole */}
            <circle cx="4" cy="30" r="4" fill="#081c15" />
          </svg>
        </motion.div>

        {/* Smoke/spray particles */}
        {[
          { x: -30, y: -60, delay: 0.8, scale: 1.2, opacity: 0.5 },
          { x: -55, y: -90, delay: 0.95, scale: 1.8, opacity: 0.35 },
          { x: -20, y: -110, delay: 1.1, scale: 2.2, opacity: 0.2 },
          { x: -70, y: -70, delay: 1.0, scale: 1.5, opacity: 0.3 },
          { x: -45, y: -130, delay: 1.2, scale: 2.5, opacity: 0.15 },
          { x: -10, y: -80, delay: 0.85, scale: 1.0, opacity: 0.4 },
          { x: -80, y: -100, delay: 1.15, scale: 2.0, opacity: 0.25 },
        ].map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 40,
              height: 40,
              right: 95,
              bottom: 34,
              background: 'radial-gradient(circle, rgba(180,230,200,0.9) 0%, rgba(100,200,150,0.3) 60%, transparent 100%)',
              filter: 'blur(6px)',
            }}
            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
            animate={{
              x: [0, p.x * 0.5, p.x],
              y: [0, p.y * 0.5, p.y],
              scale: [0, p.scale * 0.6, p.scale],
              opacity: [0, p.opacity, 0],
            }}
            transition={{
              delay: p.delay,
              duration: 1.4,
              repeat: Infinity,
              repeatDelay: 0.3,
              ease: 'easeOut',
            }}
          />
        ))}

        {/* Ant SVG */}
        <motion.div
          className="absolute"
          style={{ bottom: 0, left: '50%', transform: 'translateX(-75%)' }}
          animate={{
            rotate: [0, -3, 3, -2, 0],
            y: [0, -2, 0],
          }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          <svg width="90" height="110" viewBox="0 0 90 110" fill="none">
            {/* Shadow */}
            <ellipse cx="45" cy="108" rx="22" ry="4" fill="#00000015" />

            {/* Abdomen */}
            <motion.ellipse
              cx="45" cy="82" rx="16" ry="22"
              fill="#1a1a1a"
              animate={{ fill: ['#1a1a1a', '#2d6a4f', '#1a1a1a'] }}
              transition={{ delay: 1.0, duration: 1.5, repeat: Infinity }}
            />
            {/* Abdomen stripe */}
            <ellipse cx="45" cy="76" rx="10" ry="4" fill="#111" opacity="0.4" />

            {/* Thorax */}
            <motion.ellipse
              cx="45" cy="56" rx="11" ry="14"
              fill="#222"
              animate={{ fill: ['#222', '#2d6a4f', '#222'] }}
              transition={{ delay: 1.1, duration: 1.5, repeat: Infinity }}
            />

            {/* Head */}
            <motion.circle
              cx="45" cy="38" r="11"
              fill="#1a1a1a"
              animate={{ fill: ['#1a1a1a', '#2d6a4f', '#1a1a1a'] }}
              transition={{ delay: 1.2, duration: 1.5, repeat: Infinity }}
            />

            {/* Eyes */}
            <circle cx="40" cy="35" r="2.5" fill="white" />
            <circle cx="50" cy="35" r="2.5" fill="white" />
            <motion.circle cx="40" cy="35" r="1.2" fill="#111"
              animate={{ scaleX: [1, 0.2, 1] }}
              transition={{ duration: 0.3, delay: 2, repeat: Infinity, repeatDelay: 3 }}
            />
            <motion.circle cx="50" cy="35" r="1.2" fill="#111"
              animate={{ scaleX: [1, 0.2, 1] }}
              transition={{ duration: 0.3, delay: 2, repeat: Infinity, repeatDelay: 3 }}
            />

            {/* Antennae */}
            <motion.path
              d="M41 29 Q32 18 28 12"
              stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" fill="none"
              animate={{ d: ['M41 29 Q32 18 28 12', 'M41 29 Q28 20 24 14', 'M41 29 Q32 18 28 12'] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: 'mirror' }}
            />
            <motion.path
              d="M49 29 Q58 18 62 12"
              stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" fill="none"
              animate={{ d: ['M49 29 Q58 18 62 12', 'M49 29 Q62 20 66 14', 'M49 29 Q58 18 62 12'] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: 'mirror', delay: 0.1 }}
            />
            <circle cx="28" cy="12" r="2.5" fill="#1a1a1a" />
            <circle cx="62" cy="12" r="2.5" fill="#1a1a1a" />

            {/* Legs - left */}
            <motion.path d="M36 52 Q22 46 16 50" stroke="#222" strokeWidth="2.5" strokeLinecap="round" fill="none"
              animate={{ d: ['M36 52 Q22 46 16 50', 'M36 52 Q22 48 16 46', 'M36 52 Q22 46 16 50'] }}
              transition={{ duration: 0.4, repeat: Infinity, repeatType: 'mirror', delay: 0.0 }}
            />
            <motion.path d="M36 58 Q20 56 14 62" stroke="#222" strokeWidth="2.5" strokeLinecap="round" fill="none"
              animate={{ d: ['M36 58 Q20 56 14 62', 'M36 58 Q20 52 14 56', 'M36 58 Q20 56 14 62'] }}
              transition={{ duration: 0.4, repeat: Infinity, repeatType: 'mirror', delay: 0.13 }}
            />
            <motion.path d="M37 65 Q24 68 20 76" stroke="#222" strokeWidth="2.5" strokeLinecap="round" fill="none"
              animate={{ d: ['M37 65 Q24 68 20 76', 'M37 65 Q24 64 20 70', 'M37 65 Q24 68 20 76'] }}
              transition={{ duration: 0.4, repeat: Infinity, repeatType: 'mirror', delay: 0.26 }}
            />

            {/* Legs - right */}
            <motion.path d="M54 52 Q68 46 74 50" stroke="#222" strokeWidth="2.5" strokeLinecap="round" fill="none"
              animate={{ d: ['M54 52 Q68 46 74 50', 'M54 52 Q68 48 74 46', 'M54 52 Q68 46 74 50'] }}
              transition={{ duration: 0.4, repeat: Infinity, repeatType: 'mirror', delay: 0.13 }}
            />
            <motion.path d="M54 58 Q70 56 76 62" stroke="#222" strokeWidth="2.5" strokeLinecap="round" fill="none"
              animate={{ d: ['M54 58 Q70 56 76 62', 'M54 58 Q70 52 76 56', 'M54 58 Q70 56 76 62'] }}
              transition={{ duration: 0.4, repeat: Infinity, repeatType: 'mirror', delay: 0.0 }}
            />
            <motion.path d="M53 65 Q66 68 70 76" stroke="#222" strokeWidth="2.5" strokeLinecap="round" fill="none"
              animate={{ d: ['M53 65 Q66 68 70 76', 'M53 65 Q66 64 70 70', 'M53 65 Q66 68 70 76'] }}
              transition={{ duration: 0.4, repeat: Infinity, repeatType: 'mirror', delay: 0.26 }}
            />

            {/* X eyes when dying */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 0, 0, 1, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, times: [0, 0.5, 0.6, 0.7, 0.75, 0.9, 1] }}
            >
              <line x1="38" y1="33" x2="42" y2="37" stroke="red" strokeWidth="2" strokeLinecap="round" />
              <line x1="42" y1="33" x2="38" y2="37" stroke="red" strokeWidth="2" strokeLinecap="round" />
              <line x1="48" y1="33" x2="52" y2="37" stroke="red" strokeWidth="2" strokeLinecap="round" />
              <line x1="52" y1="33" x2="48" y2="37" stroke="red" strokeWidth="2" strokeLinecap="round" />
            </motion.g>
          </svg>
        </motion.div>
      </div>

      {/* Text */}
      <motion.div
        className="flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <p className="text-lg font-extrabold text-[#1b4332] tracking-tight font-display">
          Eliminando plagas...
        </p>

        {/* Dots loader */}
        <div className="flex gap-2">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-[#2d6a4f]"
              animate={{ y: [0, -8, 0], opacity: [1, 0.4, 1] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
