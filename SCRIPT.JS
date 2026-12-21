// Live clock in the header
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent =
    now.toLocaleTimeString("en-US");
}

updateClock();                  // show the time immediately
setInterval(updateClock, 1000); // refresh every second
// Filter the rover table as the user types
const searchBox = document.getElementById("rover-search");
const rows = document.querySelectorAll("#rover-table tr");

searchBox.addEventListener("input", function () {
  const text = searchBox.value.toLowerCase();

  rows.forEach(function (row) {
    const match = row.textContent.toLowerCase().includes(text);
    row.style.display = match ? "" : "none";
  });
});