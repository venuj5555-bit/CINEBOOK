
const ticketPrice = 150;

let selectedSeats = [];

const occupiedSeats = [3, 8, 14, 22, 29];

const seatContainer = document.getElementById("seat-container");

// GENERATE 40 SEATS
function createSeats() {
    seatContainer.innerHTML = "";

    for (let i = 1; i <= 40; i++) {

        const seat = document.createElement("button");

        seat.type = "button";
        seat.innerText = i;
        seat.classList.add("seat");

        if (occupiedSeats.includes(i)) {
            seat.classList.add("occupied");
            seat.disabled = true;
        } else {
            seat.addEventListener("click", function() {
                toggleSeat(i, seat);
            });
        }

        seatContainer.appendChild(seat);
    }
}

// SELECT OR DESELECT SEAT
function toggleSeat(number, element) {

    if (selectedSeats.includes(number)) {

        selectedSeats = selectedSeats.filter(
            seat => seat !== number
        );

        element.classList.remove("selected");

    } else {

        selectedSeats.push(number);
        element.classList.add("selected");
    }

    updateTotal();
}

// UPDATE TOTAL PRICE
function updateTotal() {

    document.getElementById("selected-count").innerText =
        selectedSeats.length;

    document.getElementById("total").innerText =
        selectedSeats.length * ticketPrice;
}

// SELECT MOVIE
function selectMovie(movieName) {

    document.getElementById("movie").value = movieName;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// CONFIRM BOOKING
function confirmBooking() {

    const movie = document.getElementById("movie").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const name = document.getElementById("customer-name").value.trim();

    const message = document.getElementById("confirmation-message");

    if (!movie || !date || !time || !name || selectedSeats.length === 0) {

        message.style.color = "#ff5966";

        message.innerText =
            "Please select a movie, date, time, seats and enter your name.";

        return;
    }

    const today = new Date();
    const todayString =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    if (date < todayString) {

        message.style.color = "#ff5966";
        message.innerText = "Please select today or a future date.";

        return;
    }

    const bookedSeats = [...selectedSeats].sort((a, b) => a - b);

    message.style.color = "#45d69a";

    message.innerHTML =
        "<h3>Booking Confirmed!</h3>" +
        "<p>Thank you, " + escapeHTML(name) + "!</p>" +
        "<p>Movie: " + escapeHTML(movie) + "</p>" +
        "<p>Date: " + escapeHTML(date) + "</p>" +
        "<p>Showtime: " + escapeHTML(time) + "</p>" +
        "<p>Seats: " + bookedSeats.join(", ") + "</p>" +
        "<p>Total: ₹" + (bookedSeats.length * ticketPrice) + "</p>";

    bookedSeats.forEach(seat => occupiedSeats.push(seat));

    selectedSeats = [];

    createSeats();
    updateTotal();
}

// SAFE TEXT DISPLAY
function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function(character) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];

    });
}

// SET MINIMUM DATE
const dateInput = document.getElementById("date");

const today = new Date();

dateInput.min =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

// START SEAT DISPLAY
createSeats();
updateTotal();
s