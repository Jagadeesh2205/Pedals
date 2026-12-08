(() => {
  const config = window.PEDALS_CONFIG;
  if (!config) return;

  const state = { category: "all", period: "day", date: "", city: config.launchCity, selectedBike: null };
  const grid = document.querySelector("#bike-grid");
  const emptyState = document.querySelector("#empty-state");
  const dialog = document.querySelector("#booking-dialog");
  const form = document.querySelector("#booking-form");
  const feedback = document.querySelector("#form-feedback");
  const copyButton = document.querySelector("#copy-request");
  const copyField = document.querySelector("#request-copy");
  const today = new Date();
  const dateValue = (date) => {
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
    return localDate.toISOString().slice(0, 10);
  };
  const todayValue = dateValue(today);
  const searchDate = document.querySelector("#search-date");
  const bookingDate = document.querySelector("#booking-date");
  document.querySelector(".rate-note").textContent = config.rateNote;
  searchDate.min = todayValue;
  searchDate.value = todayValue;
  bookingDate.min = todayValue;
  state.date = todayValue;

  const money = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);

  const bikeArt = (bike) => `
    <svg viewBox="0 0 320 168" role="img" aria-label="Illustration of the ${bike.name} bicycle" xmlns="http://www.w3.org/2000/svg">
      <g fill="none" stroke="#173d31" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="76" cy="121" r="39" stroke-width="5"/><circle cx="248" cy="121" r="39" stroke-width="5"/>
        <path d="m76 121 48 0 31-53 93 53m-124 0-15-54-33 54m33-54h60l14-24" stroke="${bike.color}" stroke-width="8"/>
        <path d="M138 67h-23m101-23h22m-91 77 19 0"/>
      </g>
      <circle cx="124" cy="121" r="7" fill="${bike.color}"/><rect x="148" y="94" width="39" height="9" rx="4.5" fill="#173d31" transform="rotate(-14 148 94)"/>
      ${bike.category === "electric" ? '<rect x="158" y="97" width="22" height="6" rx="3" fill="#ffc45b" transform="rotate(-14 158 97)"/><path d="m216 79 8-10-2 9h8l-11 13 3-10-6-2Z" fill="#e0a334"/>' : ""}
      ${bike.category === "comfort" ? '<path d="M115 67c0-10 8-18 18-18h8" fill="none" stroke="#173d31" stroke-width="6" stroke-linecap="round"/>' : ""}
    </svg>`;

  const renderBikes = () => {
    const bikes = config.bikes.filter((bike) => state.category === "all" || bike.category === state.category);
    grid.innerHTML = bikes.map((bike, index) => {
      const comparisonPeriod = state.period === "day" ? "hour" : "day";
      const comparisonLabel = config.periods[comparisonPeriod].label;
      return `
        <article class="bike-card" style="--card-delay:${index * 70}ms">
          <div class="bike-art" style="--bike-color:${bike.color}">
            <span class="bike-category">${bike.categoryLabel}</span>
            <span class="bike-tag">${bike.tag}</span>
            ${bikeArt(bike)}
          </div>
          <div class="bike-card-body">
            <div class="bike-card-title"><div><p class="bike-kicker">${config.launchCity} · PEDALS fleet</p><h3>${bike.name}</h3></div><span class="bike-number">0${config.bikes.indexOf(bike) + 1}</span></div>
            <p class="bike-description">${bike.description}</p>
            <div class="bike-price-row"><p class="bike-price"><strong>${money(bike.rates[state.period])}</strong><span> / ${config.periods[state.period].label}</span></p><p class="bike-alt-price">${money(bike.rates[comparisonPeriod])} / ${comparisonLabel}</p></div>
            <button class="bike-book button button-dark" type="button" data-book-bike="${bike.id}">Choose this ride <span aria-hidden="true">↗</span></button>
          </div>
        </article>`;
    }).join("");
    emptyState.hidden = bikes.length > 0;
    document.querySelectorAll("[data-category]").forEach((button) => {
      const selected = button.dataset.category === state.category;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  };

  const setPeriod = (period) => {
    state.period = config.periods[period] ? period : "day";
    document.querySelector("#search-period").value = state.period;
    renderBikes();
  };

  const openBooking = (bike) => {
    state.selectedBike = bike;
    document.querySelector("#booking-bike-id").value = bike.id;
    document.querySelector("#selected-bike-label").innerHTML = `<span class="selected-bike-dot" style="--bike-color:${bike.color}"></span><span><b>${bike.name}</b><small>${bike.categoryLabel} · ${money(bike.rates[state.period])} / ${config.periods[state.period].label}</small></span>`;
    bookingDate.value = state.date || todayValue;
    document.querySelector("#booking-period").value = state.period;
    feedback.hidden = true;
    copyButton.hidden = true;
    copyField.hidden = true;
    copyField.value = "";
    dialog.showModal();
    document.querySelector("#booking-name").focus();
  };

  const formatDate = (value) => {
    if (!value) return "Not selected";
    return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(`${value}T00:00:00`));
  };

  const makeMessage = () => {
    const values = new FormData(form);
    const bike = state.selectedBike;
    const period = values.get("period");
    const rate = bike.rates[period];
    return [
      "Hello PEDALS! I'd like to request a cycle rental.",
      "",
      `Cycle: ${bike.name} (${bike.categoryLabel})`,
      `City: ${state.city}`,
      `Start date: ${formatDate(values.get("date"))}`,
      `Rental length: ${config.periods[period].option}`,
      `Indicative rate: ${money(rate)} / ${config.periods[period].label}`,
      "",
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Phone: ${values.get("phone")}`,
      "",
      "Please confirm availability, final pricing, pickup details, and what documents are needed for verification."
    ].join("\n");
  };

  document.querySelector("#quick-search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    state.city = document.querySelector("#search-city").value;
    state.category = document.querySelector("#search-category").value;
    state.date = searchDate.value;
    setPeriod(document.querySelector("#search-period").value);
    document.querySelector("#bikes").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelectorAll(".filter-chip").forEach((button) => button.addEventListener("click", () => {
    state.category = button.dataset.category;
    document.querySelector("#search-category").value = state.category;
    renderBikes();
  }));

  document.querySelector("#search-period").addEventListener("change", (event) => setPeriod(event.target.value));
  searchDate.addEventListener("change", () => { state.date = searchDate.value; });

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-book-bike]");
    if (!button) return;
    const bike = config.bikes.find((item) => item.id === button.dataset.bookBike);
    if (bike) openBooking(bike);
  });

  document.querySelector("#close-booking").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.querySelector("#booking-period").addEventListener("change", (event) => {
    if (!state.selectedBike) return;
    const period = event.target.value;
    document.querySelector("#selected-bike-label small").textContent = `${state.selectedBike.categoryLabel} · ${money(state.selectedBike.rates[period])} / ${config.periods[period].label}`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = makeMessage();
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    if (!number) {
      feedback.textContent = "Your request is ready, but PEDALS' WhatsApp number has not been added yet. You can copy the message below and send it when the business contact is available.";
      feedback.hidden = false;
      copyField.value = message;
      copyField.hidden = false;
      copyButton.hidden = false;
      copyButton.focus();
      return;
    }
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    const newTab = window.open(url, "_blank", "noopener,noreferrer");
    if (!newTab) window.location.assign(url);
    else dialog.close();
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyField.value);
      feedback.textContent = "Request copied. Paste it into the PEDALS WhatsApp chat when the business number is configured.";
    } catch {
      copyField.hidden = false;
      copyField.focus();
      copyField.select();
      feedback.textContent = "Select and copy the request text below.";
    }
  });

  const menuButton = document.querySelector("#menu-toggle");
  const mainNav = document.querySelector("#main-nav");
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !isOpen);
  });
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    mainNav.classList.remove("is-open");
  }));

  document.querySelector("#current-year").textContent = String(today.getFullYear());
  renderBikes();
})();
