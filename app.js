const professionals = [
  { id: 1, name: "Hana Tesfaye", title: "Full-stack Web Developer", city: "Addis Ababa", rating: 4.9, rate: 850, jobs: 84, category: "Tech & Web", skills: ["React","Node.js","API"], available: true, initials: "HT" },
  { id: 2, name: "Dawit Bekele", title: "Licensed Electrician", city: "Addis Ababa", rating: 4.8, rate: 550, jobs: 126, category: "Home & Electrical", skills: ["Wiring","Solar","Repairs"], available: true, initials: "DB" },
  { id: 3, name: "Marta Alemu", title: "Brand and Graphic Designer", city: "Bahir Dar", rating: 5.0, rate: 700, jobs: 92, category: "Design & Media", skills: ["Branding","Illustration","Figma"], available: true, initials: "MA" },
  { id: 4, name: "Yonas Girma", title: "Plumber & Pipe Fitter", city: "Hawassa", rating: 4.7, rate: 500, jobs: 78, category: "Plumbing", skills: ["Piping","Leak repair","Drainage"], available: false, initials: "YG" },
  { id: 5, name: "Samuel Tadesse", title: "Mathematics Tutor", city: "Gondar", rating: 4.9, rate: 400, jobs: 64, category: "Tutoring", skills: ["Algebra","Calculus","Exam prep"], available: true, initials: "ST" },
  { id: 6, name: "Selamawit Hailu", title: "IT & Computer Technician", city: "Mekelle", rating: 4.8, rate: 600, jobs: 109, category: "Tech & Web", skills: ["Hardware","Networking","Repair"], available: true, initials: "SH" },
  { id: 7, name: "Abel Fikru", title: "Frontend Developer", city: "Adama", rating: 4.8, rate: 750, jobs: 71, category: "Tech & Web", skills: ["JavaScript","CSS","React"], available: true, initials: "AF" },
  { id: 8, name: "Rahel Worku", title: "Photographer & Editor", city: "Dire Dawa", rating: 4.9, rate: 900, jobs: 138, category: "Design & Media", skills: ["Photography","Video","Editing"], available: false, initials: "RW" },
  { id: 9, name: "Kebede Abebe", title: "Home Appliance Technician", city: "Bahir Dar", rating: 4.6, rate: 650, jobs: 88, category: "Home & Electrical", skills: ["Appliances","Washing machines","Repair"], available: true, initials: "KA" },
  { id: 10, name: "Liya Mengistu", title: "English & Amharic Tutor", city: "Addis Ababa", rating: 4.9, rate: 450, jobs: 97, category: "Tutoring", skills: ["English","Amharic","Speaking"], available: true, initials: "LM" },
  { id: 11, name: "Fitsum Yohannes", title: "Residential Plumber", city: "Mekelle", rating: 4.7, rate: 480, jobs: 68, category: "Plumbing", skills: ["Bathrooms","Pipes","Maintenance"], available: true, initials: "FY" },
  { id: 12, name: "Meron Sisay", title: "Web & Brand Designer", city: "Hawassa", rating: 4.8, rate: 800, jobs: 115, category: "Design & Media", skills: ["UX/UI","Branding","Web"], available: true, initials: "MS" }
];

const equipment = [
  { id: 1, name: "Toyota Hilux", category: "Vehicles", owner: "Dawit Haile", location: "Addis Ababa", price: 3500, duration: "Per day", initial: "TH" },
  { id: 2, name: "Concrete Mixer", category: "Construction", owner: "Alemayehu Works", location: "Adama", price: 1200, duration: "Per day", initial: "CM" },
  { id: 3, name: "Canon Camera Kit", category: "Electronics", owner: "Rahel Studio", location: "Dire Dawa", price: 1800, duration: "Per day", initial: "CK" },
  { id: 4, name: "Event Tent - 20m", category: "Events", owner: "Meklit Events", location: "Bahir Dar", price: 6500, duration: "Per week", initial: "ET" }
];

