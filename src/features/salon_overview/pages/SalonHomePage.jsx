import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks.js';
import { hideSnackbar } from '../../../app/uiSlice.js';
import { connectSalonSocket, disconnectSalonSocket } from '../../../core/network/socketClient.js';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';
import { AppLoader } from '../../../core/widgets/AppLoader.jsx';
import { AppSnackbar } from '../../../core/widgets/AppSnackbar.jsx';
import { BarbersSection } from '../../barbers/widgets/BarbersSection.jsx';
import { fetchReviews } from '../../reviews/slice/reviewSlice.js';
import { ReviewsSection } from '../../reviews/widgets/ReviewsSection.jsx';
import {
  clearBookedTicket,
  clearTrackError,
  fetchLiveQueue,
  setBookingOpen,
  setPreferredBarber,
  toggleServiceSelection,
  trackSerialByPhone,
} from '../../serial_booking/slice/serialSlice.js';
import { BookingModalContainer } from '../../serial_booking/widgets/BookingModalContainer.jsx';
import { LiveQueueSection } from '../../serial_booking/widgets/LiveQueueSection.jsx';
import { MobileStickyBar } from '../../serial_booking/widgets/MobileStickyBar.jsx';
import { TrackSerialWidget } from '../../serial_booking/widgets/TrackSerialWidget.jsx';
import { ServicesSection } from '../../services/widgets/ServicesSection.jsx';
import { applySalonUpdate, fetchSalonOverview } from '../slice/salonSlice.js';
import { Footer } from '../widgets/Footer.jsx';
import { GallerySection } from '../widgets/GallerySection.jsx';
import { HeroLiveBoard } from '../widgets/HeroLiveBoard.jsx';
import { Navbar } from '../widgets/Navbar.jsx';
import { ScheduleFacilitiesSection } from '../widgets/ScheduleFacilitiesSection.jsx';
import { SeatsStrip } from '../widgets/SeatsStrip.jsx';
import { StyleCarouselSection } from '../widgets/StyleCarouselSection.jsx';
import { WhyChooseUsSection } from '../widgets/WhyChooseUsSection.jsx';

export function SalonHomePage() {
  const dispatch = useAppDispatch();
  const { salon, liveStats, seats, barbers, services, loading, error } = useAppSelector((s) => s.salon);
  const serialState = useAppSelector((s) => s.serial);
  const snackbar = useAppSelector((s) => s.ui.snackbar);

  useEffect(() => {
    dispatch(fetchSalonOverview());
    dispatch(fetchLiveQueue());
    dispatch(fetchReviews());
    connectSalonSocket((event, payload) => {
      if (event === 'salon:status_updated') dispatch(applySalonUpdate(payload));
      if (event === 'review:created' || event === 'review:updated') dispatch(fetchReviews());
      dispatch(fetchSalonOverview());
      dispatch(fetchLiveQueue());
    });
    return () => disconnectSalonSocket();
  }, [dispatch]);

  const handleOpenBooking = () => {
    dispatch(clearBookedTicket());
    dispatch(setBookingOpen(true));
  };

  const handleSelectBarber = (barberId) => {
    dispatch(setPreferredBarber(barberId));
    handleOpenBooking();
  };

  const selectedTotal = services
    .filter((s) => serialState.selectedServiceIds.includes(s._id))
    .reduce((sum, s) => sum + s.price, 0);

  if (loading) return <AppLoader fullPage label="সেলুনের তথ্য লোড হচ্ছে..." />;
  if (error && !salon) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <AppEmptyState title="সেলুনের তথ্য লোড করা যায়নি" description={error} actionLabel="আবার চেষ্টা করুন" onAction={() => dispatch(fetchSalonOverview())} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar salon={salon} liveStats={liveStats} onOpenBooking={handleOpenBooking} />
      <HeroLiveBoard salon={salon} liveStats={liveStats} onOpenBooking={handleOpenBooking} />
      <SeatsStrip seats={seats} />
      <ServicesSection services={services} selectedServiceIds={serialState.selectedServiceIds} onToggleService={(id) => dispatch(toggleServiceSelection(id))} onOpenBooking={handleOpenBooking} />
      <BarbersSection barbers={barbers} onSelectBarber={handleSelectBarber} />

      <section id="queue" className="mx-auto grid max-w-6xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-2">
        <LiveQueueSection running={serialState.running} waiting={serialState.waiting} loading={serialState.liveLoading} error={serialState.liveError} />
        <TrackSerialWidget loading={serialState.trackLoading} error={serialState.trackError} result={serialState.trackedResult} onTrack={(phone) => dispatch(trackSerialByPhone(phone))} onClearError={() => dispatch(clearTrackError())} />
      </section>

      <ScheduleFacilitiesSection salon={salon} />
      <ReviewsSection />
      <WhyChooseUsSection salon={salon} />
      <StyleCarouselSection
        salon={salon}
        services={services}
        barbers={barbers}
        onOpenBooking={handleOpenBooking}
        onSelectService={(id) => {
          dispatch(toggleServiceSelection(id));
          handleOpenBooking();
        }}
      />
      <GallerySection gallery={salon?.gallery} />
      <Footer salon={salon} />

      <MobileStickyBar selectedCount={serialState.selectedServiceIds.length} totalAmount={selectedTotal} isClosed={salon?.status === 'closed'} onOpenBooking={handleOpenBooking} />
      <BookingModalContainer />
      <AppSnackbar open={snackbar.open} type={snackbar.type} message={snackbar.message} onClose={() => dispatch(hideSnackbar())} />
    </div>
  );
}
