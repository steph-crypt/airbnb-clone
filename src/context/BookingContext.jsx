import { createContext, useContext, useMemo, useState, useCallback } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [draft, setDraft] = useState(null);
  const [confirmed, setConfirmed] = useState(null);

  const setBookingDraft = useCallback((listing, checkIn, checkOut) => {
    if (!listing || !checkIn || !checkOut) {
      setDraft(null);
      return;
    }
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (!(end > start)) {
      setDraft(null);
      return;
    }
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const total = nights * listing.pricePerNight;
    setDraft({ listing, checkIn, checkOut, nights, total });
  }, []);

  const clearDraft = useCallback(() => setDraft(null), []);

  const confirmDemoBooking = useCallback(() => {
    if (!draft) {
      return false;
    }
    setConfirmed({ ...draft, confirmedAt: new Date().toISOString() });
    setDraft(null);
    return true;
  }, [draft]);

  const clearConfirmation = useCallback(() => setConfirmed(null), []);

  const value = useMemo(
    () => ({
      draft,
      confirmed,
      setBookingDraft,
      clearDraft,
      confirmDemoBooking,
      clearConfirmation,
    }),
    [draft, confirmed, setBookingDraft, clearDraft, confirmDemoBooking, clearConfirmation],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