const requestsKey = "agerlink_requests";
const getRequests = () => JSON.parse(localStorage.getItem(requestsKey) || "[]");
const saveRequests = requests => localStorage.setItem(requestsKey, JSON.stringify(requests));

function renderProfessionals() {
  const keyword = document.querySelector("#keywordSearch").value.trim().toLowerCase();
  const city = document.querySelector("#cityFilter").value;
  const category = document.querySelector("#categoryFilter").value;
  const available = document.querySelector("#availableOnly").checked;
  const sort = document.querySelector("#sortFilter").value;
  let filtered = professionals.filter(pro => {
    const haystack = `${pro.name} ${pro.title} ${pro.skills.join(" ")}`.toLowerCase();
    return (!keyword || haystack.includes(keyword)) &&
      (!city || pro.city === city) &&
      (!category || pro.category === category) &&
      (!available || pro.available);
  });
  if (sort === "rating") filtered.sort((a,b) => b.rating-a.rating);
  if (sort === "lowest") filtered.sort((a,b) => a.rate-b.rate);
  if (sort === "highest") filtered.sort((a,b) => b.rate-a.rate);
  if (sort === "jobs") filtered.sort((a,b) => b.jobs-a.jobs);

  document.querySelector("#resultCount").textContent = `${filtered.length} talented pro${filtered.length === 1 ? "" : "s"} near you.`;
  document.querySelector("#professionalsGrid").innerHTML = filtered.map(pro => `
    <article class="pro-card">
      <div class="pro-card-top">
        <div class="pro-avatar">${pro.initials}</div>
        <span class="availability ${pro.available ? "" : "busy"}">${pro.available ? "Available" : "On a job"}</span>
      </div>
      <h3>${pro.name}<span class="verified" title="Verified">✓</span></h3>
      <div class="profession">${pro.title}</div>
      <div class="pro-meta"><span>⌖ ${pro.city}</span><span class="rating"><span>★</span> ${pro.rating.toFixed(1)}</span></div>
      <div class="skills">${pro.skills.map(skill => `<span class="skill">${skill}</span>`).join("")}</div>
      <div class="card-bottom">
        <div class="rate"><strong>${pro.rate} ETB</strong><small>per hour · ${pro.jobs} jobs</small></div>
        <button class="view-profile" data-pro="${pro.id}">View Profile</button>
      </div>
    </article>
  `).join("") || `<div class="empty-state">No professionals match those filters.</div>`;
}

