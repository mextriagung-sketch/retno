import { useEffect, useRef } from 'react';
import { Music, VolumeX, Volume2 } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function AudioPlayer({ isPlaying, onToggle }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('https://www.dropbox.com/scl/fi/5ua49gefcoj66pe425d5z/Andra-Respati-Feat.-Gisma-Wandira-Ijab-Kabul-Official-Music-Video.mp3?rlkey=ub0oz9d14yrin0ol7lpe94gtz&st=oodtsjlj&dl=1');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5; // Soft background volume
    }

    if (isPlaying) {
      audioRef.current.play().catch(err => {
        console.log("Audio play failed on load, waiting for user interaction:", err);
      });
    } else {
      audioRef.current.pause();
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        id="btn-music-toggle"
        onClick={onToggle}
        className={`flex items-center justify-center w-12 h-12 rounded-full shadow-lg border-2 border-gold-400 bg-white/95 backdrop-blur-md text-gold-600 transition-all duration-300 hover:scale-110 active:scale-95 ${
          isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
        }`}
        title={isPlaying ? 'Matikan Musik' : 'Putar Musik'}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-gold-600" />
        ) : (
          <VolumeX className="w-5 h-5 text-stone-500 animate-pulse" />
        )}
      </button>
    </div>
  );
}
