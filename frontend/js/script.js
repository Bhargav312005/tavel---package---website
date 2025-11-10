
const packages = [
  {
    name: "Goa Getaway",
    city: "Goa",
    price: 15000,
    img: "images/goa.jpg",
    desc: "Golden beaches, vibrant nightlife, and Goan charm.",
    duration: "4 Days / 3 Nights",
    activities: "Baga Beach, Fort Aguada, Cruise on Mandovi River",
    stay: "3-Star Beach Resort in North Goa",
    inclusions: "Breakfast, Airport Transfers, Sightseeing Tour",
    from: "2025-11-01",
    to: "2025-11-30"
  },
  {
    name: "Paris Delight",
    city: "Paris",
    price: 120000,
    img: "images/paris.jpg",
    desc: "Romantic city of lights, culture, and fashion.",
    duration: "6 Days / 5 Nights",
    activities: "Eiffel Tower, Louvre Museum, Seine River Cruise",
    stay: "4-Star Hotel near Champs-Élysées",
    inclusions: "Breakfast, Guided City Tour, Museum Pass",
    from: "2025-12-01",
    to: "2025-12-25"
  },
  {
    name: "Maldives Escape",
    city: "Maldives",
    price: 90000,
    img: "images/maldives.jpg",
    desc: "White sands, blue lagoons, and overwater villas.",
    duration: "5 Days / 4 Nights",
    activities: "Snorkeling, Island Hopping, Spa Session",
    stay: "Luxury Water Villa Resort in Male Atoll",
    inclusions: "All Meals, Speedboat Transfers, Candlelight Dinner",
    from: "2025-11-15",
    to: "2025-12-20"
  },
  {
    name: "Dubai Luxury Tour",
    city: "Dubai",
    price: 85000,
    img: "images/dubai.jpg",
    desc: "Skyscrapers, desert safaris, and luxury shopping.",
    duration: "5 Days / 4 Nights",
    activities: "Burj Khalifa, Desert Safari, Dhow Cruise Dinner",
    stay: "5-Star Hotel in Downtown Dubai",
    inclusions: "Breakfast, Visa Assistance, All Transfers",
    from: "2025-12-05",
    to: "2025-12-31"
  },
  {
    name: "Kashmir Paradise",
    city: "Kashmir",
    price: 60000,
    img: "images/kashmir.jpg",
    desc: "Heaven on Earth with snow peaks and Dal Lake.",
    duration: "7 Days / 6 Nights",
    activities: "Gulmarg, Pahalgam, Sonmarg, Shikara Ride",
    stay: "Luxury Houseboat & 4-Star Hotels",
    inclusions: "Breakfast, Transfers, Local Sightseeing",
    from: "2025-11-10",
    to: "2025-12-15"
  },
  {
    name: "Kerala Backwater Bliss",
    city: "Kerala",
    price: 40000,
    img: "images/kerala.jpg",
    desc: "Tranquil backwaters, palm-fringed beaches, and Ayurveda.",
    duration: "6 Days / 5 Nights",
    activities: "Munnar, Alleppey Houseboat, Kochi Fort",
    stay: "Houseboat & Resort Combo Stay",
    inclusions: "All Meals, Private Cab, Ayurvedic Massage",
    from: "2025-11-05",
    to: "2025-12-30"
  },
  {
    name: "Manali Adventure",
    city: "Manali",
    price: 28000,
    img: "images/manali.jpg",
    desc: "Adventure in the Himalayas with stunning views.",
    duration: "5 Days / 4 Nights",
    activities: "Solang Valley, Rohtang Pass, Hadimba Temple",
    stay: "Mountain View Resort",
    inclusions: "Breakfast, Cab Transfers, Adventure Sports",
    from: "2025-11-15",
    to: "2025-12-20"
  },
  {
    name: "Singapore Explorer",
    city: "Singapore",
    price: 95000,
    img: "images/singapore.jpg",
    desc: "A city of futuristic attractions and tropical nature.",
    duration: "5 Days / 4 Nights",
    activities: "Sentosa Island, Universal Studios, Gardens by the Bay",
    stay: "4-Star Hotel near Orchard Road",
    inclusions: "Breakfast, City Tour, Entry Tickets",
    from: "2025-11-25",
    to: "2025-12-25"
  },
  {
    name: "Bali Tropical Escape",
    city: "Bali",
    price: 110000,
    img: "images/bali.jpg",
    desc: "Island paradise of temples, beaches, and rice fields.",
    duration: "6 Days / 5 Nights",
    activities: "Tanah Lot Temple, Ubud, Bali Swing, Waterfalls",
    stay: "Luxury Beach Resort in Seminyak",
    inclusions: "Breakfast, Transfers, Guided Tours",
    from: "2025-11-20",
    to: "2025-12-31"
  },
  {
    name: "Shimla Snow Retreat",
    city: "Shimla",
    price: 25000,
    img: "images/shimla.jpg",
    desc: "Himalayan hill station famous for snow and pine forests.",
    duration: "4 Days / 3 Nights",
    activities: "Kufri, Mall Road, Jakhoo Temple",
    stay: "Deluxe Hill View Cottage",
    inclusions: "Breakfast, Volvo Bus, Sightseeing",
    from: "2025-11-05",
    to: "2025-12-10"
  }
];