function renderEquipment() {
  const keyword = document.querySelector("#equipmentSearch").value.trim().toLowerCase();
  const category = document.querySelector("#equipmentCategory").value;
  const sort = document.querySelector("#equipmentSort").value;
  let filtered = equipment.filter(item =>
    (!keyword || `${item.name} ${item.owner} ${item.location}`.toLowerCase().includes(keyword)) &&
    (!category || item.category === category)
  );
  if (sort === "lowest") filtered.sort((a,b) => a.price-b.price);
  if (sort === "highest") filtered.sort((a,b) => b.price-a.price);
  document.querySelector("#equipmentGrid").innerHTML = filtered.map(item => `
    <article class="equipment-card">
      <div class="equipment-image">${item.initial}</div>
      <div class="equipment-body">
        <span class="equipment-category">${item.category}</span>
        <h3>${item.name}</h3>
        <div class="equipment-owner">${item.owner} · ⌖ ${item.location}</div>
        <div class="equipment-details">
          <div><strong>${item.price.toLocaleString()} ETB</strong><small>${item.duration}</small></div>
          <button data-equipment="${item.id}">Rent Now</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openProfile(proId) {
  const pro = professionals.find(item => item.id === Number(proId));
  document.querySelector("#profileContent").innerHTML = `
    <div class="profile-header"><div class="profile-avatar">${pro.initials}</div></div>
    <div class="profile-body">
      <h2>${pro.name} <span class="verified">✓</span></h2>
      <div class="profile-location">${pro.title} · ⌖ ${pro.city}</div>
      <div class="profile-stats">
        <div><strong>${pro.rating.toFixed(1)} ★</strong><small>Client rating</small></div>
        <div><strong>${pro.jobs}</strong><small>Jobs completed</small></div>
        <div><strong>${pro.available ? "Now" : "Later"}</strong><small>Availability</small></div>
      </div>
      <div class="skills">${pro.skills.map(skill => `<span class="skill">${skill}</span>`).join("")}</div>
      <p class="profile-description">${pro.name} is a trusted local professional offering ${pro.title.toLowerCase()} services across ${pro.city}. Known for clear communication, reliable delivery, and quality work for local clients.</p>
      <div class="booking-box">
        <h3>Request this service</h3>
        <div class="hours-row">
          <label>Working hours<input id="bookingHours" type="number" min="1" value="1"></label>
          <label>Required date<input id="bookingDate" type="date"></label>
        </div>
        <div class="booking-total"><span>Estimated total</span><strong id="bookingTotal">${pro.rate} ETB</strong></div>
        <button class="primary-button" id="submitRequest">Request Service</button>
      </div>
    </div>
  `;
  document.querySelector("#profilePanel").classList.add("open");
  document.querySelector("#profilePanel").setAttribute("aria-hidden","false");
  document.querySelector("#overlay").hidden = false;
  document.querySelector("#bookingHours").addEventListener("input", event => {
    const hours = Math.max(1, Number(event.target.value) || 1);
    document.querySelector("#bookingTotal").textContent = `${(hours * pro.rate).toLocaleString()} ETB`;
  });
  document.querySelector("#submitRequest").addEventListener("click", () => {
    const hours = Math.max(1, Number(document.querySelector("#bookingHours").value) || 1);
    const date = document.querySelector("#bookingDate").value;
    const requests = getRequests();
    requests.unshift({ id: Date.now(), type: "Service", name: pro.name, detail: `${hours} hour${hours > 1 ? "s" : ""}${date ? ` · ${date}` : ""}`, status: "Pending", total: hours * pro.rate });
    saveRequests(requests);
    updateRequestCount();
    closeProfile();
    showToast("Service request sent");
  });
}

function closeProfile() {
  document.querySelector("#profilePanel").classList.remove("open");
  document.querySelector("#profilePanel").setAttribute("aria-hidden","true");
  document.querySelector("#overlay").hidden = true;
}

function openEquipment(itemId) {
  const item = equipment.find(entry => entry.id === Number(itemId));
  document.querySelector("#profileContent").innerHTML = `
    <div class="profile-header equipment-profile-header"><div class="equipment-big-icon">${item.initial}</div></div>
    <div class="profile-body">
      <p class="equipment-category">${item.category}</p>
      <h2>${item.name}</h2>
      <div class="profile-location">Owner: ${item.owner} · Verified Owner · ⌖ ${item.location}</div>
      <div class="profile-stats">
        <div><strong>${item.price.toLocaleString()} ETB</strong><small>${item.duration}</small></div>
        <div><strong>Excellent</strong><small>Condition</small></div>
        <div><strong>Available</strong><small>Now</small></div>
      </div>
      <p class="profile-description">${item.name} is available for rental in ${item.location}. It is maintained by a verified local owner and can be booked for the dates you need.</p>
      <div class="booking-box">
        <h3>Request this equipment</h3>
        <div class="hours-row">
          <label>Start date<input id="rentalStart" type="date"></label>
          <label>Return date<input id="rentalEnd" type="date"></label>
        </div>
        <div class="hours-row rental-options">
          <label>Quantity<input id="rentalQuantity" type="number" min="1" value="1"></label>
          <label>Duration<select id="rentalUnit"><option>Day</option><option>Week</option><option>Month</option></select></label>
        </div>
        <div class="booking-total"><span>Estimated total</span><strong id="rentalTotal">${item.price.toLocaleString()} ETB</strong></div>
        <button class="primary-button" id="submitRental">Send Rental Request</button>
      </div>
    </div>
  `;
  document.querySelector("#profilePanel").classList.add("open");
  document.querySelector("#profilePanel").setAttribute("aria-hidden","false");
  document.querySelector("#overlay").hidden = false;

  const calculate = () => {
    const quantity = Math.max(1, Number(document.querySelector("#rentalQuantity").value) || 1);
    const unit = document.querySelector("#rentalUnit").value;
    const multiplier = unit === "Week" ? 7 : unit === "Month" ? 30 : 1;
    let period = 1;
    const start = document.querySelector("#rentalStart").value;
    const end = document.querySelector("#rentalEnd").value;
    if (start && end) {
      const days = (new Date(end) - new Date(start)) / 86400000;
      if (days > 0) period = unit === "Week" ? Math.ceil(days / 7) : unit === "Month" ? Math.ceil(days / 30) : days;
    }
    const total = item.price * quantity * period * (item.duration === "Per day" ? 1 : 1);
    document.querySelector("#rentalTotal").textContent = `${total.toLocaleString()} ETB`;
  };
  ["rentalQuantity","rentalUnit","rentalStart","rentalEnd"].forEach(id =>
    document.querySelector(`#${id}`).addEventListener("input", calculate)
  );
  document.querySelector("#submitRental").addEventListener("click", () => {
    const quantity = Math.max(1, Number(document.querySelector("#rentalQuantity").value) || 1);
    const start = document.querySelector("#rentalStart").value;
    const end = document.querySelector("#rentalEnd").value;
    const totalText = document.querySelector("#rentalTotal").textContent;
    const total = Number(totalText.replace(/[^0-9]/g,"")) || item.price;
    const requests = getRequests();
    requests.unshift({
      id: Date.now(),
      type: "Rental",
      name: item.name,
      detail: `Owner: ${item.owner}${start && end ? ` · ${start} to ${end}` : ""} · Qty ${quantity}`,
      status: "Pending",
      total
    });
    saveRequests(requests);
    updateRequestCount();
    closeProfile();
    showToast("Equipment rental request sent");
  });
}

