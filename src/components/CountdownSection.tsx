import { useState, useEffect } from 'react';
import { CalendarDays, Clock } from 'lucide-react';

interface CountdownSectionProps {
  targetDateStr: string; // e.g. "2026-07-24T08:00:00+07:00" for WIB
}

export default function CountdownSection({ targetDateStr }: CountdownSectionProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isFinished: false
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDateStr) - +new Date();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          isFinished: false
        };
      }

      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDateStr]);

  // Format number to double digits
  const formatNum = (num: number) => String(num).padStart(2, '0');

  return (
    <section className="relative py-16 px-6 bg-stone-900 text-stone-100 flex flex-col items-center">
      {/* Background Graphic Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#d4a331_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-3xl w-full text-center">
        {/* Decorative Top Accent */}
        <div className="flex items-center gap-2 mb-6 text-gold-300">
          <Clock className="w-5 h-5 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] font-sans font-medium">Hitung Mundur Acara</span>
        </div>

        <h3 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-gold-100 mb-2">
          Menuju Hari Bahagia
        </h3>
        <p className="text-stone-400 text-sm md:text-base font-serif italic mb-10 max-w-lg mx-auto">
          "Mengukir janji suci dan mengikat kasih sejati dalam ridho Illahi."
        </p>

        {timeLeft.isFinished ? (
          <div className="bg-stone-950/40 border border-gold-400/30 rounded-2xl p-8 max-w-md mx-auto backdrop-blur-md shadow-xl">
            <h4 className="font-wedding text-4xl text-gold-300 mb-2">Hari Bahagia Telah Tiba</h4>
            <p className="text-stone-300 text-sm italic font-serif">Selamat Menempuh Hidup Baru Ali & Nia, semoga samawa selamanya!</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-lg sm:max-w-xl w-full mx-auto mb-10">
            {/* Days Card */}
            <div className="flex flex-col items-center p-3 sm:p-5 bg-stone-950/40 border border-gold-400/20 rounded-2xl shadow-xl backdrop-blur-md hover:border-gold-400/50 transition-colors duration-300">
              <span className="font-serif text-3xl sm:text-5xl font-semibold text-gold-300 mb-1 tracking-tight">
                {formatNum(timeLeft.days)}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-stone-400 font-sans font-medium">
                Hari
              </span>
            </div>

            {/* Hours Card */}
            <div className="flex flex-col items-center p-3 sm:p-5 bg-stone-950/40 border border-gold-400/20 rounded-2xl shadow-xl backdrop-blur-md hover:border-gold-400/50 transition-colors duration-300">
              <span className="font-serif text-3xl sm:text-5xl font-semibold text-gold-300 mb-1 tracking-tight">
                {formatNum(timeLeft.hours)}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-stone-400 font-sans font-medium">
                Jam
              </span>
            </div>

            {/* Minutes Card */}
            <div className="flex flex-col items-center p-3 sm:p-5 bg-stone-950/40 border border-gold-400/20 rounded-2xl shadow-xl backdrop-blur-md hover:border-gold-400/50 transition-colors duration-300">
              <span className="font-serif text-3xl sm:text-5xl font-semibold text-gold-300 mb-1 tracking-tight">
                {formatNum(timeLeft.minutes)}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-stone-400 font-sans font-medium">
                Menit
              </span>
            </div>

            {/* Seconds Card */}
            <div className="flex flex-col items-center p-3 sm:p-5 bg-stone-950/40 border border-gold-400/20 rounded-2xl shadow-xl backdrop-blur-md hover:border-gold-400/50 transition-colors duration-300">
              <span className="font-serif text-3xl sm:text-5xl font-semibold text-gold-300 mb-1 tracking-tight">
                {formatNum(timeLeft.seconds)}
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-stone-400 font-sans font-medium">
                Detik
              </span>
            </div>
          </div>
        )}

        {/* Add to Calendar button */}
        <a
          id="btn-add-to-calendar"
          href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+Ali+dan+Nia&dates=20260724T010000Z/20260724T090000Z&details=Resepsi+Unduh+Mantu+M.+Ali+Mustakim+dan+Nia+Gemelia&location=Desa+Tri+Mulya+Agung+Rt09+Dusun+2+Kec+Lalan`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-2.5 bg-transparent border border-gold-400/40 hover:bg-gold-500 hover:text-stone-950 text-gold-300 font-sans font-medium text-xs uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer shadow-md"
        >
          <CalendarDays className="w-4 h-4" />
          Simpan Tanggal ke Kalender
        </a>
      </div>
    </section>
  );
}
