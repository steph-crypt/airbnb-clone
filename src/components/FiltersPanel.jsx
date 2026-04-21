import { defaultFilters } from '../data/filterDefaults';
import { LOCATIONS } from '../data/listings';
import './FiltersPanel.scss';

export function FiltersPanel({ filters, onChange }) {
  const set = (patch) => onChange({ ...filters, ...patch });

  return (
    <aside className="filters" aria-labelledby="filters-heading">
      <h2 id="filters-heading" className="filters__title">
        Filters
      </h2>

      <div className="filters__group">
        <label className="filters__label" htmlFor="filter-location">
          Location
        </label>
        <select
          id="filter-location"
          className="filters__select"
          value={filters.location}
          onChange={(e) => set({ location: e.target.value })}
        >
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <span className="filters__label">Price per night</span>
        <div className="filters__row">
          <label className="filters__sr" htmlFor="min-p">
            Minimum price
          </label>
          <input
            id="min-p"
            type="range"
            min="0"
            max="500"
            step="10"
            value={filters.minPrice}
            onChange={(e) => set({ minPrice: Number(e.target.value) })}
          />
          <span className="filters__value">${filters.minPrice}</span>
        </div>
        <div className="filters__row">
          <label className="filters__sr" htmlFor="max-p">
            Maximum price
          </label>
          <input
            id="max-p"
            type="range"
            min="0"
            max="500"
            step="10"
            value={filters.maxPrice}
            onChange={(e) => set({ maxPrice: Number(e.target.value) })}
          />
          <span className="filters__value">${filters.maxPrice}</span>
        </div>
      </div>

      <div className="filters__group">
        <label className="filters__label" htmlFor="rooms">
          Minimum bedrooms
        </label>
        <select
          id="rooms"
          className="filters__select"
          value={filters.minRooms}
          onChange={(e) => set({ minRooms: Number(e.target.value) })}
        >
          {[0, 1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n === 0 ? 'Any' : `${n}+`}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="filters__fieldset">
        <legend className="filters__label">Property & amenities</legend>
        <label className="filters__check">
          <input
            type="checkbox"
            checked={filters.houseOnly}
            onChange={(e) => set({ houseOnly: e.target.checked })}
          />
          House only
        </label>
        <label className="filters__check">
          <input
            type="checkbox"
            checked={filters.wifi}
            onChange={(e) => set({ wifi: e.target.checked })}
          />
          Wi‑Fi
        </label>
        <label className="filters__check">
          <input
            type="checkbox"
            checked={filters.kitchen}
            onChange={(e) => set({ kitchen: e.target.checked })}
          />
          Kitchen
        </label>
        <label className="filters__check">
          <input
            type="checkbox"
            checked={filters.pets}
            onChange={(e) => set({ pets: e.target.checked })}
          />
          Pets allowed
        </label>
        <label className="filters__check">
          <input
            type="checkbox"
            checked={filters.airConditioning}
            onChange={(e) => set({ airConditioning: e.target.checked })}
          />
          Air conditioning
        </label>
      </fieldset>

      <button
        type="button"
        className="filters__reset"
        onClick={() => onChange({ ...defaultFilters })}
      >
        Clear all filters
      </button>
    </aside>
  );
}