function updateRequestCount() {
  document.querySelector("#requestCount").textContent = getRequests().length;
  renderRequests();
}

function renderRequests() {
  const requests = getRequests();
  document.querySelector("#requestsList").innerHTML = requests.length ? requests.map((request, index) => `
    <div class="request-item">
      <div><h3>${request.name}</h3><p>${request.type} · ${request.detail} · ${request.total.toLocaleString()} ETB</p></div>
      <span class="request-status">${request.status}</span>
      <button class="view-profile" data-delete-request="${index}" title="Delete request">×</button>
    </div>
  `).join("") : `<div class="empty-state"><strong>No requests yet</strong><p>Find a professional or rent equipment to get started.</p></div>`;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll("#keywordSearch,#cityFilter,#categoryFilter,#availableOnly,#sortFilter").forEach(control => {
  control.addEventListener(control.tagName === "INPUT" || control.type === "search" ? "input" : "change", renderProfessionals);
});
document.querySelectorAll("#equipmentSearch,#equipmentCategory,#equipmentSort").forEach(control => {
  control.addEventListener(control.tagName === "INPUT" ? "input" : "change", renderEquipment);
});
document.querySelector("#professionalsGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-pro]");
  if (button) openProfile(button.dataset.pro);
});
document.querySelector("#equipmentGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-equipment]");
  if (button) openEquipment(button.dataset.equipment);
});
document.querySelector("#requestsList").addEventListener("click", event => {
  const button = event.target.closest("[data-delete-request]");
  if (!button) return;
  const requests = getRequests();
  requests.splice(Number(button.dataset.deleteRequest),1);
  saveRequests(requests);
  updateRequestCount();
});

document.querySelector("#closeProfile").addEventListener("click", closeProfile);
document.querySelector("#overlay").addEventListener("click", closeProfile);

