# District Geocoding & Map Integration

---

GitHub Upload Status

- [x] Update README.md with screenshots & run instructions
- [x] Add .gitignore (do not commit data/, node_modules/, .env)
- [ ] Commit & push

---


## Steps
- [x] 1. Update `models/Donation.js` — add `district`, `latitude`, `longitude` fields
- [x] 2. Update `views/donor/form.ejs` — add hidden inputs + Nominatim geocoding JS
- [x] 3. Update `routes/donor.js` — accept and save new fields
- [x] 4. Update `views/receiver/donations.ejs` — use real coordinates, show district on map

## Implementation Complete ✅

### How it works:
1. **Donor fills location** → on `blur`, JavaScript calls Nominatim (OpenStreetMap) geocoding API
2. **District extracted** → parsed from the geocoding response (`display_name` comma-separated parts)
3. **Coordinates captured** → latitude & longitude of the district center saved to hidden inputs
4. **Data stored** → `district`, `latitude`, `longitude` saved alongside the original `location`
5. **Map display** → Receiver Map View uses real coordinates instead of random ones; popup shows **District** for privacy

### Files modified:
- `models/Donation.js` — schema already contained the new fields
- `views/donor/form.ejs` — added geocoding script + hidden inputs + district display
- `routes/donor.js` — destructures and saves `district`, `latitude`, `longitude`
- `views/receiver/donations.ejs` — uses real lat/lng, shows district in popups, skips markers without coords

