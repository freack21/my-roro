// Booking Page JavaScript

let currentBooking = {
  ship: null,
  date: "",
  time: "",
  passengers: 1,
  vehicle: "",
  route: "",
};

document.addEventListener("DOMContentLoaded", function () {
  initializeBookingPage();
});

function initializeBookingPage() {
  // Check for URL params from quick booking
  const params = new URLSearchParams(window.location.search);

  if (params.get("route")) {
    document.getElementById("bookingRoute").value = params.get("route");
  }
  if (params.get("date")) {
    document.getElementById("bookingDate").value = params.get("date");
  }
  if (params.get("time")) {
    document.getElementById("bookingTime").value = params.get("time");
  }
  if (params.get("passengers")) {
    document.getElementById("bookingPassengers").value =
      params.get("passengers");
  }
  if (params.get("vehicle")) {
    document.getElementById("bookingVehicle").value = params.get("vehicle");
  }

  // Auto search if all required params are present
  if (params.get("route") && params.get("date") && params.get("time")) {
    searchShips();
  }

  // Handle search form
  const searchForm = document.getElementById("searchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      searchShips();
    });
  }
}

function searchShips() {
  const route = document.getElementById("bookingRoute").value;
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;
  const passengers = document.getElementById("bookingPassengers").value;
  const vehicle = document.getElementById("bookingVehicle").value;

  if (!route || !date || !time) {
    alert("Mohon lengkapi semua field pencarian");
    return;
  }

  currentBooking.route = route;
  currentBooking.date = date;
  currentBooking.time = time;
  currentBooking.passengers = parseInt(passengers);
  currentBooking.vehicle = vehicle;

  const availableShips = getAvailableShips(time);
  displaySearchResults(availableShips);
}

function displaySearchResults(availableShips) {
  const container = document.getElementById("availableShips");

  if (availableShips.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-ship"></i>
                <h4>Tidak Ada Kapal Tersedia</h4>
                <p>Maaf, tidak ada kapal yang tersedia untuk waktu yang dipilih. Silakan pilih waktu lain.</p>
            </div>
        `;
    return;
  }

  container.innerHTML = availableShips
    .map(
      (ship) => `
        <div class="ship-result-card">
            <div class="ship-result-image">
                <img src="${ship.image}" alt="${ship.name}">
            </div>
            <div class="ship-result-info">
                <h4>${ship.name}</h4>
                <div class="route">
                    <i class="fas fa-route"></i>
                    <span>${ship.route}</span>
                </div>
                <div class="ship-result-specs">
                    <div class="ship-result-spec">
                        <i class="fas fa-clock"></i>
                        <span>${ship.duration}</span>
                    </div>
                    <div class="ship-result-spec">
                        <i class="fas fa-users"></i>
                        <span>${ship.capacity.passengers} Penumpang</span>
                    </div>
                    <div class="ship-result-spec">
                        <i class="fas fa-car"></i>
                        <span>${ship.capacity.vehicles} Kendaraan</span>
                    </div>
                </div>
                <div style="margin-top: 10px;">
                    ${ship.facilities
                      .slice(0, 4)
                      .map(
                        (f) =>
                          `<span class="facility-tag"><i class="fas fa-check"></i> ${f}</span>`
                      )
                      .join("")}
                </div>
            </div>
            <div class="ship-result-price">
                <div class="price">
                    ${formatPrice(ship.price.economy)}
                    <span>/ orang</span>
                </div>
                <button class="btn btn-gold" onclick="selectShip(${
                  ship.id
                })" style="margin-top: 15px;">
                    <i class="fas fa-ticket"></i> Pilih
                </button>
                <a href="ship-detail.html?id=${
                  ship.id
                }" class="btn btn-secondary" style="margin-top: 10px;">
                    <i class="fas fa-info-circle"></i> Detail
                </a>
            </div>
        </div>
    `
    )
    .join("");
}

function selectShip(shipId) {
  const ship = getShipById(shipId);
  currentBooking.ship = ship;

  // Update modal content
  document.getElementById("summaryShipName").textContent = ship.name;
  document.getElementById("summaryRoute").textContent = ship.route;
  document.getElementById("summaryDate").textContent = formatDateIndonesian(
    currentBooking.date
  );
  document.getElementById("summaryTime").textContent =
    currentBooking.time + " WIB";
  document.getElementById("summaryDuration").textContent = ship.duration;
  document.getElementById("ticketCount").textContent =
    currentBooking.passengers;

  updateTotalPrice();

  // Show modal
  document.getElementById("bookingModal").classList.add("active");
}

function updateTotalPrice() {
  if (!currentBooking.ship) return;

  const ticketClass = document.getElementById("ticketClass").value;
  const ticketPrice =
    currentBooking.ship.price[ticketClass] * currentBooking.passengers;
  let vehiclePrice = 0;

  if (currentBooking.vehicle) {
    vehiclePrice = currentBooking.ship.price[currentBooking.vehicle] || 0;
    document.getElementById("vehiclePriceRow").style.display = "flex";
    document.getElementById("vehiclePrice").textContent =
      formatPrice(vehiclePrice);
  } else {
    document.getElementById("vehiclePriceRow").style.display = "none";
  }

  document.getElementById("ticketPrice").textContent = formatPrice(ticketPrice);
  document.getElementById("totalPrice").textContent = formatPrice(
    ticketPrice + vehiclePrice
  );
}

function closeBookingModal() {
  document.getElementById("bookingModal").classList.remove("active");
}

function processBooking() {
  const name = document.getElementById("passengerName").value;
  const phone = document.getElementById("passengerPhone").value;
  const email = document.getElementById("passengerEmail").value;

  if (!name || !phone || !email) {
    alert("Mohon lengkapi semua data penumpang");
    return;
  }

  // Generate booking code
  const bookingCode = generateBookingCode();
  document.getElementById("bookingCode").textContent = bookingCode;

  // Close booking modal and show success
  closeBookingModal();
  document.getElementById("successModal").classList.add("active");
}

function backToHome() {
  window.location.href = "index.html";
}