function displayPackages(list) {
  const container = document.getElementById("packages-container");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `<p class="no-result">❌ No packages found for that city.</p>`;
    return;
  }

  list.forEach((pkg, index) => {
    const card = document.createElement("div");
    card.classList.add("package-card");
    card.innerHTML = `
      <img src="${pkg.img}" alt="${pkg.name}">
      <h3>${pkg.name}</h3>
      <p>${pkg.desc}</p>
      <strong>₹${pkg.price.toLocaleString()}</strong>
      <p>📍 ${pkg.city}</p>
      <button onclick="showDetails(${index})">View Details</button>
    `;
    container.appendChild(card);
  });
}


function searchPackages() {
  const city = document.getElementById("cityInput").value.trim().toLowerCase();
  const filtered = city
    ? packages.filter(pkg => pkg.city.toLowerCase().includes(city))
    : packages;
  displayPackages(filtered);
}


let selectedPackage = null;

function showDetails(index) {
  selectedPackage = packages[index];
  document.getElementById("detailsImg").src = selectedPackage.img;
  document.getElementById("detailsName").textContent = selectedPackage.name;
  document.getElementById("detailsDesc").textContent = selectedPackage.desc;
  document.getElementById("detailsDuration").textContent = selectedPackage.duration;
  document.getElementById("detailsActivities").textContent = selectedPackage.activities;
  document.getElementById("detailsStay").textContent = selectedPackage.stay;
  document.getElementById("detailsInclusions").textContent = selectedPackage.inclusions;
  document.getElementById("detailsDates").textContent = `${selectedPackage.from} to ${selectedPackage.to}`;
  document.getElementById("detailsPrice").textContent = selectedPackage.price.toLocaleString();

  document.getElementById("bookMsg").textContent = "";
  document.getElementById("bookingForm").reset();
  disableBookButton();
  document.getElementById("detailsModal").style.display = "block";
}

function closeModal() {
  document.getElementById("detailsModal").style.display = "none";
}

function disableBookButton() {
  const btn = document.getElementById("bookBtn");
  btn.disabled = true;
  btn.classList.remove("active");
}

function enableBookButton() {
  const btn = document.getElementById("bookBtn");
  btn.disabled = false;
  btn.classList.add("active");
}

const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("input", () => {
    const name = document.getElementById("bookName").value.trim();
    const people = document.getElementById("bookPeople").value.trim();

    if (name && people > 0) enableBookButton();
    else disableBookButton();
  });
}



async function confirmBooking() {
  const name = document.getElementById("bookName").value.trim();
  const people = document.getElementById("bookPeople").value.trim();

  if (!name || !people) return;

  const token = localStorage.getItem("token");
  const userEmail = localStorage.getItem("userEmail");
  const userName = localStorage.getItem("userName") || name;

  if (!token) {
    alert("You must login first");
    window.location.href = "login.html";
    return;
  }

 const booking = {
  package: selectedPackage.name,
  city: selectedPackage.city,
  travelers: people,
  price: selectedPackage.price,
  userEmail: userEmail,
  name: userName   
};




  try {
    const response = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify(booking)
    });

    if (response.ok) {
      localStorage.setItem("currentBooking", JSON.stringify(booking));
      window.location.href = "payment.html";
    } else {
      alert("Booking failed (maybe login expired). Login again.");
      window.location.href = "login.html";
    }
  } catch (error) {
    alert("Server error");
  }
}



window.onload = () => displayPackages(packages);
