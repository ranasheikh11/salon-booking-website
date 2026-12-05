import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks.js';
import { showSnackbar } from '../../../app/uiSlice.js';
import { fetchSalonOverview } from '../../salon_overview/slice/salonSlice.js';
import {
  bookOnlineSerial,
  clearBookingErrors,
  fetchLiveQueue,
  setBookingOpen,
  setPreferredBarber,
  toggleServiceSelection,
  trackSerialByPhone,
} from '../slice/serialSlice.js';
import { BookingModal } from './BookingModal.jsx';

export function BookingModalContainer() {
  const dispatch = useAppDispatch();
  const { services, barbers } = useAppSelector((s) => s.salon);
  const serialState = useAppSelector((s) => s.serial);

  useEffect(() => {
    if (!serialState.bookingError) return undefined;
    const t = setTimeout(() => dispatch(clearBookingErrors()), 5000);
    return () => clearTimeout(t);
  }, [serialState.bookingError, dispatch]);

  const handleSubmitBooking = async (payload) => {
    const res = await dispatch(bookOnlineSerial(payload));
    if (bookOnlineSerial.fulfilled.match(res)) {
      dispatch(showSnackbar({ type: 'success', message: `সিরিয়াল #${res.payload.serialNumber} কনফার্ম হয়েছে!` }));
      dispatch(fetchSalonOverview());
      dispatch(fetchLiveQueue());
    } else {
      dispatch(showSnackbar({ type: 'error', message: res.payload?.message || 'বুকিং সম্পন্ন হয়নি' }));
    }
  };

  const handleTrackBooked = (phone) => {
    dispatch(setBookingOpen(false));
    dispatch(trackSerialByPhone(phone));
    document.getElementById('track-serial')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <BookingModal
      open={serialState.bookingOpen}
      services={services}
      barbers={barbers}
      selectedServiceIds={serialState.selectedServiceIds}
      preferredBarberId={serialState.preferredBarberId}
      loading={serialState.bookingLoading}
      apiError={serialState.bookingError}
      apiFieldErrors={serialState.bookingFieldErrors}
      bookedSerial={serialState.bookedSerial}
      onClose={() => dispatch(setBookingOpen(false))}
      onToggleService={(id) => dispatch(toggleServiceSelection(id))}
      onChangeBarber={(id) => dispatch(setPreferredBarber(id))}
      onSubmitBooking={handleSubmitBooking}
      onTrackBooked={handleTrackBooked}
    />
  );
}
