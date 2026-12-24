const API_BASE = "https://dummyjson.com/users";
const LIMIT = 10;

// State
let currentPage = 1;
let totalApiUsers = 0;
let pageUsers = [];      // Users fetched for the current API page (limit=10, skip=...)
let allUsersCache = [];  // Full dataset cache used for accurate stats & department dropdown

// DOM Elements
const usersContainer = document.getElementById("usersContainer");
const statusMessage = document.getElementById("statusMessage");

const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortSelect = document.getElementById("sortSelect");
const refreshBtn = document.getElementById("refreshBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

const totalCountEl = document.getElementById("totalCount");
const maleCountEl = document.getElementById("maleCount");
const femaleCountEl = document.getElementById("femaleCount");
const showingCountEl = document.getElementById("showingCount");
const departmentStatsEl = document.getElementById("departmentStats");

const userModal = document.getElementById("userModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

// Show loading or error status
function showStatus(message, type = "loading") {
  statusMessage.textContent = message;
  statusMessage.className = `status-box ${type === "error" ? "status-error" : "status-loading"}`;
}

function hideStatus() {
  statusMessage.classList.add("hidden");
}

// Fetch summary stats & department list (once on load and on Refresh)
async function fetchAllUsersSummary() {
  try {
    const response = await fetch(`${API_BASE}?limit=0`);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const data = await response.json();
    allUsersCache = data.users || [];
    totalApiUsers = data.total ?? allUsersCache.length;

    updateSummaryStats(allUsersCache);
    populateDepartmentDropdown(allUsersCache);
  } catch (error) {
    console.error("Summary fetch failed:", error);
  }
}

// Fetch paginated users from DummyJSON API
async function fetchUsersByPage(page) {
  const skip = (page - 1) * LIMIT;
  usersContainer.innerHTML = "";
  showStatus("Loading users, please wait...", "loading");

  try {
    const response = await fetch(`${API_BASE}?limit=${LIMIT}&skip=${skip}`);
    if (!response.ok) {
      throw new Error(`Failed to load users (HTTP ${response.status})`);
    }

    const data = await response.json();
    pageUsers = data.users || [];
    totalApiUsers = data.total ?? totalApiUsers;

    hideStatus();
    applyFiltersAndRender();
    updatePaginationControls();
  } catch (error) {
    console.error("API Error:", error);
    usersContainer.innerHTML = "";
    showStatus(`Unable to fetch users: ${error.message}. Please try again later.`, "error");
    showingCountEl.textContent = "0";
  }
}

// Update total, gender-wise, and department-wise counts
function updateSummaryStats(users) {
  totalCountEl.textContent = users.length;

  let maleCount = 0;
  let femaleCount = 0;
  const deptCounts = {};

  users.forEach((user) => {
    const gender = (user.gender || "").toLowerCase();
    if (gender === "male") maleCount++;
    if (gender === "female") femaleCount++;

    const dept = user.company?.department || "Other";
    deptCounts[dept] = (deptCounts[dept] || 0) + 1;
  });

  maleCountEl.textContent = maleCount;
  femaleCountEl.textContent = femaleCount;

  departmentStatsEl.innerHTML = "";
  Object.entries(deptCounts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([dept, count]) => {
      const chip = document.createElement("span");
      chip.className = "dept-chip";
      chip.textContent = `${dept}: ${count}`;
      departmentStatsEl.appendChild(chip);
    });
}

// Populate department dropdown dynamically
function populateDepartmentDropdown(users) {
  const currentSelected = departmentFilter.value;
  const departments = Array.from(
    new Set(users.map((u) => u.company?.department).filter(Boolean))
  ).sort();

  departmentFilter.innerHTML = '<option value="all">All Departments</option>';
  departments.forEach((dept) => {
    const option = document.createElement("option");
    option.value = dept;
    option.textContent = dept;
    departmentFilter.appendChild(option);
  });

  if (departments.includes(currentSelected)) {
    departmentFilter.value = currentSelected;
  }
}

// Filter, search, sort, and render cards
function applyFiltersAndRender() {
  const query = searchInput.value.trim().toLowerCase();
  const genderVal = genderFilter.value;
  const ageVal = ageFilter.value;
  const deptVal = departmentFilter.value;
  const sortVal = sortSelect.value;

  const isFilteringOrSearching =
    query !== "" || genderVal !== "all" || ageVal !== "all" || deptVal !== "all";

  // Search/filter across all loaded users if active; otherwise show current API page
  let workingList = isFilteringOrSearching && allUsersCache.length > 0
    ? [...allUsersCache]
    : [...pageUsers];

  // Search by first or last name
  if (query) {
    workingList = workingList.filter((user) => {
      const first = (user.firstName || "").toLowerCase();
      const last = (user.lastName || "").toLowerCase();
      return first.includes(query) || last.includes(query);
    });
  }

  // Filter by gender
  if (genderVal !== "all") {
    workingList = workingList.filter(
      (user) => (user.gender || "").toLowerCase() === genderVal
    );
  }

  // Filter by age
  if (ageVal === "above30") {
    workingList = workingList.filter((user) => user.age > 30);
  } else if (ageVal === "below30") {
    workingList = workingList.filter((user) => user.age < 30);
  }

  // Filter by department
  if (deptVal !== "all") {
    workingList = workingList.filter(
      (user) => (user.company?.department || "") === deptVal
    );
  }

  // Sort
  if (sortVal === "name-asc") {
    workingList.sort((a, b) => a.firstName.localeCompare(b.firstName));
  } else if (sortVal === "name-desc") {
    workingList.sort((a, b) => b.firstName.localeCompare(a.firstName));
  } else if (sortVal === "age-asc") {
    workingList.sort((a, b) => a.age - b.age);
  } else if (sortVal === "age-desc") {
    workingList.sort((a, b) => b.age - a.age);
  } else {
    workingList.sort((a, b) => a.id - b.id);
  }

  renderUserCards(workingList);
  showingCountEl.textContent = String(workingList.length);
}

// Create DOM cards using document.createElement()
function renderUserCards(users) {
  usersContainer.innerHTML = "";

  if (users.length === 0) {
    showStatus("No matching users found.", "error");
    return;
  }

  hideStatus();

  users.forEach((user) => {
    const card = document.createElement("article");
    card.className = "user-card";

    // Card header (avatar + name + ID)
    const header = document.createElement("div");
    header.className = "card-header";

    const img = document.createElement("img");
    img.className = "avatar";
    img.src = user.image;
    img.alt = `${user.firstName} ${user.lastName}`;
    img.loading = "lazy";

    const titleWrap = document.createElement("div");
    titleWrap.className = "user-title";

    const nameEl = document.createElement("h3");
    nameEl.textContent = `${user.firstName} ${user.lastName}`;

    const idEl = document.createElement("span");
    idEl.className = "user-id";
    idEl.textContent = `User ID: #${user.id}`;

    titleWrap.appendChild(nameEl);
    titleWrap.appendChild(idEl);
    header.appendChild(img);
    header.appendChild(titleWrap);

    // Badges
    const badges = document.createElement("div");
    badges.className = "badge-row";

    const ageBadge = document.createElement("span");
    ageBadge.className = "badge";
    ageBadge.textContent = `Age: ${user.age}`;

    const genderBadge = document.createElement("span");
    genderBadge.className = "badge";
    genderBadge.textContent = user.gender;

    const deptBadge = document.createElement("span");
    deptBadge.className = "badge";
    deptBadge.textContent = user.company?.department || "N/A";

    badges.appendChild(ageBadge);
    badges.appendChild(genderBadge);
    badges.appendChild(deptBadge);

    // Details
    const details = document.createElement("div");
    details.className = "card-details";

    const addressText = user.address
      ? `${user.address.address}, ${user.address.city}, ${user.address.state}`
      : "N/A";

    details.innerHTML = `
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Address:</strong> ${addressText}</p>
      <p><strong>Company:</strong> ${user.company?.name || "N/A"}</p>
    `;

    // Footer (Bonus: View Details button)
    const footer = document.createElement("div");
    footer.className = "card-footer";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-primary";
    viewBtn.textContent = "View Details";
    viewBtn.addEventListener("click", () => openUserModal(user));

    footer.appendChild(viewBtn);

    card.appendChild(header);
    card.appendChild(badges);
    card.appendChild(details);
    card.appendChild(footer);

    usersContainer.appendChild(card);
  });
}

// Pagination button state
function updatePaginationControls() {
  const totalPages = Math.max(1, Math.ceil(totalApiUsers / LIMIT));
  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;
}

// Bonus: Open modal with complete user info
function openUserModal(user) {
  const fullAddress = user.address
    ? `${user.address.address}, ${user.address.city}, ${user.address.state} ${user.address.postalCode}, ${user.address.country}`
    : "N/A";

  modalBody.innerHTML = `
    <div class="modal-header">
      <img src="${user.image}" alt="${user.firstName} ${user.lastName}" class="modal-avatar" />
      <div>
        <h2 id="modalTitle">${user.firstName} ${user.lastName}</h2>
        <p class="subtitle">ID: #${user.id} | ${user.username || ""}</p>
      </div>
    </div>
    <div class="modal-grid">
      <div class="modal-item"><span>Age</span>${user.age}</div>
      <div class="modal-item"><span>Gender</span>${user.gender}</div>
      <div class="modal-item"><span>Email</span>${user.email}</div>
      <div class="modal-item"><span>Phone</span>${user.phone}</div>
      <div class="modal-item"><span>Birth Date</span>${user.birthDate || "N/A"}</div>
      <div class="modal-item"><span>Blood Group</span>${user.bloodGroup || "N/A"}</div>
      <div class="modal-item"><span>Company</span>${user.company?.name || "N/A"}</div>
      <div class="modal-item"><span>Department</span>${user.company?.department || "N/A"}</div>
      <div class="modal-item full-width"><span>Job Title</span>${user.company?.title || "N/A"}</div>
      <div class="modal-item full-width"><span>University</span>${user.university || "N/A"}</div>
      <div class="modal-item full-width"><span>Address</span>${fullAddress}</div>
    </div>
  `;

  userModal.classList.remove("hidden");
}

function closeUserModal() {
  userModal.classList.add("hidden");
}

// Event Listeners
searchInput.addEventListener("input", applyFiltersAndRender);
genderFilter.addEventListener("change", applyFiltersAndRender);
ageFilter.addEventListener("change", applyFiltersAndRender);
departmentFilter.addEventListener("change", applyFiltersAndRender);
sortSelect.addEventListener("change", applyFiltersAndRender);

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    fetchUsersByPage(currentPage);
  }
});

nextBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(totalApiUsers / LIMIT);
  if (currentPage < totalPages) {
    currentPage++;
    fetchUsersByPage(currentPage);
  }
});

refreshBtn.addEventListener("click", async () => {
  searchInput.value = "";
  genderFilter.value = "all";
  ageFilter.value = "all";
  departmentFilter.value = "all";
  sortSelect.value = "default";
  currentPage = 1;
  await fetchAllUsersSummary();
  await fetchUsersByPage(currentPage);
});

closeModalBtn.addEventListener("click", closeUserModal);
userModal.addEventListener("click", (event) => {
  if (event.target === userModal) closeUserModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeUserModal();
});

// Initialize Dashboard
async function initDashboard() {
  await fetchAllUsersSummary();
  await fetchUsersByPage(currentPage);
}

initDashboard();