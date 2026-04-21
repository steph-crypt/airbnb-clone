export function filterListings(all, filters) {
  const q = (filters.query || '').trim().toLowerCase();
  const minPrice = Number(filters.minPrice) || 0;
  const maxPrice = Number(filters.maxPrice) || 99999;
  const location = filters.location || 'All locations';
  const minRooms = Number(filters.minRooms) || 0;
  const houseOnly = Boolean(filters.houseOnly);
  const wifi = Boolean(filters.wifi);
  const kitchen = Boolean(filters.kitchen);
  const pets = Boolean(filters.pets);
  const airConditioning = Boolean(filters.airConditioning);

  return all.filter((l) => {
    if (l.pricePerNight < minPrice || l.pricePerNight > maxPrice) return false;
    if (location !== 'All locations' && l.city !== location) return false;
    if (l.bedrooms < minRooms) return false;
    if (houseOnly && l.propertyType !== 'house') return false;
    if (wifi && !l.amenities.wifi) return false;
    if (kitchen && !l.amenities.kitchen) return false;
    if (pets && !l.amenities.pets) return false;
    if (airConditioning && !l.amenities.airConditioning) return false;

    if (!q) return true;
    const blob = `${l.title} ${l.location} ${l.description}`.toLowerCase();
    return blob.includes(q);
  });
}
