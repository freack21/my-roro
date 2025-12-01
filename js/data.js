// Dummy Data untuk Kapal RORO

const ships = [
    {
        id: 1,
        name: "KMP Dharma Rucitra",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
        description: "Kapal ferry modern dengan fasilitas lengkap untuk perjalanan nyaman antar pulau.",
        capacity: {
            passengers: 500,
            vehicles: 45,
            motorcycles: 100
        },
        facilities: ["AC", "Musholla", "Kantin", "Toilet", "Ruang VIP", "Deck Pemandangan"],
        route: "Pelabuhan Merak - Bakauheni",
        duration: "2 jam",
        price: {
            economy: 25000,
            business: 50000,
            vip: 100000,
            motorcycle: 35000,
            car: 150000,
            truck: 500000
        }
    },
    {
        id: 2,
        name: "KMP Jatra III",
        image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=800",
        description: "Kapal cepat dengan teknologi terbaru untuk perjalanan efisien dan aman.",
        capacity: {
            passengers: 350,
            vehicles: 30,
            motorcycles: 80
        },
        facilities: ["AC", "Musholla", "Kafetaria", "Toilet", "WiFi"],
        route: "Pelabuhan Merak - Bakauheni",
        duration: "1.5 jam",
        price: {
            economy: 30000,
            business: 60000,
            vip: 120000,
            motorcycle: 40000,
            car: 180000,
            truck: 550000
        }
    },
    {
        id: 3,
        name: "KMP Portlink VII",
        image: "https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800",
        description: "Kapal besar dengan kapasitas maksimal untuk mengakomodasi banyak penumpang.",
        capacity: {
            passengers: 800,
            vehicles: 80,
            motorcycles: 150
        },
        facilities: ["AC", "Musholla", "Restoran", "Toilet", "Ruang VIP", "Area Bermain Anak", "Deck Pemandangan"],
        route: "Pelabuhan Merak - Bakauheni",
        duration: "2.5 jam",
        price: {
            economy: 22000,
            business: 45000,
            vip: 90000,
            motorcycle: 30000,
            car: 140000,
            truck: 480000
        }
    },
    {
        id: 4,
        name: "KMP Bahtera Nusantara",
        image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=800",
        description: "Kapal legendaris dengan pengalaman berlayar yang menyenangkan.",
        capacity: {
            passengers: 450,
            vehicles: 40,
            motorcycles: 90
        },
        facilities: ["AC", "Musholla", "Kantin", "Toilet", "Ruang Istirahat"],
        route: "Pelabuhan Merak - Bakauheni",
        duration: "2 jam",
        price: {
            economy: 23000,
            business: 48000,
            vip: 95000,
            motorcycle: 32000,
            car: 145000,
            truck: 490000
        }
    },
    {
        id: 5,
        name: "KMP Samudra Jaya",
        image: "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?w=800",
        description: "Kapal express dengan waktu tempuh tercepat dan kenyamanan premium.",
        capacity: {
            passengers: 300,
            vehicles: 25,
            motorcycles: 60
        },
        facilities: ["AC", "Musholla", "Cafe Premium", "Toilet", "Ruang VIP", "WiFi", "Charging Station"],
        route: "Pelabuhan Merak - Bakauheni",
        duration: "1 jam 15 menit",
        price: {
            economy: 40000,
            business: 75000,
            vip: 150000,
            motorcycle: 50000,
            car: 200000,
            truck: 600000
        }
    }
];

// Jadwal keberangkatan
const schedules = [
    { time: "06:00", available: [1, 2, 3] },
    { time: "08:00", available: [1, 3, 4, 5] },
    { time: "10:00", available: [2, 3, 4] },
    { time: "12:00", available: [1, 2, 4, 5] },
    { time: "14:00", available: [1, 3, 5] },
    { time: "16:00", available: [2, 3, 4] },
    { time: "18:00", available: [1, 2, 3, 4, 5] },
    { time: "20:00", available: [1, 4, 5] },
    { time: "22:00", available: [2, 3] }
];

// Helper functions
function getShipById(id) {
    return ships.find(ship => ship.id === parseInt(id));
}

function getAvailableShips(time) {
    const schedule = schedules.find(s => s.time === time);
    if (!schedule) return [];
    return schedule.available.map(id => getShipById(id));
}

function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

function getScheduleTimes() {
    return schedules.map(s => s.time);
}

