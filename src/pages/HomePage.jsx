import { useMemo, useState } from 'react';
import { listings } from '../data/listings';
import { filterListings } from '../utils/filterListings';
import { SearchBar } from '../components/SearchBar';
import { FiltersPanel } from '../components/FiltersPanel';
import { defaultFilters } from '../data/filterDefaults';
import { ListingCard } from '../components/ListingCard';
import './HomePage.scss';

export function HomePage() {
  const [filters, setFilters] = useState(() => ({ ...defaultFilters }));

  const filtered = useMemo(() => filterListings(listings, filters), [filters]);

  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__hero-inner">
          <h1 className="home__headline">Find your next stay</h1>
          <p className="home__sub">Demo listings — book with the checkout flow (no real payments).</p>
          <SearchBar
            value={filters.query}
            onChange={(query) => setFilters((f) => ({ ...f, query }))}
          />
        </div>
      </section>

      <div className="home__layout">
        <FiltersPanel filters={filters} onChange={setFilters} />
        <div className="home__main">
          <p className="home__count">
            {filtered.length} place{filtered.length !== 1 ? 's' : ''} to stay
          </p>
          {filtered.length === 0 ? (
            <p className="home__empty">No listings match your filters. Try adjusting price or amenities.</p>
          ) : (
            <div className="home__grid">
              {filtered.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