const joinModal = document.querySelector("#joinModal");
function openJoinModal(type = "pro") {
  document.querySelector("#modalTitle").textContent = type === "equipment" ? "List Your Equipment" : "Join as a Pro";
  document.querySelector("#categoryField").style.display = type === "equipment" ? "none" : "";
  const form = document.querySelector("#joinForm");
  let ownerFields = document.querySelector("#ownerFields");
  if (type === "equipment" && !ownerFields) {
    const fields = document.createElement("div");
    fields.id = "ownerFields";
    fields.className = "owner-fields full";
    fields.innerHTML = `
      <label>Equipment Name<input name="equipmentName" required></label>
      <label>Category<select name="equipmentCategory"><option>Vehicles</option><option>Construction</option><option>Electronics</option><option>Home &amp; Furniture</option><option>Events</option></select></label>
      <label>Rental Price (ETB)<input name="rentalPrice" type="number" min="1" required></label>
      <label>Rental Duration<select name="rentalDuration"><option>Per Day</option><option>Per Week</option><option>Per Month</option><option>Per Year</option></select></label>
      <label class="full">Equipment Description<textarea name="equipmentDescription" rows="3"></textarea></label>
    `;
    form.insertBefore(fields, form.querySelector(".form-actions"));
  }
  if (ownerFields) ownerFields.style.display = type === "equipment" ? "grid" : "none";
  joinModal.showModal();
}
document.querySelector("#joinPro").addEventListener("click", () => openJoinModal("pro"));
document.querySelector("#ctaJoinPro").addEventListener("click", () => openJoinModal("pro"));
document.querySelector("#footerJoin").addEventListener("click", () => openJoinModal("pro"));
document.querySelectorAll("#listEquipment,#footerList").forEach(button => button.addEventListener("click", () => openJoinModal("equipment")));
document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", () => joinModal.close()));
document.querySelector("#joinForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const title = document.querySelector("#modalTitle").textContent;
  if (title === "Join as a Pro") {
    const firstName = data.get("firstName");
    const lastName = data.get("lastName");
    const skills = String(data.get("skills") || "")
      .split(",")
      .map(skill => skill.trim())
      .filter(Boolean)
      .slice(0, 3);
    professionals.push({
      id: Date.now(),
      name: `${firstName} ${lastName}`,
      title: data.get("category"),
      city: data.get("city"),
      rating: 5,
      rate: 500,
      jobs: 0,
      category: data.get("category"),
      skills: skills.length ? skills : ["New professional"],
      available: true,
      initials: `${String(firstName)[0] || ""}${String(lastName)[0] || ""}`.toUpperCase()
    });
    renderProfessionals();
  } else {
    const name = data.get("equipmentName");
    if (name) {
      const initial = String(name).split(" ").map(word => word[0]).join("").slice(0, 2).toUpperCase();
      equipment.push({
        id: Date.now(),
        name,
        category: data.get("equipmentCategory"),
        owner: `${data.get("firstName")} ${data.get("lastName")}`,
        location: data.get("city"),
        price: Number(data.get("rentalPrice")) || 0,
        duration: String(data.get("rentalDuration")).replace("Per ", "Per "),
        initial
      });
      renderEquipment();
    }
  }
  joinModal.close();
  showToast(title === "List Your Equipment"
    ? "Equipment listing saved"
    : "Professional account created");
  form.reset();
});

const requestsModal = document.querySelector("#requestsModal");
document.querySelector("#openRequests").addEventListener("click", () => {
  renderRequests();
  requestsModal.showModal();
});
document.querySelectorAll("[data-close-requests]").forEach(button =>
  button.addEventListener("click", () => requestsModal.close())
);

const menuToggle = document.querySelector("#menuToggle");
menuToggle.addEventListener("click", () => {
  const open = document.querySelector("#navLinks").classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#navLinks a").forEach(link =>
  link.addEventListener("click", () => document.querySelector("#navLinks").classList.remove("open"))
);

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#keywordSearch").focus();
  }
});

