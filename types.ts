
export interface BookingDetails {
  date: string;
  time: string;
  guests: number;
  occasion: string;
  name: string;
  email: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: string;
}

export interface Menu {
  appetizers: MenuItem[];
  mainCourses: MenuItem[];
  desserts: MenuItem[];
}

export interface AvailabilityResponse {
  available: boolean;
  reason: string;
}
