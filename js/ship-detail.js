// Ship Detail Page JavaScript

let currentShip = null;

document.addEventListener('DOMContentLoaded', function() {
    loadShipDetail();
});

function loadShipDetail() {
    const params = new URLSearchParams(window.location.search);
    const shipId = params.get('id');
    
    if (!shipId) {
        window.location.href = 'ships.html';
        return;
    }

    currentShip = getShipById(shipId);
    
    if (!currentShip) {
        window.location.href = 'ships.html';
        return;
    }

    // Update page content
    document.getElementById('shipName').textContent = currentShip.name;
    document.getElementById('breadcrumbShipName').textContent = currentShip.name;
    document.getElementById('shipImage').src = currentShip.image;
    document.getElementById('shipImage').alt = currentShip.name;
    document.getElementById('shipTitle').textContent = currentShip.name;
    document.getElementById('shipDescription').textContent = currentShip.description;
    document.getElementById('shipDuration').textContent = currentShip.duration;
    document.getElementById('shipPassengers').textContent = currentShip.capacity.passengers + ' orang';
    document.getElementById('shipVehicles').textContent = currentShip.capacity.vehicles + ' unit';
    document.getElementById('shipMotorcycles').textContent = currentShip.capacity.motorcycles + ' unit';
    document.getElementById('shipPrice').textContent = formatPrice(currentShip.price.economy);
    
    // Update route badge
    document.querySelector('#shipRoute span').textContent = currentShip.route;

    // Load facilities
    const facilitiesContainer = document.getElementById('facilitiesList');
    facilitiesContainer.innerHTML = currentShip.facilities.map(facility => `
        <span class="facility-tag">
            <i class="fas fa-check-circle"></i> ${facility}
        </span>
    `).join('');

    // Load price list
    const priceListContainer = document.getElementById('priceList');
    priceListContainer.innerHTML = `
        <div class="info-item">
            <i class="fas fa-user"></i>
            <span>Ekonomi</span>
            <strong>${formatPrice(currentShip.price.economy)}</strong>
        </div>
        <div class="info-item">
            <i class="fas fa-user-tie"></i>
            <span>Bisnis</span>
            <strong>${formatPrice(currentShip.price.business)}</strong>
        </div>
        <div class="info-item">
            <i class="fas fa-crown"></i>
            <span>VIP</span>
            <strong>${formatPrice(currentShip.price.vip)}</strong>
        </div>
        <div class="info-item">
            <i class="fas fa-motorcycle"></i>
            <span>Motor</span>
            <strong>${formatPrice(currentShip.price.motorcycle)}</strong>
        </div>
        <div class="info-item">
            <i class="fas fa-car"></i>
            <span>Mobil</span>
            <strong>${formatPrice(currentShip.price.car)}</strong>
        </div>
        <div class="info-item">
            <i class="fas fa-truck"></i>
            <span>Truk</span>
            <strong>${formatPrice(currentShip.price.truck)}</strong>
        </div>
    `;

    // Update page title
    document.title = `${currentShip.name} - RoRo Ferry`;
}

function bookThisShip() {
    // Populate modal
    document.getElementById('modalShipName').textContent = currentShip.name;
    document.getElementById('modalRoute').textContent = currentShip.route;
    
    // Set min date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('modalDate').min = today;
    document.getElementById('modalDate').value = today;
    
    // Populate time options
    const timeSelect = document.getElementById('modalTime');
    timeSelect.innerHTML = '<option value="">Pilih Waktu</option>';
    schedules.forEach(schedule => {
        if (schedule.available.includes(currentShip.id)) {
            const option = document.createElement('option');
            option.value = schedule.time;
            option.textContent = schedule.time + ' WIB';
            timeSelect.appendChild(option);
        }
    });
    
    // Show modal
    document.getElementById('bookingModal').classList.add('active');
}

function closeModal() {
    document.getElementById('bookingModal').classList.remove('active');
}

function confirmBooking() {
    const date = document.getElementById('modalDate').value;
    const time = document.getElementById('modalTime').value;
    const ticketClass = document.getElementById('modalClass').value;
    const passengers = document.getElementById('modalPassengers').value;
    const vehicle = document.getElementById('modalVehicle').value;
    const name = document.getElementById('modalName').value;
    const phone = document.getElementById('modalPhone').value;

    if (!date || !time || !name || !phone) {
        alert('Mohon lengkapi semua data pemesanan');
        return;
    }

    // Generate booking code
    const bookingCode = generateBookingCode();
    document.getElementById('bookingCode').textContent = bookingCode;
    
    // Close booking modal and show success
    closeModal();
    document.getElementById('successModal').classList.add('active');
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
    window.location.href = 'index.html';
}

