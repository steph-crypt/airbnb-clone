import { Link } from 'react-router-dom';
import './ListingCard.scss';

export function ListingCard({ listing }) {
  return (
    <article className="listing-card">
      <Link to={`/listing/${listing.id}`} className="listing-card__link">
        <div className="listing-card__image-wrap">
          <img
            src={listing.image}
            alt=""
            className="listing-card__image"
            loading="lazy"
            width={400}
            height={300}
          />
        </div>
        <div className="listing-card__body">
          <p className="listing-card__meta">
            {listing.location} · {listing.bedrooms} bed{listing.bedrooms !== 1 ? 's' : ''}
          </p>
          <h2 className="listing-card__title">{listing.title}</h2>
          <p className="listing-card__price">
            <strong>${listing.pricePerNight}</strong>
            <span> / night</span>
          </p>
          <p className="listing-card__rating">
            ★ {listing.rating.toFixed(2)} <span>({listing.reviewCount})</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
