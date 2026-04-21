import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getListingById } from '../data/listings';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import './ListingDetailPage.scss';

function todayISODate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function addDays(iso, days) {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function ListingDetailPage() {
  const { id } = useParams();
  const listing = getListingById(id);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { setBookingDraft } = useBooking();

  const [checkIn, setCheckIn] = useState(todayISODate());
  const [checkOut, setCheckOut] = useState(addDays(todayISODate(), 3));

  if (!listing) {
    return (
      <div className="detail detail--empty">
        <p>Listing not found.</p>
        <Link to="/">Back to listings</Link>
      </div>
    );
  }

  const nights =
    checkIn && checkOut && new Date(checkOut) > new Date(checkIn)
      ? Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
      : 0;
  const subtotal = nights * listing.pricePerNight;

  const handleReserve = () => {
    if (!checkIn || !checkOut || nights < 1) return;
    setBookingDraft(listing, checkIn, checkOut);
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    navigate('/checkout');
  };

  const amenityList = [
    ['Wi‑Fi', listing.amenities.wifi],
    ['Kitchen', listing.amenities.kitchen],
    ['Pets allowed', listing.amenities.pets],
    ['Air conditioning', listing.amenities.airConditioning],
  ];

  return (
    <div className="detail">
      <div className="detail__inner">
        <nav className="detail__breadcrumb">
          <Link to="/">← All listings</Link>
        </nav>

        <h1 className="detail__title">{listing.title}</h1>
        <p className="detail__subtitle">
          {listing.location} · {listing.propertyType} · ★ {listing.rating} ({listing.reviewCount} reviews)
        </p>

        <div className="detail__gallery">
          {listing.images.map((src, i) => (
            <img key={src + i} src={src} alt="" className={i === 0 ? 'detail__hero-img' : ''} />
          ))}
        </div>

        <div className="detail__columns">
          <div className="detail__about">
            <h2>About this place</h2>
            <p>{listing.description}</p>
            <h3>Amenities</h3>
            <ul className="detail__amenities">
              {amenityList.map(([label, on]) => (
                <li key={label} className={on ? '' : 'detail__amenities--off'}>
                  {on ? '✓' : '—'} {label}
                </li>
              ))}
            </ul>
            <p className="detail__host">
              Hosted by <strong>{listing.hostName}</strong> · up to {listing.maxGuests} guests
            </p>
          </div>

          <aside className="detail__book card-book">
            <p className="card-book__price">
              <span className="card-book__amount">${listing.pricePerNight}</span>
              <span className="card-book__night"> / night</span>
            </p>
            <div className="card-book__dates">
              <label>
                Check-in
                <input
                  type="date"
                  value={checkIn}
                  min={todayISODate()}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </label>
              <label>
                Check-out
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn || todayISODate()}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </label>
            </div>
            {nights > 0 && (
              <p className="card-book__summary">
                {nights} night{nights !== 1 ? 's' : ''} · ${subtotal} before taxes (demo)
              </p>
            )}
            <button type="button" className="card-book__cta" onClick={handleReserve}>
              Reserve
            </button>
            <p className="card-book__note">You won&apos;t be charged — this is a demo checkout only.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
