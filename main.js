const form = document.querySelector(".hero__first");
const input = document.querySelector(".hero__input");
const select = document.querySelector(".hero__main-select");
const result = document.querySelector(".hero__input-result");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const value = Number(input.value);
  const currency = select.value;

  if (!value || currency === "CHOOSE..") {
    result.textContent = "Введите сумму и выберите валюту";
    return;
  }

  if (currency === "USD") {
    result.textContent = `${value} USD = ${value * 12800} UZS`;
  }

  if (currency === "RUB") {
    result.textContent = `${value} RUB = ${value * 140} UZS`;
  }

  if (currency === "EUR") {
    result.textContent = `${value} EUR = ${value * 14500} UZS`;
  }
});

form.addEventListener("reset", function () {
  result.textContent = "";
});