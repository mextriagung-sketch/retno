import { useState, useEffect } from 'react';
import { Share2, Copy, Send, Check } from 'lucide-react';

export default function ShareSection() {
  const [guestNameInput, setGuestNameInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [currentAppUrl, setCurrentAppUrl] = useState('');

  useEffect(() => {
    // Get host URL dynamically
    if (typeof window !== 'undefined') {
      const url = window.location.origin + window.location.pathname;
      setCurrentAppUrl(url);
    }
  }, []);

  const getPersonalizedUrl = () => {
    if (!guestNameInput.trim()) return currentAppUrl;
    const encoded = encodeURIComponent(guestNameInput.trim());
    return `${currentAppUrl}?to=${encoded}`;
  };

  const getShareMessage = () => {
    const formattedName = guestNameInput.trim() || '[Nama Tamu]';
    const personalizedUrl = getPersonalizedUrl();

    return `Kepada Yth. Bapak/Ibu/Saudara/i:
*${formattedName}*

Assalamu'alaikum Wr. Wb.

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan putra-putri kami:

*M. Ali Mustakim (Ali)*
&
*Nia Gemelia (Nia)*

Untuk melihat informasi detail acara, lokasi peta, dan mengirimkan ucapan doa restu, silakan kunjungi tautan undangan digital berikut ini:

🔗 *Silahkan kunjungi undangan kami:*
${personalizedUrl}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu secara langsung.

Wassalamu'alaikum Wr. Wb.

*Keluarga Bpk. Yulianto & Ibu Nur Hayati*
*Keluarga Bpk. Warsono & Ibu Hayu Sumindra (almh)*`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getShareMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error("Gagal menyalin teks:", err);
    }
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(getShareMessage());
    const waUrl = `https://api.whatsapp.com/send?text=${text}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section className="relative py-16 px-6 bg-stone-900 text-stone-100 flex flex-col items-center">
      {/* Visual divider ornament */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="max-w-2xl w-full flex flex-col items-center text-center relative z-10">
        <div className="flex items-center gap-2 mb-2 text-gold-300">
          <Share2 className="w-5 h-5" />
          <span className="text-xs uppercase tracking-[0.25em] font-sans font-medium">Fitur Distribusi</span>
        </div>
        <h3 className="font-serif text-3xl font-bold tracking-wide text-gold-100 mb-3">
          Kirim Undangan Kustom
        </h3>
        <p className="text-stone-400 text-xs sm:text-sm font-serif italic mb-8 max-w-md mx-auto">
          Mempelai atau keluarga dapat membuat pesan undangan personalisasi untuk dibagikan via WhatsApp, Telegram, atau media sosial.
        </p>

        <div className="w-full bg-stone-950/40 border border-gold-400/20 rounded-3xl p-6 sm:p-8 text-left shadow-xl backdrop-blur-md">
          {/* Guest Input */}
          <div className="mb-6">
            <label htmlFor="input-guest-share" className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
              Nama Tamu Undangan
            </label>
            <input
              id="input-guest-share"
              type="text"
              placeholder="Contoh: Bapak Joko & Istri"
              value={guestNameInput}
              onChange={(e) => setGuestNameInput(e.target.value)}
              className="w-full px-4 py-3 bg-stone-900 border border-stone-800 rounded-xl font-sans text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 transition-colors duration-300"
            />
            <p className="text-[10px] text-stone-500 mt-1.5 italic">
              Nama di atas akan dicantumkan di pesan WhatsApp dan cover depan undangan saat diklik oleh penerima.
            </p>
          </div>

          {/* Preview Message */}
          <div className="mb-6">
            <span className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
              Pratinjau Pesan Undangan
            </span>
            <div className="w-full h-48 overflow-y-auto bg-stone-950/60 border border-stone-900 rounded-xl p-4 font-mono text-xs text-stone-300 whitespace-pre-wrap leading-relaxed select-all">
              {getShareMessage()}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
            {/* Copy button */}
            <button
              id="btn-copy-share-text"
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-stone-800 hover:bg-stone-700 text-gold-300 border border-stone-700 rounded-xl text-sm font-semibold font-sans cursor-pointer transition-colors duration-300"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 animate-scale-up" />
                  Berhasil Disalin!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Salin Teks Undangan
                </>
              )}
            </button>

            {/* Share via WA */}
            <button
              id="btn-share-whatsapp"
              onClick={handleShareWhatsApp}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-semibold font-sans cursor-pointer transition-colors duration-300 shadow-md"
            >
              <Send className="w-4 h-4" />
              Bagikan ke WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
