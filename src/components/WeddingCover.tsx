import { useState } from 'react';
import { MailOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { WeddingInfo } from '../types';

interface WeddingCoverProps {
  weddingInfo: WeddingInfo;
  guestName: string;
  onOpen: () => void;
}

export default function WeddingCover({ weddingInfo, guestName, onOpen }: WeddingCoverProps) {
  const { groom, bride } = weddingInfo;
  const [imgError, setImgError] = useState(false);

  // We try two different Google Drive direct links for maximum compatibility
  const driveImgUrl = "https://lh3.googleusercontent.com/d/1kLWB0PLHRXWI-hp7N_nxedbCAVbb1yRy";

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-between py-12 px-6 bg-stone-900 text-stone-100 select-none">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/wedding_cover_bg_1782616956487.jpg"
          alt="Wedding Cover Background"
          className="w-full h-full object-cover opacity-50 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-stone-900/60 to-stone-950/90" />
      </div>

      {/* Decorative Top Line */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-gold-300 font-sans font-medium">The Wedding Invitation of</span>
        <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent mt-3" />
      </motion.div>

      {/* Main Couple Monogram & Names */}
      <div className="relative z-10 flex flex-col items-center my-auto">
        {/* Monogram Frame */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative w-36 h-36 rounded-full border border-gold-400/30 p-1 bg-stone-950/30 backdrop-blur-sm mb-6 flex items-center justify-center overflow-hidden"
        >
          {!imgError ? (
            <img
              src={driveImgUrl}
              alt="Gold Wedding Monogram"
              className="w-full h-full object-cover rounded-full opacity-90"
              referrerPolicy="no-referrer"
              onError={() => {
                console.log("Drive direct image failed to load, falling back to text monogram");
                setImgError(true);
              }}
            />
          ) : (
            <div className="w-full h-full rounded-full bg-gradient-to-b from-stone-900 to-stone-950 flex flex-col items-center justify-center border border-gold-400/40">
              <span className="font-wedding text-5xl text-gold-300 leading-none">A & N</span>
              <span className="text-[9px] text-gold-400/70 tracking-[0.15em] uppercase mt-1 font-sans">Wedding</span>
            </div>
          )}
        </motion.div>

        {/* Wedding Text */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-wedding text-7xl sm:text-8xl text-gold-200 text-center tracking-wide drop-shadow-md"
        >
          {groom.shortName} & {bride.shortName}
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-stone-300 text-sm sm:text-base font-serif italic tracking-wide mt-3 text-center"
        >
          {weddingInfo.event.title}
        </motion.p>
      </div>

      {/* Guest Card and Open Button */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="relative z-10 flex flex-col items-center w-full max-w-sm"
      >
        <div className="w-full bg-stone-950/50 backdrop-blur-md border border-gold-400/30 rounded-2xl p-6 mb-8 text-center shadow-2xl">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <h2 className="text-xl sm:text-2xl font-serif font-medium text-gold-100 tracking-wide break-words line-clamp-2 px-2 py-1 bg-gradient-to-r from-transparent via-gold-500/10 to-transparent rounded">
            {guestName || "Tamu Undangan Istimewa"}
          </h2>
          <div className="h-[1px] w-12 bg-gold-400/30 mx-auto mt-4 mb-2" />
          <p className="text-xs text-stone-400 italic">Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di hari bahagia kami.</p>
        </div>

        {/* Floating animated button */}
        <button
          id="btn-open-invitation"
          onClick={onOpen}
          className="group flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-400 text-stone-950 font-sans font-semibold text-sm uppercase tracking-wider rounded-full shadow-lg hover:shadow-gold-500/20 active:scale-95 transition-all duration-300 cursor-pointer animate-bounce mt-2"
        >
          <MailOpen className="w-4 h-4 text-stone-950 group-hover:rotate-12 transition-transform duration-300" />
          Buka Undangan
        </button>
      </motion.div>

      {/* Bottom Footer Detail */}
      <div className="relative z-10 mt-4 text-[10px] text-stone-500 font-mono tracking-widest">
        2026 • LALAN, MUSI BANYUASIN
      </div>
    </div>
  );
}