document.querySelector("#languageSelect").addEventListener("change", event => {
  const names = { en: "English", am: "Amharic", ti: "Tigrigna", om: "Afaan Oromo" };
  showToast(`Language set to ${names[event.target.value]}`);
});

const authModal = document.querySelector("#authModal");
const dashboardModal = document.querySelector("#dashboardModal");
document.querySelector("#loginButton").addEventListener("click", () => authModal.showModal());
document.querySelector("#mobileLogin").addEventListener("click", () => {
  document.querySelector("#navLinks").classList.remove("open");
  authModal.showModal();
});
document.querySelectorAll("[data-close-auth]").forEach(button =>
  button.addEventListener("click", () => authModal.close())
);
document.querySelectorAll("[data-close-dashboard]").forEach(button =>
  button.addEventListener("click", () => dashboardModal.close())
);
document.querySelector("#forgotPassword").addEventListener("click", () =>
  showToast("Password reset instructions will be sent to your email")
);

function openDashboard(role) {
  const dashboards = {
    customer: {
      title: "Customer / Renter Dashboard",
      stats: [["My requests", getRequests().length], ["Pending", getRequests().filter(r => r.status === "Pending").length], ["Saved items", "4"], ["Active rentals", "1"]],
      actions: [["My rental requests","Track and manage rentals"],["Saved equipment","View your favourites"],["Rental history","Review previous rentals"],["Messages","Contact owners"],["Extend rental","Request a later return"],["Cancelled requests","Review cancelled bookings"]]
    },
    professional: {
      title: "Professional Dashboard",
      stats: [["Service requests", getRequests().length], ["Active jobs", "3"], ["Completed", "84"], ["Rating", "4.9"]],
      actions: [["My profile","Edit skills and availability"],["Incoming requests","Accept or reject requests"],["My services","Manage offered services"],["Messages","Talk with customers"],["Reviews","Read client feedback"],["Earnings","View completed payments"]]
    },
    owner: {
      title: "Equipment Owner Dashboard",
      stats: [["Listings", "4"], ["Available", "3"], ["Pending requests", "2"], ["Earnings", "18,500 ETB"]],
      actions: [["Add equipment","Publish a rental listing"],["Manage listings","Edit price and availability"],["Rental requests","Accept or reject requests"],["Messages","Talk with renters"],["Rental history","Review all transactions"],["Earnings","Track rental income"]]
    },
    admin: {
      title: "Administrator Dashboard",
      stats: [["Users", "248"], ["Professionals", "36"], ["Listings", "74"], ["Pending verification", "9"]],
      actions: [["User management","Activate or deactivate accounts"],["Professional approvals","Verify applications"],["Equipment approvals","Approve listings"],["Requests","Monitor services and rentals"],["Complaints","Review reported issues"],["Platform reports","View platform activity"]]
    }
  };
  const dashboard = dashboards[role];
  document.querySelector("#dashboardTitle").textContent = dashboard.title;
  document.querySelector("#dashboardContent").innerHTML = `
    <div class="dashboard-stats">${dashboard.stats.map(([label,value]) =>
      `<div class="dashboard-stat"><strong>${value}</strong><span>${label}</span></div>`
    ).join("")}</div>
    <div class="dashboard-actions">${dashboard.actions.map(([title,detail]) =>
      `<button class="dashboard-action"><strong>${title}</strong><span>${detail}</span></button>`
    ).join("")}</div>
  `;
  dashboardModal.showModal();
  document.querySelectorAll(".dashboard-action").forEach(button =>
    button.addEventListener("click", () => showToast(`${button.querySelector("strong").textContent} opened`))
  );
}

document.querySelector("#loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const role = document.querySelector("#loginRole").value;
  authModal.close();
  openDashboard(role);
  showToast("Signed in successfully");
});

renderProfessionals();
renderEquipment();
updateRequestCount();
