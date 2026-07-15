const ccCurrencyList = {
  // 🌍 Major
  USD: "US",
  EUR: "DE",
  GBP: "GB",
  INR: "IN",
  JPY: "JP",
  AUD: "AU",
  CAD: "CA",
  CHF: "CH",

  // 🌏 Asia
  CNY: "CN",
  HKD: "HK",
  SGD: "SG",
  KRW: "KR",
  THB: "TH",
  MYR: "MY",
  IDR: "ID",
  PHP: "PH",
  VND: "VN",
  PKR: "PK",
  BDT: "BD",
  LKR: "LK",
  NPR: "NP",
  KZT: "KZ",
  UZS: "UZ",
  MNT: "MN",
  MMK: "MM",
  KHR: "KH",
  LAK: "LA",
  BHD: "BH",
  KWD: "KW",
  OMR: "OM",
  QAR: "QA",
  ILS: "IL",

  // 🌍 Europe
  SEK: "SE",
  NOK: "NO",
  DKK: "DK",
  PLN: "PL",
  CZK: "CZ",
  HUF: "HU",
  RON: "RO",
  BGN: "BG",
  HRK: "HR",
  ISK: "IS",
  UAH: "UA",
  RUB: "RU",
  BYN: "BY",
  GEL: "GE",
  AMD: "AM",
  AZN: "AZ",

  // 🌎 Americas
  MXN: "MX",
  BRL: "BR",
  ARS: "AR",
  CLP: "CL",
  COP: "CO",
  PEN: "PE",
  UYU: "UY",
  PYG: "PY",
  BOB: "BO",
  CRC: "CR",
  GTQ: "GT",
  HNL: "HN",
  NIO: "NI",
  DOP: "DO",
  JMD: "JM",
  TTD: "TT",

  // 🌍 Africa
  ZAR: "ZA",
  EGP: "EG",
  NGN: "NG",
  KES: "KE",
  GHS: "GH",
  TZS: "TZ",
  UGX: "UG",
  MAD: "MA",
  DZD: "DZ",
  TND: "TN",
  XOF: "SN", // West African CFA
  XAF: "CM", // Central African CFA
  MUR: "MU",
  SCR: "SC",

  // 🌊 Oceania
  NZD: "NZ",
  FJD: "FJ",
  PGK: "PG",
  SBD: "SB",
  TOP: "TO",
  WST: "WS"
};
const fromSelect = document.getElementById("cc-from-currency");
const toSelect = document.getElementById("cc-to-currency");
const fromFlag = document.getElementById("cc-from-flag");
const toFlag = document.getElementById("cc-to-flag");
const convertBtn = document.getElementById("cc-convert-btn");

const amountInput = document.getElementById("cc-amount");
const rateText = document.getElementById("cc-rate");
const outputText = document.getElementById("cc-output");

/* Populate dropdowns */
for (let currency in ccCurrencyList) {
  fromSelect.innerHTML += `<option value="${currency}">${currency}</option>`;
  toSelect.innerHTML += `<option value="${currency}">${currency}</option>`;
}

fromSelect.value = "USD";
toSelect.value = "INR";

/* Flag updater */
function updateFlag(select, img) {
  const countryCode = ccCurrencyList[select.value];
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

updateFlag(fromSelect, fromFlag);
updateFlag(toSelect, toFlag);

fromSelect.addEventListener("change", () => updateFlag(fromSelect, fromFlag));
toSelect.addEventListener("change", () => updateFlag(toSelect, toFlag));

/* Convert logic */
convertBtn.addEventListener("click", async () => {
  const amount = Number(amountInput.value);
  if (amount <= 0 || isNaN(amount)) {
    alert("Please enter a valid amount");
    return;
  }

  const from = fromSelect.value;
  const to = toSelect.value;

  try {
    const response = await fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`
    );
    const data = await response.json();

    const converted = data.rates[to];
    const rate = (converted / amount).toFixed(4);

    rateText.innerText = `1 ${from} = ${rate} ${to}`;
    outputText.innerText = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;

  } catch (error) {
    outputText.innerText = "Conversion failed. Try again.";
    console.error(error);
  }
});
