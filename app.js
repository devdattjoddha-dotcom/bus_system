// --- Data for Routes & Bus Types ---
const routesData = {
    'Ahmedabad-Jaipur': {
        from: 'Ahmedabad', to: 'Jaipur', duration: '9h', departure: '10:00 PM', arrival: '07:00 AM',
        types: [
            { name: 'AC Sleeper', price: 1599, amenities: ['AC', 'WiFi', 'Charging Point', 'Blanket'] },
            { name: 'Sleeper', price: 1299, amenities: ['WiFi', 'Charging Point', 'Water Bottle'] },
            { name: 'Seater', price: 999, amenities: ['Charging Point'] }
        ]
    },
    'Ahmedabad-Udaipur': {
        from: 'Ahmedabad', to: 'Udaipur', duration: '5h', departure: '08:30 AM', arrival: '01:30 PM',
        types: [
            { name: 'AC Sleeper', price: 899, amenities: ['AC', 'WiFi', 'Charging Point'] },
            { name: 'Sleeper', price: 749, amenities: ['WiFi', 'Charging Point'] },
            { name: 'Seater', price: 599, amenities: ['Charging Point'] }
        ]
    },
    'Ahmedabad-Jodhpur': {
        from: 'Ahmedabad', to: 'Jodhpur', duration: '8h', departure: '09:00 PM', arrival: '05:00 AM',
        types: [
            { name: 'AC Sleeper', price: 1199, amenities: ['AC', 'WiFi', 'Charging Point'] },
            { name: 'Sleeper', price: 999, amenities: ['WiFi', 'Charging Point'] }
        ]
    },
    'Ahmedabad-Surat': {
        from: 'Ahmedabad', to: 'Surat', duration: '4.5h', departure: '07:00 AM', arrival: '11:30 AM',
        types: [
            { name: 'AC Sleeper', price: 699, amenities: ['AC', 'WiFi', 'Charging Point'] },
            { name: 'Seater', price: 499, amenities: ['Charging Point'] }
        ]
    },
    'Ahmedabad-Pune': {
        from: 'Ahmedabad', to: 'Pune', duration: '12h', departure: '05:00 PM', arrival: '05:00 AM',
        types: [
            { name: 'AC Sleeper', price: 1699, amenities: ['AC', 'WiFi', 'Charging Point', 'Blanket', 'Water Bottle'] },
            { name: 'Sleeper', price: 1399, amenities: ['WiFi', 'Charging Point', 'Water Bottle'] },
            { name: 'Seater', price: 1099, amenities: ['Charging Point'] }
        ]
    },
    'Ahmedabad-Indore': {
        from: 'Ahmedabad', to: 'Indore', duration: '7h', departure: '10:30 PM', arrival: '05:30 AM',
        types: [
            { name: 'AC Sleeper', price: 1199, amenities: ['AC', 'WiFi', 'Charging Point'] },
            { name: 'Sleeper', price: 999, amenities: ['WiFi', 'Charging Point'] },
            { name: 'Seater', price: 799, amenities: ['Charging Point'] }
        ]
    },
    'Ahmedabad-Porbandar': {
        from: 'Ahmedabad', to: 'Porbandar', duration: '9.5h', departure: '09:30 PM', arrival: '07:00 AM',
        types: [
            { name: 'AC Sleeper', price: 1099, amenities: ['AC', 'WiFi', 'Charging Point'] },
            { name: 'Sleeper', price: 899, amenities: ['WiFi', 'Charging Point'] }
        ]
    },
    'Ahmedabad-Rajkot': {
        from: 'Ahmedabad', to: 'Rajkot', duration: '4.5h', departure: '06:00 AM', arrival: '10:30 AM',
        types: [
            { name: 'AC Sleeper', price: 699, amenities: ['AC', 'WiFi', 'Charging Point'] },
            { name: 'Seater', price: 499, amenities: ['Charging Point'] }
        ]
    }
};

