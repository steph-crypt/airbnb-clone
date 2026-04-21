import { Link } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import './ConfirmationPage.scss';

export function ConfirmationPage() {
  const { confirmed, clearConfirmation } = useBooking();

  if (!confirmed) {
    return (
      <div className="confirm confirm--empty">
        <h1>No booking to show</h1>
        <Link to="/">Go home</Link>
      </div>
    );
  }

  const { listing, checkIn, checkOut, nights, total, confirmedAt } = confirmed;
  const ref = `DEMO-${String(confirmedAt).slice(11, 19).replace(/:/g, '')}-${listing.id}`;

  return (
    <div className="confirm">
      <div className="confirm__inner">
        <div className="confirm__badge" aria-hidden="true">
          ✓
        </div>
        <h1 className="confirm__title">You&apos;re booked (demo)</h1>
        <p className="confirm__sub">
          Reference <strong>{ref}</strong> — this is simulated data only.
        </p>

        <div className="confirm__card">
          <h2>{listing.title}</h2>
          <p className="confirm__meta">{listing.location}</p>
          <p>
            {checkIn} → {checkOut} · {nights} night{nights !== 1 ? 's' : ''}
          </p>
          <p className="confirm__total">
            Total (demo): <strong>${total}</strong>
          </p>
        </div>

        <button type="button" className="confirm__btn" onClick={() => clearConfirmation()}>
          Clear and browse more
        </button>
        <p className="confirm__footer">
          <Link to="/">Back to listings</Link>
        </p>
      </div>
    </div>
  );
}
