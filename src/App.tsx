/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Volume2, ArrowUp, Gift, Sparkles } from 'lucide-react';
import { weddingData } from './data';
import WeddingCover from './components/WeddingCover';
import ProfileSection from './components/ProfileSection';
import CountdownSection from './components/CountdownSection';
import EventSection from './components/EventSection';
import RsvpSection from './components/RsvpSection';
import ShareSection from './components/ShareSection';
import AudioPlayer from './components/AudioPlayer';
import FallingJasmine from './components/FallingJasmine';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);

  // Parse guest name from URL Query parameter (?to=Nama+Tamu)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const to = params.get('to');
      if (to) {
        setGuestName(to);
      }
    }
  }, []);

  // Monitor scroll height to show Back to Top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsMusicPlaying(true);
    // Smooth scroll down to first section
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const targetDate = "2026-07-24T08:00:00+07:00"; // Friday, 24 July 2026, 08:00 WIB

  return (
    <div className="relative font-sans text-stone-800 min-h-screen selection:bg-gold-200 selection:text-gold-900 overflow-x-hidden">
      
      {/* Immersive Front Cover (Envelope Gate) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="cover-gate"
            initial={{ opacity: 1 }}
            exit={{ 
              y: '-100%', 
              opacity: 0,
              transition: { duration: 0.9, ease: [0.77, 0, 0.175, 1] } 
            }}
            className="fixed inset-0 z-50 overflow-hidden"
          >
            <WeddingCover 
              weddingInfo={weddingData} 
              guestName={guestName} 
              onOpen={handleOpenInvitation} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Invitation Content (Visible after opening) */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full flex flex-col"
        >
          {/* Jasmine Falling Petals Animation */}
          <FallingJasmine />

          {/* Header Banner Section */}
          <header className="relative h-[65vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-stone-950 text-white">
            <div className="absolute inset-0 z-0">
              <img
                src="/src/assets/images/wedding_cover_bg_1782616956487.jpg"
                alt="Header Banner BG"
                className="w-full h-full object-cover opacity-35 scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/70" />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.4em] text-gold-300 font-sans font-semibold mb-4 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Undangan Resepsi Unduh Mantu
              </span>
              <h2 className="font-wedding text-6xl sm:text-8xl text-gold-200 tracking-wider">
                Ali & Nia
              </h2>
              <div className="h-[1px] w-20 bg-gold-400 my-4" />
              <p className="font-serif text-sm sm:text-base tracking-widest text-stone-300">
                24 JULI 2026 • LALAN
              </p>
            </div>
            
            {/* Scroll Indicator Chevron */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gold-300 text-[10px] uppercase tracking-widest opacity-60">
              <span className="animate-bounce">↓</span>
              <span>Scroll</span>
            </div>
          </header>

          {/* Couples Profile Section */}
          <ProfileSection weddingInfo={weddingData} />

          {/* Countdown Section */}
          <CountdownSection targetDateStr={targetDate} />

          {/* Location & Navigation Section */}
          <EventSection weddingInfo={weddingData} />

          {/* RSVP & Guest Book Section */}
          <RsvpSection />

          {/* Digital Wedding Gift Info Modal toggle */}
          <section className="py-16 px-6 bg-gold-50/20 flex flex-col items-center text-center">
            <div className="max-w-md w-full bg-white border border-gold-300/30 rounded-3xl p-8 shadow-md">
              <Gift className="w-8 h-8 text-gold-600 mx-auto mb-3" />
              <h4 className="font-serif text-xl font-bold text-stone-900 mb-2">Kado Digital</h4>
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6">
                Bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih atau kado digital untuk kedua mempelai, silakan klik tombol di bawah ini.
              </p>
              <button
                id="btn-show-gift"
                onClick={() => setShowGiftModal(true)}
                className="px-6 py-2.5 bg-stone-900 hover:bg-gold-500 hover:text-stone-950 text-gold-300 rounded-xl font-sans font-semibold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer"
              >
                Kirim Kado Digital
              </button>
            </div>
          </section>

          {/* Distribution & Customized Share Panel */}
          <ShareSection />

          {/* Detailed Closing Sign-off Footer Card */}
          <footer className="bg-stone-950 text-stone-200 py-20 px-6 sm:px-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#d4a331_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-5 pointer-events-none" />
            
            <div className="max-w-2xl mx-auto flex flex-col items-center relative z-10">
              <Heart className="w-8 h-8 text-gold-400 fill-gold-400/20 mb-6 animate-pulse" />
              
              <p className="font-serif text-sm md:text-base leading-relaxed text-stone-300 mb-8 italic">
                "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai."
              </p>
              
              <p className="font-serif text-sm text-stone-400 mb-10">
                Wassalamu'alaikum Warahmatullahi Wabarakatuh
              </p>

              <p className="text-xs uppercase tracking-[0.2em] text-gold-400 font-sans font-semibold mb-3">Kami yang berbahagia,</p>
              
              {/* Parent Families Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-lg mb-12 border-t border-b border-stone-800 py-6 text-stone-300 font-serif text-sm">
                <div>
                  <p className="font-bold text-stone-100">Keluarga BPK. Yulianto</p>
                  <p>& Ibu Nur Hayati</p>
                </div>
                <div>
                  <p className="font-bold text-stone-100">Keluarga BPK. Warsono</p>
                  <p>& Ibu Hayu Sumindra <span className="text-stone-500 italic text-xs font-sans">(almh)</span></p>
                </div>
              </div>

              {/* Couple's Signatures */}
              <h3 className="font-wedding text-5xl text-gold-300 mb-6 tracking-wide">
                Ali & Nia
              </h3>

              <div className="h-[1px] w-32 bg-stone-800 my-4" />
              <p className="text-[10px] text-stone-500 font-mono uppercase tracking-widest mt-2">
                © 2026 •Percetakan Mextri Computer • Desa Tri Mulya Agung,Lalan • 082279088423
              </p>
            </div>
          </footer>

          {/* Background Audio Control component */}
          <AudioPlayer 
            isPlaying={isMusicPlaying} 
            onToggle={() => setIsMusicPlaying(!isMusicPlaying)} 
          />

          {/* Floating Back to Top Button */}
          {showScrollTop && (
            <button
              id="btn-scroll-top"
              onClick={handleScrollToTop}
              className="fixed bottom-20 right-6 z-40 flex items-center justify-center w-12 h-12 rounded-full shadow-lg border border-stone-200 bg-white/95 text-stone-700 hover:text-gold-600 transition-transform duration-300 hover:scale-110 active:scale-95 cursor-pointer"
              title="Kembali ke atas"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          )}

          {/* Gift Info Modal */}
          {showGiftModal && (
            <div
              id="gift-modal-backdrop"
              className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setShowGiftModal(false)}
            >
              <div
                className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-gold-300/30 shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center border-b border-stone-100 pb-3 mb-6">
                  <h4 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
                    <Gift className="w-5 h-5 text-gold-600" />
                    Kirim Kado Digital
                  </h4>
                  <button
                    onClick={() => setShowGiftModal(false)}
                    className="text-stone-400 hover:text-stone-600 font-bold"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6">
                  Doa restu Anda adalah kado paling berharga bagi kami. Namun, apabila Anda ingin mengirimkan hadiah fisik maupun digital, silakan transfer melalui rekening resmi di bawah ini:
                </p>

                {/* Bank details card 1 */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 mb-4 relative overflow-hidden">
                  <div className="absolute top-3 right-4 font-bold text-blue-800 text-sm italic font-sans">BANK BRI</div>
                  <p className="text-[10px] text-stone-400 uppercase font-sans font-semibold tracking-wider mb-2">No. Rekening</p>
                  <p className="text-lg font-mono font-bold text-stone-900 tracking-wider mb-1">300601026929534</p>
                  <p className="text-xs text-stone-600 font-serif">M. Ali Mustakim</p>
                </div>

                {/* Bank details card 2 */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 relative overflow-hidden">
                  <div className="absolute top-3 right-4 font-bold text-emerald-800 text-sm italic font-sans">BANK Sumsel</div>
                  <p className="text-[10px] text-stone-400 uppercase font-sans font-semibold tracking-wider mb-2">No. Rekening</p>
                  <p className="text-lg font-mono font-bold text-stone-900 tracking-wider mb-1">20509000191</p>
                  <p className="text-xs text-stone-600 font-serif">M Ali Mustakim</p>
                </div>

                {/* Bank details card 3 */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 relative overflow-hidden">
                  <div className="absolute top-3 right-4 font-bold text-emerald-800 text-sm italic font-sans">BANK Sumsel</div>
                  <p className="text-[10px] text-stone-400 uppercase font-sans font-semibold tracking-wider mb-2">No. Rekening</p>
                  <p className="text-lg font-mono font-bold text-stone-900 tracking-wider mb-1">15009011600</p>
                  <p className="text-xs text-stone-600 font-serif">Nia Gemelia</p>
                </div>
                <p className="text-[10px] text-stone-500 text-center italic mt-6">
                  Terima kasih atas segala perhatian, dukungan, dan kado istimewa Anda untuk memulai bahtera keluarga baru kami.
                </p>
              </div>
            </div>
          )}

        </motion.div>
      )}
    </div>
  );
}

