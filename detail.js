// HTML Element References

const backButton = document.getElementById("back-button");
const countryNameEl = document.querySelector("#name-and-flag-container > h2");
const flagEl = document.querySelector(".name-and-flag-container__flag");
const populationData = document.querySelector(
  ".data-container__population-data"
);
const regionData = document.querySelector(".data-container__region-data");
const subRegionData = document.querySelector(".data-container__subRegion-data");
const capitalData = document.querySelector(".data-container__capital-data");
const currenciesData = document.querySelector(
  ".data-container__currencies-data"
);
const languagesData = document.querySelector(".data-container__languages-data");

// Variables

// const testQuery =
//   "?name=Isle%20of%20Man&flag=.%2Fassets%2FIsle%20of%20Man.svg&population=85032&region=Europe&subRegion=Northern%20Europe&capital=Douglas&currencies=British%20pound%2C%20Manx%20pound&languages=English%2C%20Manx";

// Functions

function extractQueryData() {
  //   const params = new URLSearchParams(window.location.search);
  const params = new URLSearchParams(window.location.search);
  console.log(params);

  const name = decodeURIComponent(params.get("name"));
  const flag = decodeURIComponent(params.get("flag"));
  const population = decodeURIComponent(params.get("population"));
  const region = decodeURIComponent(params.get("region"));
  const subRegion = decodeURIComponent(params.get("subRegion"));
  const capital = decodeURIComponent(params.get("capital"));
  const currencies = decodeURIComponent(params.get("currencies"));
  const languages = decodeURIComponent(params.get("languages"));

  console.log(
    name,
    flag,
    population,
    region,
    subRegion,
    capital,
    currencies,
    languages
  );

  countryNameEl.textContent = name;
  flagEl.src = flag;
  populationData.textContent = population;
  regionData.textContent = region;
  subRegionData.textContent = subRegion;
  capitalData.textContent = capital;
  currenciesData.textContent = currencies;
  languagesData.textContent = languages;
}

function backButtonHandler() {
  window.location.href = "index.html";
}

// Event Listeners

document.addEventListener("DOMContentLoaded", extractQueryData);

backButton.addEventListener("click", backButtonHandler);
