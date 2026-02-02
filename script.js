const dobInput = document.getElementById("dob");
const lifeAgeInput = document.getElementById("lifeAge");

setInterval(updateTime, 1000);

function updateTime() {
  const dobValue = dobInput.value;
  if (!dobValue) return;

  const dob = new Date(dobValue);
  const now = new Date();

  const livedMs = now - dob;
  if (livedMs < 0) return;

  updateDisplay("timeLived", livedMs);

  const lifeAge = parseInt(lifeAgeInput.value);
  if (!lifeAge) return;

  const deathDate = new Date(dob);
  deathDate.setFullYear(dob.getFullYear() + lifeAge);

  const leftMs = deathDate - now;
  if (leftMs > 0) {
    updateDisplay("timeLeft", leftMs);
  }
}

function updateDisplay(id, ms) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30.44);
  const years = Math.floor(days / 365.25);

  const container = document.getElementById(id).querySelectorAll("span");

  container[0].textContent = seconds.toLocaleString();
  container[1].textContent = minutes.toLocaleString();
  container[2].textContent = hours.toLocaleString();
  container[3].textContent = days.toLocaleString();
  container[4].textContent = weeks.toLocaleString();
  container[5].textContent = months.toLocaleString();
  container[6].textContent = years.toLocaleString();
}
