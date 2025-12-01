// Main JavaScript for RoRo Ferry Website

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set minimum date to today
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        input.min = today;
        input.value = today;
    });

    // Initialize time selects
    initializeTimeSelects();
    
    // Load ships preview on homepage
    if (document.getElementById('shipsPreview')) {
        loadShipsPreview();
    }

    // Load all ships on ships page
    if (document.getElementById('allShips')) {
        loadAllShips();
    }

    // Handle quick booking form
    const quickBookingForm = document.getElementById('quickBookingForm');
    if (quickBookingForm) {
        quickBookingForm.addEventListener('submit', handleQuickBooking);
    }
}

function initializeTimeSelects() {
    const timeSelects = document.querySelectorAll('#time, #bookingTime, #modalTime');
    const times = getScheduleTimes();
    
    timeSelects.forEach(select => {
        if (select) {
            times.forEach(time => {
                const option = document.createElement('option');
                option.value = time;
                option.textContent = time + ' WIB';
                select.appendChild(option);
            });
        }
    });
}

function loadShipsPreview() {
    const container = document.getElementById('shipsPreview');
    const previewShips = ships.slice(0, 3);
    container.innerHTML = previewShips.map(ship => createShipCard(ship)).join('');
}

function loadAllShips() {
    const container = document.getElementById('allShips');
    container.innerHTML = ships.map(ship => createShipCard(ship)).join('');
}

function createShipCard(ship) {
    return `
        <div class="ship-card">
            <div class="ship-image">
                <img src="${ship.image}" alt="${ship.name}">
                <span class="ship-badge">${ship.duration}</span>
            </div>
            <div class="ship-content">
                <h4>${ship.name}</h4>
                <div class="ship-route">
                    <i class="fas fa-route"></i>
                    <span>${ship.route}</span>
                </div>
                <div class="ship-specs">
                    <div class="ship-spec">
                        <i class="fas fa-users"></i>
                        <strong>${ship.capacity.passengers}</strong>
                        <span>Penumpang</span>
                    </div>
                    <div class="ship-spec">
                        <i class="fas fa-car"></i>
                        <strong>${ship.capacity.vehicles}</strong>
                        <span>Kendaraan</span>
                    </div>
                    <div class="ship-spec">
                        <i class="fas fa-motorcycle"></i>
                        <strong>${ship.capacity.motorcycles}</strong>
                        <span>Motor</span>
                    </div>
                </div>
                <div class="ship-price">
                    <div class="price">
                        ${formatPrice(ship.price.economy)}
                        <span>/ orang</span>
                    </div>
                    <a href="ship-detail.html?id=${ship.id}" class="btn btn-primary">
                        <i class="fas fa-eye"></i> Detail
                    </a>
                </div>
            </div>
        </div>
    `;
}

function handleQuickBooking(e) {
    e.preventDefault();
    const route = document.getElementById('route').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const passengers = document.getElementById('passengers').value;
    const vehicle = document.getElementById('vehicleType').value;
    
    // Redirect to booking page with params
    const params = new URLSearchParams({
        route: route,
        date: date,
        time: time,
        passengers: passengers,
        vehicle: vehicle
    });
    
    window.location.href = `booking.html?${params.toString()}`;
}

// Utility function to generate booking code
function generateBookingCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'RF';
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// Format date to Indonesian format
function formatDateIndonesian(dateStr) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('id-ID', options);
}

