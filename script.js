 // Heart functionality
const lifeNumber = document.getElementById("life-number");
const heartIcons = document.querySelectorAll(".life");
let heartCount = 0;

heartIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    heartCount++;
    lifeNumber.textContent = heartCount;
  });
});


const countNumber = document.getElementById("count-number");
const copyButtons = document.querySelectorAll(".copy-btn");
let copiedCount = 0;

copyButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    const numberToCopy = card.querySelector(".service-number").innerText;
    navigator.clipboard.writeText(numberToCopy).then(() => {
      alert("Number Copied: " + numberToCopy);
      copiedCount++;
      countNumber.textContent = copiedCount;
    });
  });
});

const countCoin = document.getElementById("count-coin");
let coins = parseInt(countCoin.textContent);
const callButtons = document.querySelectorAll(".call-btn");
const callHistory = document.getElementById("call-history");

callButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (coins >= 20) {
      const card = button.closest(".card");
      const serviceName = card.querySelector(".service-name").textContent;
      const serviceNumber = card.querySelector(".service-number").textContent;

      alert(`Calling ${serviceName} : ${serviceNumber}`);
      coins -= 20;
      countCoin.textContent = coins;

      const historyCard = document.createElement("div");
      historyCard.className = "flex justify-between items-center bg-gray-100 p-2 rounded mb-2";
      const time = new Date().toLocaleTimeString();
      historyCard.innerHTML = `
        <div>
          <h1 class="font-semibold">${serviceName}</h1>
          <p>${serviceNumber}</p>
        </div>
        <span class="text-sm">${time}</span>
      `;
      callHistory.appendChild(historyCard);
    } else { 
      alert("You do not have enough coin!");
    }
  });
});


document.getElementById("button-clear").addEventListener("click", () => {
  callHistory.innerHTML = "";
});
