// HTML Element References
const countryCardsContainer = document.getElementById(
  "country-cards-container"
);
const nameFilter = document.getElementById("name-filter");
const regionFilter = document.getElementById("region-filter");
const populationFilter = document.getElementById("population-filter");
const showMoreButton = document.getElementById("show-more-button");

//Global variables
let displayCount = 12;
let countries = [...data];

//Functions

function filterData() {
  //Input variable definitions
  let nameInput = nameFilter.value.trim();
  let regionInput = regionFilter.value;
  let populationInput = populationFilter.value.trim();

  //Input validation criteria
  let namePattern = /^[a-zA-Z\s\-'\.()À-ÿ]+$/;
  let populationPattern = /^[1-9][0-9]*$/;

  //Check input values against validation criteria

  if (nameInput !== "" && !namePattern.test(nameInput)) {
    alert(
      "Country Name field error: Please use only letters, spaces, hyphens, and apostrophes."
    );
    nameInput = "";
    return;
  }
  if (populationInput !== "" && !populationPattern.test(populationInput)) {
    console.log(populationInput);
    alert(
      "Population field error: Please enter only numerals 0-9 with no leading zeros."
    );
    populationInput = "";
    return;
  } else if (populationInput > 1500000000) {
    alert(
      "Population field error: Please enter a number less than or equal to 1.5 billion (1500000000)."
    );
    return;
  }

  //Add matching entries from data array to countries array
  countries = data.filter((el) => {
    //Independent checks for matches of each filter input. Default values are not treated as filters.
    nameMatches =
      !nameInput ||
      el.name.common.toLowerCase().includes(nameInput.toLowerCase()) ||
      el.name.official.toLowerCase().includes(nameInput.toLowerCase());
    regionMatches = regionInput === "All Regions" || regionInput === el.region;
    populationMatches =
      !populationInput || parseInt(populationInput) <= el.population;

    //Element passes filters if all match or are default
    return nameMatches && regionMatches && populationMatches;
  });

  //Reset displayCount variable
  displayCount = countries.length < 12 ? countries.length : 12;
}

function populateCountryCards() {
  if (displayCount < countries.length) {
    showMoreButton.classList.remove("hidden");
  } else {
    showMoreButton.classList.add("hidden");
  }
  countryCardsContainer.innerHTML = "";
  if (countries.length === 0) {
    window.alert(
      "No countries meet the search requirements. Please adjust the filter values and try again."
    );
    return;
  } else {
    let loopCounter =
      displayCount <= countries.length ? displayCount : countries.length;
    for (let i = 0; i < loopCounter; i++) {
      let card = document.createElement("div");
      card.dataset.index = i;
      card.classList.add("country-card");
      let flagImageEl = document.createElement("img");
      flagImageEl.src = countries[i].flags.svg;
      flagImageEl.alt = "The flag of the " + countries[i].name.official;
      let countryNameEl = document.createElement("h2");
      countryNameEl.textContent = countries[i].name.official;
      countryNameEl.classList.add("country-name");
      let populationLineEl = document.createElement("p");
      populationLineEl.innerHTML = `<strong>Population: </strong><span>${countries[i].population}</span>`;
      let capitalLineEl = document.createElement("p");
      capitalLineEl.innerHTML = `<strong>Capital: </strong><span>${countries[i].capital}</span>`;
      let regionLineEl = document.createElement("p");
      regionLineEl.innerHTML = `<strong>Region: </strong><span>${countries[i].region}</span>`;
      card.append(
        flagImageEl,
        countryNameEl,
        populationLineEl,
        capitalLineEl,
        regionLineEl
      );
      countryCardsContainer.appendChild(card);
    }
  }
}

function applyFilters() {
  filterData();
  populateCountryCards();
}

function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

const debouncedApplyFilters = debounce(applyFilters, 800);

function showMoreHandler() {
  displayCount += 10;
  if (displayCount >= countries.length) {
    showMoreButton.classList.add("hidden");
  }
  populateCountryCards();
}

function getFormattedNames(event, category) {
  let index = event.target.closest(".country-card").dataset.index;
  return countries[index][category].map((el) => el.name).join(", ");
}

function countryCardHandler(event) {
  let country = countries[event.target.closest(".country-card").dataset.index];

  let formattedLanguages = getFormattedNames(event, "languages");
  let formattedCurrencies = getFormattedNames(event, "currencies");
  let queryString =
    "?name=" +
    encodeURIComponent(country.name.official) +
    "&flag=" +
    encodeURIComponent(country.flags.svg) +
    "&population=" +
    country.population +
    "&region=" +
    country.region +
    "&subRegion=" +
    encodeURIComponent(country.subregion) +
    "&capital=" +
    encodeURIComponent(country.capital) +
    "&currencies=" +
    encodeURIComponent(formattedCurrencies) +
    "&languages=" +
    encodeURIComponent(formattedLanguages);

  console.log(queryString);

  window.location.href = "detail.html" + queryString;
}

// Event Listeners

// initial load
document.addEventListener("DOMContentLoaded", populateCountryCards);

// on input in filter fields
nameFilter.addEventListener("input", debouncedApplyFilters);
regionFilter.addEventListener("change", applyFilters);
populationFilter.addEventListener("input", debouncedApplyFilters);

// on clicking Show More button
showMoreButton.addEventListener("click", showMoreHandler);

// on clicking a country card
countryCardsContainer.addEventListener("click", countryCardHandler);
