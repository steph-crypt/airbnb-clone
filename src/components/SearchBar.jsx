import './SearchBar.scss';

export function SearchBar({ value, onChange, placeholder = 'Search destinations, listings…' }) {
  return (
    <div className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="search"
        className="search-bar__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search listings"
        autoComplete="off"
      />
    </div>
  );
}
