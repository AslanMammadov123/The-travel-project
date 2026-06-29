document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Leaflet Map
    // Define bounds for Azerbaijan
    const azerbaijanBounds = L.latLngBounds(
        [38.3, 44.5], // Southwest corner
        [42.0, 50.8]  // Northeast corner
    );

    // Baku default coordinates
    const map = L.map('map', {
        zoomControl: false, // Custom position if needed, or hide it for a cleaner look
        maxBounds: azerbaijanBounds,
        maxBoundsViscosity: 1.0, // Prevents bouncing outside the bounds
        minZoom: 6
    }).setView([40.4093, 49.8671], 7);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Fetch Azerbaijan GeoJSON and create an inverted polygon to dim the outside world
    fetch('https://nominatim.openstreetmap.org/search.php?q=Azerbaijan&polygon_geojson=1&format=json')
        .then(res => res.json())
        .then(data => {
            if (data && data[0] && data[0].geojson) {
                const geojson = data[0].geojson;
                
                // Create world bounding box
                const worldCoords = [
                    [90, -180], [90, 180], [-90, 180], [-90, -180]
                ];
                
                // Extract Azerbaijan coordinates to create holes
                let holes = [];
                if (geojson.type === 'Polygon') {
                    holes.push(geojson.coordinates[0].map(coord => [coord[1], coord[0]]));
                } else if (geojson.type === 'MultiPolygon') {
                    geojson.coordinates.forEach(polygon => {
                        holes.push(polygon[0].map(coord => [coord[1], coord[0]]));
                    });
                }
                
                // Apply the inverted polygon
                L.polygon([worldCoords, ...holes], {
                    color: '#E63946', // Outline border color (VIP Red)
                    weight: 2,        // Border width
                    fillColor: '#050505', // Mask color
                    fillOpacity: 0.85, // How dark the outside should be
                    interactive: false // So it doesn't block clicks
                }).addTo(map);
            }
        });

    let currentMarker = null;
    let currentRoute = null; // Store the route layer

    // 2. DOM Elements
    const destSelect = document.getElementById('destination-select');
    const driverSelect = document.getElementById('driver-select');
    const daysInput = document.getElementById('days-input');
    const activitiesContainer = document.getElementById('activities-container');
    const totalPriceEl = document.getElementById('total-price');
    
    const destTitle = document.getElementById('dest-title');
    const destDistance = document.getElementById('dest-distance');
    const destDesc = document.getElementById('dest-desc');
    const photoGallery = document.getElementById('photo-gallery');

    // 3. Populate Form from data.js
    // Populate Destinations
    Object.values(tourData.destinations).forEach(dest => {
        const option = document.createElement('option');
        option.value = dest.id;
        option.textContent = `${dest.name} (Base: $${dest.basePrice})`;
        destSelect.appendChild(option);
    });

    // Populate Drivers
    Object.values(tourData.drivers).forEach(driver => {
        const option = document.createElement('option');
        option.value = driver.id;
        option.textContent = `${driver.name} (+$${driver.dailyRate}/day)`;
        driverSelect.appendChild(option);
    });

    // Populate Activities
    Object.values(tourData.activities).forEach(act => {
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between bg-white/5 border border-white/10 p-3 rounded-sm hover:border-red/50 transition-colors cursor-pointer';
        
        div.innerHTML = `
            <label class="flex items-center gap-3 cursor-pointer w-full">
                <input type="checkbox" value="${act.id}" data-price="${act.price}" class="activity-cb w-4 h-4 accent-red bg-black border-white/20">
                <span class="text-sm text-white/80">${act.name}</span>
            </label>
            <span class="text-xs text-white/50">+$${act.price}</span>
        `;
        activitiesContainer.appendChild(div);
    });

    // 4. Update UI Function
    const updateDestinationUI = (destId) => {
        if (!destId) return;
        const dest = tourData.destinations[destId];
        
        // Update Text
        destTitle.textContent = dest.name;
        destDesc.textContent = dest.description;

        // Update Map
        if (currentMarker) {
            map.removeLayer(currentMarker);
        }
        if (currentRoute) {
            map.removeLayer(currentRoute);
        }
        
        currentMarker = L.marker(dest.coordinates).addTo(map);
        currentMarker.bindPopup(`<strong style="color:black;">${dest.name}</strong>`).openPopup();

        // Fetch Route from Baku (40.4093, 49.8671) to Destination using OSRM
        const bakuLat = 40.4093, bakuLng = 49.8671;
        const destLat = dest.coordinates[0], destLng = dest.coordinates[1];
        
        destDistance.style.opacity = '0';
        
        // Only route if destination is not Baku
        if (destId !== 'baku') {
            fetch(`https://router.project-osrm.org/route/v1/driving/${bakuLng},${bakuLat};${destLng},${destLat}?overview=full&geometries=geojson`)
                .then(response => response.json())
                .then(data => {
                    if (data.routes && data.routes.length > 0) {
                        const route = data.routes[0];
                        const distanceKm = (route.distance / 1000).toFixed(1);
                        
                        // Draw route on map
                        currentRoute = L.geoJSON(route.geometry, {
                            style: {
                                color: '#E63946',
                                weight: 4,
                                opacity: 0.8,
                                dashArray: '5, 10'
                            }
                        }).addTo(map);
                        
                        // Fit bounds to show the whole route
                        map.fitBounds(currentRoute.getBounds(), { padding: [50, 50] });
                        
                        // Update UI with distance
                        destDistance.textContent = `~${distanceKm} km from Baku`;
                        destDistance.style.opacity = '1';
                        
                        // Update marker popup
                        currentMarker.setPopupContent(`<strong style="color:black;">${dest.name}</strong><br><span style="color:#666; font-size:12px;">~${distanceKm} km from Baku</span>`);
                    }
                })
                .catch(err => console.error('Error fetching route:', err));
        } else {
            map.flyTo(dest.coordinates, 11, { duration: 1.5 });
            destDistance.textContent = `(Start Point)`;
            destDistance.style.opacity = '1';
        }

        // Update Photos
        photoGallery.innerHTML = '';
        dest.photos.forEach(photoSrc => {
            const img = document.createElement('img');
            img.src = photoSrc;
            img.alt = dest.name;
            img.className = 'w-full h-48 object-cover rounded-sm border border-white/10 hover:border-red/50 transition-all duration-300 hover:scale-[1.02]';
            // Fallback for missing images
            img.onerror = function() {
                this.onerror = null;
                this.src = 'https://via.placeholder.com/400x300/111111/E63946?text=VIP+Preview';
            };
            photoGallery.appendChild(img);
        });
    };

    // 5. Calculation Function
    const calculateTotal = () => {
        let total = 0;
        const destId = destSelect.value;
        const driverId = driverSelect.value;
        const days = parseInt(daysInput.value) || 1;

        if (destId && tourData.destinations[destId]) {
            total += tourData.destinations[destId].basePrice;
        }

        if (driverId && tourData.drivers[driverId]) {
            total += (tourData.drivers[driverId].dailyRate * days);
        }

        // Add selected activities
        document.querySelectorAll('.activity-cb:checked').forEach(cb => {
            total += parseFloat(cb.dataset.price);
        });

        // Animate price update
        totalPriceEl.style.opacity = '0';
        setTimeout(() => {
            totalPriceEl.textContent = `$${total.toLocaleString()}`;
            totalPriceEl.style.opacity = '1';
        }, 200);
    };

    // 6. Event Listeners
    destSelect.addEventListener('change', (e) => {
        updateDestinationUI(e.target.value);
        calculateTotal();
    });

    driverSelect.addEventListener('change', calculateTotal);
    daysInput.addEventListener('input', calculateTotal);
    
    document.querySelectorAll('.activity-cb').forEach(cb => {
        cb.addEventListener('change', calculateTotal);
    });
});
