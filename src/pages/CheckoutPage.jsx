import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import './CheckoutPage.scss';

export function CheckoutPage() {
  const { isAuthenticated } = useAuth();
  const { draft, confirmDemoBooking } = useBooking();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' }, replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (!draft) {
    return (
      <div className="checkout checkout--empty">
        <h1>No active booking</h1>
        <p>Choose dates on a listing and tap Reserve to see checkout here.</p>
        <Link to="/" className="checkout__link">
          Browse listings
        </Link>
      </div>
    );
  }

  const { listing, checkIn, checkOut, nights, total } = draft;

  const handleComplete = () => {
    const result = confirmDemoBooking();
    if (result) {
      navigate('/confirmation', { replace: true });
    }
  };

  return (
    <div className="checkout">
      <div className="checkout__inner">
        <h1 className="checkout__title">Confirm and book</h1>
        <p className="checkout__demo">
          Demo checkout — no credit cards, no charges. Complete to simulate a booking.
        </p>

        <div className="checkout__card">
          <div className="checkout__row">
            <img src={listing.image} alt="" width={120} height={90} className="checkout__thumb" />
            <div>
              <h2 className="checkout__listing-title">{listing.title}</h2>
              <p className="checkout__meta">{listing.location}</p>
            </div>
          </div>

          <dl className="checkout__dl">
            <div>
              <dt>Check-in</dt>
              <dd>{checkIn}</dd>
            </div>
            <div>
              <dt>Check-out</dt>
              <dd>{checkOut}</dd>
            </div>
            <div>
              <dt>Nights</dt>
              <dd>{nights}</dd>
            </div>
            <div>
              <dt>Rate</dt>
              <dd>${listing.pricePerNight} / night</dd>
            </div>
          </dl>

          <div className="checkout__total">
            <span>Total (demo)</span>
            <strong>${total}</strong>
          </div>

          <button type="button" className="checkout__cta" onClick={handleComplete}>
            Complete demo booking
          </button>

          <p className="checkout__legal">
            This site does not collect payment information. You cannot enter a credit card here by design.
          </p>
        </div>
      </div>
    </div>
  );
}
