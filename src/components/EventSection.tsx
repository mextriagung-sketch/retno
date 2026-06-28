import { MapPin, Navigation, Calendar, Clock } from 'lucide-react';
import { WeddingInfo } from '../types';

interface EventSectionProps {
  weddingInfo: WeddingInfo;
}

export default function EventSection({ weddingInfo }: EventSectionProps) {
  const { event } = weddingInfo;

  return (
    <section className="relative py-20 px-6 sm:px-12 bg-white text-stone-800 flex flex-col items-center">
      <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-gold-100/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-radial from-gold-100/20 to-transparent pointer-events-none" />

      <div className="max-w-4xl w-full flex flex-col items-center text-center relative z-10">
        {/* Section Title */}
        <span className="text-xs uppercase tracking-[0.3em] text-gold-600 font-sans font-semibold mb-2">Informasi Acara</span>
        <h3 className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-stone-950 mb-3">
          {event.title}
        </h3>
        <div className="h-[1.5px] w-20 bg-gold-400 mx-auto mb-12" />

        {/* Event Card Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full max-w-4xl bg-stone-50 border border-gold-300/30 rounded-3xl p-6 sm:p-10 shadow-lg text-left">
          
          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 pr-0 lg:pr-6 border-r-0 lg:border-r border-stone-200/60 pb-8 lg:pb-0">
            
            {/* Date Details */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gold-100 rounded-2xl text-gold-700">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-stone-900 mb-1">Hari & Tanggal</h4>
                <p className="text-stone-700 font-medium text-base">Jumat, 24 Juli 2026</p>
                <p className="text-xs text-stone-500 mt-0.5">24 July 2026</p>
              </div>
            </div>

            {/* Time Details */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gold-100 rounded-2xl text-gold-700">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-stone-900 mb-1">Waktu Acara</h4>
                <p className="text-stone-700 font-medium text-base">{event.time}</p>
                <p className="text-xs text-stone-500 mt-0.5">Waktu Indonesia Barat (WIB)</p>
              </div>
            </div>

            {/* Location Details */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gold-100 rounded-2xl text-gold-700">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-stone-900 mb-1">Tempat Acara</h4>
                <p className="text-stone-800 font-semibold text-base mb-1">{event.locationName}</p>
                <p className="text-stone-600 text-sm leading-relaxed">{event.address}</p>
              </div>
            </div>
            
          </div>

          {/* Map Preview Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6 pt-6 lg:pt-0 pl-0 lg:pl-4">
            
            {/* Map Iframe */}
            <div className="relative w-full h-64 bg-stone-100 rounded-2xl overflow-hidden border border-stone-200 shadow-inner group">
              {event.embedMapUrl ? (
                <iframe
                  title="Google Maps Location"
                  src={event.embedMapUrl}
                  className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-stone-100 text-stone-500">
                  <MapPin className="w-10 h-10 text-gold-500 mb-2" />
                  <p className="text-xs font-sans text-center">Pratinjau peta tidak tersedia</p>
                </div>
              )}
            </div>

            {/* Directions Action Button */}
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <a
                id="btn-navigate-maps"
                href={event.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-stone-900 hover:bg-gold-500 hover:text-stone-950 text-gold-300 font-sans font-semibold text-sm uppercase tracking-wider rounded-xl shadow-md transition-all duration-300 cursor-pointer text-center"
              >
                <Navigation className="w-4 h-4" />
                Petunjuk Arah Google Maps
              </a>
            </div>
            
          </div>
          
        </div>

        {/* Protocol notes */}
        <div className="mt-16 bg-gold-50/50 border border-gold-300/20 rounded-2xl p-6 max-w-lg">
          <p className="text-xs text-stone-500 leading-relaxed italic">
            "Keluarga besar kami memohon maaf yang sebesar-besarnya jika ada kekurangan dalam penyajian koordinat atau peta. Jika Anda mengalami kesulitan menemukan lokasi acara, silakan hubungi kontak keluarga terdekat."
          </p>
        </div>
      </div>
    </section>
  );
}
