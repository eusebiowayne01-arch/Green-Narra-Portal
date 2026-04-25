import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Booking {
  id: string;
  dateRange: string;
  spotType: string;
  guestCount: number;
  status: "Confirmed" | "Pending" | "Cancelled";
  totalAmount: number;
}

interface BookingsContextType {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, "id" | "status">) => void;
  isLoading: boolean;
}

const BookingsContext = createContext<BookingsContextType | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem("@green-narra/bookings").then((data) => {
      if (data) {
        try {
          setBookings(JSON.parse(data));
        } catch (e) {}
      }
      setIsLoading(false);
    });
  }, []);

  const addBooking = (bookingData: Omit<Booking, "id" | "status">) => {
    const newBooking: Booking = {
      ...bookingData,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      status: "Pending",
    };
    const newBookings = [newBooking, ...bookings];
    setBookings(newBookings);
    AsyncStorage.setItem("@green-narra/bookings", JSON.stringify(newBookings));
  };

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, isLoading }}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingsContext);
  if (!context) throw new Error("useBookings must be used within a BookingsProvider");
  return context;
}
