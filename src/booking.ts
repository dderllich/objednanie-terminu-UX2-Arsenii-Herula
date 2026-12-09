export type Step = 1 | 2 | 3 | 4 | 5;
export type Outcome = "success" | "error" | null;
export type VoiceStatus = "off" | "listening" | "unrecognized";

export type Booking = {
  service: string;
  office: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type BookingErrors = Partial<Record<keyof Booking, string>>;

export const initialBooking: Booking = {
  service: "",
  office: "",
  date: "",
  time: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};
