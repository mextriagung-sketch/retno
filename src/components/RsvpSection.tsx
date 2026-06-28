import * as React from 'react';
import { useState, useEffect } from 'react';
import { Send, CheckCircle, HelpCircle, XCircle, MessageSquare } from 'lucide-react';
import { Wish } from '../types';
import { defaultWishes } from '../data';

export default function RsvpSection() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Sahabat');
  const [status, setStatus] = useState<'hadir' | 'tidak_hadir' | 'ragu'>('hadir');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load wishes on mount
  useEffect(() => {
    const stored = localStorage.getItem('wedding_wishes_ali_nia');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Merge stored with defaults to have a lively guest book
        setWishes([...parsed, ...defaultWishes]);
      } catch (e) {
        setWishes(defaultWishes);
      }
    } else {
      setWishes(defaultWishes);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: Wish = {
      id: `wish-${Date.now()}`,
      name: name.trim(),
      status,
      relation,
      message: message.trim(),
      createdAt: new Date().toISOString()
    };

    // Save only new user wishes to localstorage
    const storedWishesStr = localStorage.getItem('wedding_wishes_ali_nia');
    let localWishes: Wish[] = [];
    if (storedWishesStr) {
      try {
        localWishes = JSON.parse(storedWishesStr);
      } catch (err) {
        localWishes = [];
      }
    }
    const updatedLocal = [newWish, ...localWishes];
    localStorage.setItem('wedding_wishes_ali_nia', JSON.stringify(updatedLocal));

    // Update state to include new wish at the top
    setWishes([newWish, ...wishes]);

    // Reset Form
    setName('');
    setMessage('');
    setIsSubmitted(true);

    // Reset success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const getStatusIcon = (st: 'hadir' | 'tidak_hadir' | 'ragu') => {
    switch (st) {
      case 'hadir':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-50" />;
      case 'ragu':
        return <HelpCircle className="w-3.5 h-3.5 text-amber-500 fill-amber-50" />;
      case 'tidak_hadir':
        return <XCircle className="w-3.5 h-3.5 text-rose-500 fill-rose-50" />;
    }
  };

  const getStatusText = (st: 'hadir' | 'tidak_hadir' | 'ragu') => {
    switch (st) {
      case 'hadir': return 'Hadir';
      case 'ragu': return 'Ragu-ragu';
      case 'tidak_hadir': return 'Tidak Hadir';
    }
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return '';
    }
  };

  return (
    <section className="relative py-20 px-6 sm:px-12 md:px-24 bg-white text-stone-800 flex flex-col items-center">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* RSVP FORM COLUMN */}
        <div className="lg:col-span-5 w-full bg-stone-50 border border-gold-300/30 rounded-3xl p-6 sm:p-8 shadow-md">
          <div className="flex items-center gap-2 mb-2 text-gold-600">
            <MessageSquare className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest font-sans font-semibold">Buku Tamu & RSVP</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-stone-900 mb-2">
            Konfirmasi Kehadiran
          </h3>
          <p className="text-stone-500 text-xs sm:text-sm font-serif italic mb-6">
            Mohon konfirmasi kehadiran Anda untuk membantu kelancaran persiapan acara kami.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="input-name" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1.5">
                Nama Lengkap
              </label>
              <input
                id="input-name"
                type="text"
                required
                placeholder="Contoh: Budi Santoso"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl font-sans text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors duration-300"
              />
            </div>

            {/* Relation */}
            <div>
              <label htmlFor="select-relation" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1.5">
                Hubungan / Relasi
              </label>
              <select
                id="select-relation"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl font-sans text-sm text-stone-800 focus:outline-none focus:border-gold-500 transition-colors duration-300"
              >
                <option value="Keluarga">Keluarga Besar</option>
                <option value="Sahabat">Sahabat Dekat</option>
                <option value="Teman Kerja">Rekan Kerja / Profesi</option>
                <option value="Tetangga">Tetangga / Kerabat</option>
                <option value="Tamu Lainnya">Tamu Lainnya</option>
              </select>
            </div>

            {/* Attendance Radio Buttons */}
            <div>
              <span className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-2">
                Status Kehadiran
              </span>
              <div className="grid grid-cols-3 gap-2">
                {/* Present */}
                <button
                  id="btn-status-hadir"
                  type="button"
                  onClick={() => setStatus('hadir')}
                  className={`flex flex-col items-center justify-center p-3.5 rounded-xl border text-xs font-medium font-sans cursor-pointer transition-all duration-300 ${
                    status === 'hadir'
                      ? 'border-emerald-500 bg-emerald-50/50 text-emerald-700 font-semibold shadow-inner'
                      : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-500'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 mb-1" />
                  Hadir
                </button>

                {/* Doubt */}
                <button
                  id="btn-status-ragu"
                  type="button"
                  onClick={() => setStatus('ragu')}
                  className={`flex flex-col items-center justify-center p-3.5 rounded-xl border text-xs font-medium font-sans cursor-pointer transition-all duration-300 ${
                    status === 'ragu'
                      ? 'border-amber-500 bg-amber-50/50 text-amber-700 font-semibold shadow-inner'
                      : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-500'
                  }`}
                >
                  <HelpCircle className="w-4 h-4 mb-1" />
                  Ragu-ragu
                </button>

                {/* Absent */}
                <button
                  id="btn-status-tidak-hadir"
                  type="button"
                  onClick={() => setStatus('tidak_hadir')}
                  className={`flex flex-col items-center justify-center p-3.5 rounded-xl border text-xs font-medium font-sans cursor-pointer transition-all duration-300 ${
                    status === 'tidak_hadir'
                      ? 'border-rose-500 bg-rose-50/50 text-rose-700 font-semibold shadow-inner'
                      : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-500'
                  }`}
                >
                  <XCircle className="w-4 h-4 mb-1" />
                  Tidak Hadir
                </button>
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="textarea-message" className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1.5">
                Ucapan & Doa Restu
              </label>
              <textarea
                id="textarea-message"
                required
                rows={4}
                placeholder="Tuliskan ucapan selamat dan doa restu terbaik Anda untuk kedua mempelai..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl font-sans text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors duration-300 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              id="btn-submit-rsvp"
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-400 text-stone-950 font-sans font-semibold text-sm uppercase tracking-wider rounded-xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg active:scale-98"
            >
              <Send className="w-4 h-4" />
              Kirim Ucapan & RSVP
            </button>

            {isSubmitted && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs text-center font-medium animate-pulse">
                Terima kasih! Ucapan dan RSVP Anda telah tersimpan dengan indah.
              </div>
            )}
          </form>
        </div>

        {/* GUESTBOOK FEED COLUMN */}
        <div className="lg:col-span-7 w-full flex flex-col h-[580px]">
          <div className="flex items-center justify-between mb-4 border-b border-stone-100 pb-3">
            <h4 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
              Ucapan Doa & Harapan
              <span className="text-xs font-sans px-2.5 py-0.5 bg-gold-100 text-gold-700 rounded-full font-semibold">
                {wishes.length} Ucapan
              </span>
            </h4>
          </div>

          {/* Wishes List Feed Container */}
          <div
            id="wishes-list-container"
            className="flex-1 overflow-y-auto space-y-4 pr-1.5 scrollbar-thin"
          >
            {wishes.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-stone-400 py-10">
                <MessageSquare className="w-12 h-12 text-stone-300 mb-2 stroke-1" />
                <p className="text-sm font-sans">Belum ada ucapan. Jadilah yang pertama!</p>
              </div>
            ) : (
              wishes.map((wish) => (
                <div
                  key={wish.id}
                  className="bg-stone-50 border border-stone-200/60 rounded-2xl p-5 hover:bg-gold-50/10 transition-colors duration-300 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      {/* Avatar initial */}
                      <div className="w-8 h-8 rounded-full bg-gold-200 text-gold-800 flex items-center justify-center font-serif font-bold text-sm">
                        {wish.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h5 className="font-serif text-sm font-bold text-stone-900">{wish.name}</h5>
                        <p className="text-[10px] text-stone-400 font-sans">{formatTime(wish.createdAt)}</p>
                      </div>
                    </div>

                    {/* Status and relationship Badges */}
                    <div className="flex gap-1.5">
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-stone-200/50 text-stone-600 rounded-full text-[10px] font-medium font-sans">
                        {wish.relation}
                      </span>
                      <span className="flex items-center gap-1 px-2.5 py-0.5 bg-white border border-stone-200/60 text-stone-700 rounded-full text-[10px] font-semibold font-sans">
                        {getStatusIcon(wish.status)}
                        {getStatusText(wish.status)}
                      </span>
                    </div>
                  </div>

                  <p className="text-stone-700 text-xs sm:text-sm leading-relaxed font-sans whitespace-pre-line pl-10">
                    {wish.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
