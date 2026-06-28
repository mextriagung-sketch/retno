export interface Wish {
  id: string;
  name: string;
  status: 'hadir' | 'tidak_hadir' | 'ragu';
  relation: string; // e.g. Teman, Keluarga, Rekan Kerja
  message: string;
  createdAt: string;
}

export interface RSVPData {
  name: string;
  guestCount: number;
  status: 'hadir' | 'tidak_hadir' | 'ragu';
  message: string;
}

export interface WeddingInfo {
  groom: {
    fullName: string;
    shortName: string;
    fatherName: string;
    motherName: string;
  };
  bride: {
    fullName: string;
    shortName: string;
    fatherName: string;
    motherName: string;
    motherAlmh?: boolean;
  };
  event: {
    title: string;
    date: string; // e.g. '2026-07-24'
    time: string; // e.g. '08:00 WIB'
    locationName: string;
    address: string;
    googleMapsUrl: string;
    embedMapUrl?: string;
  };
}
