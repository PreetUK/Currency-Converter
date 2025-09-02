const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies";

const fromCurr = document.getElementById("from");
const toCurr = document.getElementById("to");
const amountInput = document.getElementById("amount");
const resultMsg = document.getElementById("result");

function updateFlag(element) {
  const currCode = element.value;
  const countryCode = countryList[currCode];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  img.alt = `${currCode} Flag`;
}

function populateDropdown(select, defaultCode) {
  for (let currCode in countryList) {
    const option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;
    if (currCode === defaultCode) option.selected = true;
    select.appendChild(option);
  }
  select.addEventListener("change", (e) => updateFlag(e.target));
}

populateDropdown(fromCurr, "USD");
populateDropdown(toCurr, "INR");

document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const amount = parseFloat(amountInput.value) || 1;
  amountInput.value = amount;

  try {
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    const response = await fetch(URL);
    if (!response.ok) throw new Error("Failed to fetch exchange rates");
    const data = await response.json();
    const rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    const finalAmount = (amount * rate).toFixed(2);
    resultMsg.textContent = `${amount} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    resultMsg.textContent = "Error fetching exchange rate. Please try again later.";
    console.error(error);
  }
});