const occupiedSeats = ['B4', 'C1', 'C2', 'C5', 'C6', 'D3', 'D4']; // Example occupied seats

// --- Helper Functions ---

/**
 * Shows a toast/snackbar notification with a message.
 * @param {string} message The message to display.
 */
function showToast(message) {
    const snackbar = document.getElementById('snackbar');
    snackbar.textContent = message;
    snackbar.className = 'show';
    setTimeout(() => {
        snackbar.className = snackbar.className.replace('show', '');
    }, 3000);
}

/**
 * Creates an amenity item HTML string with a Font Awesome icon.
 * @param {string} amenity The name of the amenity.
 * @returns {string} The HTML string for the amenity list item.
 */
function createAmenityItem(amenity) {
    let iconClass = 'fa-solid ';
    switch (amenity) {
        case 'AC':
            iconClass += 'fa-fan';
            break;
        case 'WiFi':
            iconClass += 'fa-wifi';
            break;
        case 'Charging Point':
            iconClass += 'fa-plug';
            break;
        case 'Blanket':
            iconClass += 'fa-blanket';
            break;
        case 'Water Bottle':
            iconClass += 'fa-bottle-water';
            break;
        default:
            iconClass += 'fa-info-circle';
            break;
    }
    return `<li><i class="${iconClass}"></i>${amenity}</li>`;
}

// --- Dynamic Content Generation for Home Page ---
function renderRouteCards() {
    const container = document.getElementById('route-cards-container');
    if (!container) return; // Exit if not on the correct page

    let html = '';
    for (const key in routesData) {
        const route = routesData[key];
        const defaultType = route.types[0]; // Display info for the first bus type by default
        const amenitiesHtml = defaultType.amenities.map(createAmenityItem).join('');

        html += `
            <div class="route-card fade-in">
                <div class="route-header">
                    <h3>${route.from} &rarr; ${route.to}</h3>
                    <span class="price">₹${defaultType.price}</span>
                </div>
                <div class="route-details">
                    <div class="detail-item">
                        <i class="fa-solid fa-bus"></i>
                        <span>${defaultType.name}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fa-solid fa-clock"></i>
                        <span>${route.departure}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fa-solid fa-hourglass-half"></i>
                        <span>${route.duration}</span>
                    </div>
                </div>
                <ul class="amenities-list">
                    ${amenitiesHtml}
                </ul>
                <div class="route-footer">
                    <button class="cta-button" data-route-key="${key}" data-bus-type="${defaultType.name}">Select Seats</button>
                </div>
            </div>
        `;
    }
    container.innerHTML = html;
}

// --- Modal Logic ---
const modal = document.getElementById('seat-booking-modal');
const closeModalButton = document.querySelector('.close-button');
const seatMapContainer = document.getElementById('seat-map');
const bookSeatsButton = document.getElementById('book-seats-btn');
let selectedSeats = [];
let currentRoute = null;

function openModal(routeKey, busType) {
    currentRoute = routesData[routeKey];
    document.getElementById('modal-route').textContent = `${currentRoute.from} → ${currentRoute.to}`;
    
    // Determine the layout based on bus type
    if (busType.includes('Sleeper')) {
        renderSleeperLayout();
    } else {
        renderSeaterLayout();
    }

    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
    selectedSeats = []; // Reset selected seats
}

function renderSeaterLayout() {
    seatMapContainer.innerHTML = '';
    let seatHtml = '';
    const seatsPerRow = 3;
    const totalRows = 10;
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let seatCount = 1;

    for (let row = 0; row < totalRows; row++) {
        seatHtml += '<div class="seat-row">';
        for (let col = 0; col < seatsPerRow; col++) {
            const seatId = `${alphabet[row]}${seatCount}`;
            const isBooked = occupiedSeats.includes(seatId);
            seatHtml += `
                <div class="seat ${isBooked ? 'booked' : ''}" data-seat-id="${seatId}">
                    ${seatCount}
                </div>
            `;
            seatCount++;
        }
        seatHtml += '</div>';
    }
    seatMapContainer.innerHTML = seatHtml;
}

