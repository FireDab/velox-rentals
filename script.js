
const cars = [
  {
    name: "Porsche 911 Carrera",
    category: "sport",
    type: "SPORTS CAR",
    price: 180,
    description: "Automatic · 2 Seats · Petrol",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"
  },
  {
    name: "Mercedes-Benz G63",
    category: "luxury",
    type: "LUXURY SUV",
    price: 250,
    description: "Automatic · 5 Seats · Petrol",
    image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=900"
  },
  {
    name: "BMW M4 Competition",
    category: "sport",
    type: "SPORTS CAR",
    price: 160,
    description: "Automatic · 4 Seats · Petrol",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900"
  },
  {
    name: "Range Rover Sport",
    category: "suv",
    type: "PREMIUM SUV",
    price: 190,
    description: "Automatic · 5 Seats · Diesel",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900"
  },
  {
    name: "Mercedes-Benz C-Class",
    category: "luxury",
    type: "LUXURY SEDAN",
    price: 110,
    description: "Automatic · 5 Seats · Petrol",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900"
  },
  {
    name: "Audi R8",
    category: "sport",
    type: "SUPERCAR",
    price: 300,
    description: "Automatic · 2 Seats · Petrol",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=900"
  }
];

const carGrid = document.getElementById("carGrid");
const modal = document.getElementById("bookingModal");
const selectedCar = document.getElementById("selectedCar");
const bookingForm = document.getElementById("bookingForm");

function displayCars(category = "all") {
  const filtered = category === "all"
    ? cars
    : cars.filter(car => car.category === category);

  carGrid.innerHTML = filtered.map((car, index) => `
    <article class="car-card">
      <div class="car-image"
        style="background-image:url('${car.image}')">
        <span class="car-tag">${car.type}</span>
      </div>
      <div class="car-info">
        <h3>${car.name}</h3>
        <p>${car.description}</p>
        <div class="car-bottom">
          <div class="price">$${car.price}<small> / day</small></div>
          <button class="book-button"
            data-car="${car.name}">
            Book now ↗
          </button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".book-button").forEach(button => {
    button.addEventListener("click", () => {
      openBooking(button.dataset.car);
    });
  });
}

function openBooking(carName) {
  selectedCar.textContent = carName;
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeBooking() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    displayCars(button.dataset.category);
  });
});

document.getElementById("closeModal")
  .addEventListener("click", closeBooking);

modal.addEventListener("click", event => {
  if (event.target === modal) closeBooking();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeBooking();
});

const dateInput = bookingForm.elements.date;
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  const formData = new FormData(bookingForm);

  const booking = {
    vehicle: selectedCar.textContent,
    name: formData.get("name"),
    email: formData.get("email"),
    date: formData.get("date"),
    duration: formData.get("duration")
  };

  alert(
    "Demo reservation request created!\n\n" +
    "Vehicle: " + booking.vehicle +
    "\nName: " + booking.name +
    "\nEmail: " + booking.email +
    "\nDate: " + booking.date +
    "\nDuration: " + booking.duration +
    "\n\nThis is a demonstration. No booking was sent."
  );

  bookingForm.reset();
  dateInput.min = localToday;
  closeBooking();
});

displayCars();
