import assert from 'node:assert/strict';
import test from 'node:test';
import { store } from '../src/app/store.js';
import { formatDuration, formatPrice, getStatusMeta } from '../src/core/utils/formatters.js';
import { mapApiFieldErrors, validateBdPhone, validateBookingForm } from '../src/core/utils/validators.js';
import { fetchReviews, submitReview } from '../src/features/reviews/slice/reviewSlice.js';
import { fetchSalonOverview } from '../src/features/salon_overview/slice/salonSlice.js';
import {
  bookOnlineSerial,
  fetchLiveQueue,
  trackSerialByPhone,
} from '../src/features/serial_booking/slice/serialSlice.js';

test('Validators and formatters work accurately', () => {
  assert.ok(validateBdPhone('') !== '');
  assert.ok(validateBdPhone('02712345678') !== '');
  assert.ok(validateBdPhone('0171234567') !== '');
  assert.equal(validateBdPhone('01712345678'), '');

  const badForm = validateBookingForm({ customerName: 'A', customerPhone: '123', serviceIds: [] });
  assert.equal(badForm.isValid, false);
  assert.ok(badForm.fieldErrors.customerName);
  assert.ok(badForm.fieldErrors.customerPhone);
  assert.ok(badForm.fieldErrors.serviceIds);

  const okForm = validateBookingForm({
    customerName: 'Rahim',
    customerPhone: '01812345678',
    serviceIds: ['650000000000000000000001'],
  });
  assert.equal(okForm.isValid, true);

  const mapped = mapApiFieldErrors([{ field: 'customerPhone', message: 'Invalid BD phone' }]);
  assert.equal(mapped.customerPhone, 'Invalid BD phone');

  assert.equal(formatPrice(250), '৳250');
  assert.equal(formatDuration(20), '20 মিনিট');
  assert.equal(getStatusMeta('open').label, 'খোলা আছে');
});

test('Redux thunks integrate with live backend API and handle errors cleanly', async () => {
  const overviewAction = await store.dispatch(fetchSalonOverview());
  assert.equal(overviewAction.meta.requestStatus, 'fulfilled');
  assert.ok(store.getState().salon.salon);

  const liveAction = await store.dispatch(fetchLiveQueue());
  assert.equal(liveAction.meta.requestStatus, 'fulfilled');

  const badTrack = await store.dispatch(trackSerialByPhone('01999999999'));
  assert.equal(badTrack.meta.requestStatus, 'rejected');
  assert.ok(store.getState().serial.trackError.includes('সিরিয়াল পাওয়া যায়নি'));

  const badBook = await store.dispatch(
    bookOnlineSerial({
      customerName: 'T',
      customerPhone: '02700000000',
      serviceIds: [],
    })
  );
  assert.equal(badBook.meta.requestStatus, 'rejected');
  assert.ok(store.getState().serial.bookingError);
  assert.ok(store.getState().serial.bookingFieldErrors.customerPhone);

  const reviewsAction = await store.dispatch(fetchReviews());
  assert.equal(reviewsAction.meta.requestStatus, 'fulfilled');

  const badReview = await store.dispatch(submitReview({ customerName: 'A', rating: 6, comment: 'hi' }));
  assert.equal(badReview.meta.requestStatus, 'rejected');
  assert.ok(store.getState().reviews.submitError);
});
