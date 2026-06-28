import { Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { WeddingInfo } from '../types';

interface ProfileSectionProps {
  weddingInfo: WeddingInfo;
}

export default function ProfileSection({ weddingInfo }: ProfileSectionProps) {
  const { groom, bride } = weddingInfo;

  return (
    <section className="relative py-20 px-6 sm:px-12 md:px-24 bg-gold-50/30 overflow-hidden flex flex-col items-center">
      {/* Background Ornament Accents */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-radial from-gold-200/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-radial from-gold-200/10 to-transparent pointer-events-none" />

      {/* Decorative floral or lines divider */}
      <div className="flex items-center gap-3 mb-10">
        <div className="h-[1px] w-12 bg-gold-400" />
        <Heart className="w-5 h-5 text-gold-500 fill-gold-400/20" />
        <div className="h-[1px] w-12 bg-gold-400" />
      </div>

      {/* Quranic Verse / Elegant Quote */}
      <div className="max-w-2xl text-center mb-20 px-4">
        <p className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed italic mb-4">
          "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir."
        </p>
        <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-sans font-semibold">
          — QS. Ar-Rum: 21
        </span>
      </div>

      {/* Salam & Opening Word */}
      <div className="text-center max-w-xl mb-16 px-4">
        <h3 className="font-serif text-lg text-stone-800 font-medium mb-3">
          Assalamu'alaikum Warahmatullahi Wabarakatuh
        </h3>
        <p className="text-stone-600 text-sm md:text-base leading-relaxed">
          Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan putra-putri kami, yang insya Allah akan diselenggarakan pada:
        </p>
      </div>

      {/* Groom & Bride Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center w-full max-w-4xl relative z-10 px-4">
        {/* Groom Profile */}
        <div className="flex flex-col items-center text-center">
          {/* Circular Frame */}
          <div className="w-40 h-40 rounded-full border-2 border-gold-400 p-1 bg-white shadow-md flex items-center justify-center mb-6 overflow-hidden">
            <div className="w-full h-full rounded-full bg-stone-100 flex items-center justify-center text-gold-600">
              <span className="font-wedding text-5xl">M</span>
            </div>
          </div>

          <h4 className="font-serif text-2xl sm:text-3xl font-bold text-stone-800 tracking-wide mb-1">
            {groom.fullName}
          </h4>
          <div className="h-[1px] w-16 bg-gold-300 my-3" />
          <p className="text-xs text-gold-600 uppercase tracking-widest font-sans font-semibold mb-4">
            Putra dari
          </p>
          <div className="space-y-1">
            <p className="font-serif text-base text-stone-800 font-medium">{groom.fatherName}</p>
            <p className="text-stone-500 text-sm">dan</p>
            <p className="font-serif text-base text-stone-800 font-medium">{groom.motherName}</p>
          </div>
        </div>

        {/* Decorative central floral or and separator on mobile */}
        <div className="md:hidden flex items-center justify-center w-full my-4">
          <span className="font-wedding text-5xl text-gold-500">&</span>
        </div>

        {/* Bride Profile */}
        <div className="flex flex-col items-center text-center">
          {/* Circular Frame */}
          <div className="w-40 h-40 rounded-full border-2 border-gold-400 p-1 bg-white shadow-md flex items-center justify-center mb-6 overflow-hidden">
            <div className="w-full h-full rounded-full bg-stone-100 flex items-center justify-center text-gold-600">
              <span className="font-wedding text-5xl">N</span>
            </div>
          </div>

          <h4 className="font-serif text-2xl sm:text-3xl font-bold text-stone-800 tracking-wide mb-1">
            {bride.fullName}
          </h4>
          <div className="h-[1px] w-16 bg-gold-300 my-3" />
          <p className="text-xs text-gold-600 uppercase tracking-widest font-sans font-semibold mb-4">
            Putri dari
          </p>
          <div className="space-y-1">
            <p className="font-serif text-base text-stone-800 font-medium">{bride.fatherName}</p>
            <p className="text-stone-500 text-sm">dan</p>
            <p className="font-serif text-base text-stone-800 font-medium">
              {bride.motherName} {bride.motherAlmh && <span className="text-stone-400 text-xs italic font-sans font-normal">(Almh)</span>}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