function renderSleeperLayout() {
    seatMapContainer.innerHTML = '';
    let berthHtml = '';
    const berthsPerSide = 8;
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    // Left side berths (2 rows)
    berthHtml += '<div class="seat-sleeper">';
    for (let i = 0; i < berthsPerSide; i++) {
        const lowerBerthId = `L${i + 1}`;
        const upperBerthId = `U${i + 1}`;
        const isLowerBooked = occupiedSeats.includes(lowerBerthId);
        const isUpperBooked = occupiedSeats.includes(upperBerthId);

        berthHtml += `
            <div class="berth-unit">
                <div class="sleeper sleeper-lower ${isLowerBooked ? 'booked' : ''}" data-seat-id="${lowerBerthId}">
                    L${i + 1}
                </div>
                <div class="sleeper sleeper-upper ${isUpperBooked ? 'booked' : ''}" data-seat-id="${upperBerthId}">
                    U${i + 1}
                </div>
            </div>
        `;
    }
    berthHtml += '</div>';
    
    // Right side berths (double the width)
    berthHtml += '<div class="seat-sleeper">';
    for (let i = 0; i < berthsPerSide; i++) {
        const lowerBerthId = `LL${i + 1}`;
        const upperBerthId = `UL${i + 1}`;
        const isLowerBooked = occupiedSeats.includes(lowerBerthId);
        const isUpperBooked = occupiedSeats.includes(upperBerthId);

        berthHtml += `
            <div class="berth-unit">
                <div class="sleeper sleeper-lower ${isLowerBooked ? 'booked' : ''}" data-seat-id="${lowerBerthId}">
                    L${i + 1}
                </div>
                <div class="sleeper sleeper-upper ${isUpperBooked ? 'booked' : ''}" data-seat-id="${upperBerthId}">
                    U${i + 1}
                </div>
            </div>
        `;
    }
    berthHtml += '</div>';

    seatMapContainer.innerHTML = berthHtml;
}

// Event listeners for seat selection
document.addEventListener('click', (e) => {
    // Handle clicks on route cards to open modal
    if (e.target.matches('.cta-button[data-route-key]')) {
        const routeKey = e.target.getAttribute('data-route-key');
        const busType = e.target.getAttribute('data-bus-type');
        openModal(routeKey, busType);
    }

    // Handle clicks on seats inside the modal
    if (e.target.matches('.seat, .sleeper')) {
        const seatElement = e.target;
        if (!seatElement.classList.contains('booked')) {
            const seatId = seatElement.dataset.seatId;
            const index = selectedSeats.indexOf(seatId);
            if (index > -1) {
                selectedSeats.splice(index, 1);
                seatElement.classList.remove('selected');
            } else {
                selectedSeats.push(seatId);
                seatElement.classList.add('selected');
            }
        }
    }
});

// Event listener for booking seats
bookSeatsButton.addEventListener('click', () => {
    if (selectedSeats.length > 0) {
        // Here you would send the booking data to a server
        console.log('Booking confirmed for seats:', selectedSeats);
        showToast(`Booking confirmed for seats: ${selectedSeats.join(', ')}`);
        closeModal();
    } else {
        showToast('Please select at least one seat.');
    }
});

// Event listeners to close the modal
closeModalButton.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// --- Scroll Reveal Animation Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the item is visible
    });

    document.querySelectorAll('.reveal-on-scroll').forEach(section => {
        observer.observe(section);
    });

    // Initial render for the home page
    renderRouteCards();
});

// --- Contact Form Logic ---
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // In a real application, you would send this data to a server
        console.log('Contact form submitted!');
        showToast('Thank you! Your message has been sent.');
        contactForm.reset();
    });
}
