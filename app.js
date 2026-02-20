var today = new Date();
var currentMonth = today.getMonth();
var currentYear = today.getFullYear();

var monthNames = ["January", "February", "March", "April", "May", "June",
                  "July", "August", "September", "October", "November", "December"];

function showCalendar() {
  var firstDay = new Date(currentYear, currentMonth, 1).getDay();
  var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  document.getElementById("monthYear").textContent = monthNames[currentMonth] + " " + currentYear;

  var container = document.getElementById("daysContainer");
  container.innerHTML = "";

  // Add empty boxes before the first day
  for (var i = 0; i < firstDay; i++) {
    var empty = document.createElement("div");
    empty.className = "empty";
    container.appendChild(empty);
  }

  // Add day circles
  for (var d = 1; d <= daysInMonth; d++) {
    var dayDiv = document.createElement("div");
    dayDiv.className = "day";
    dayDiv.textContent = d;

    // Highlight today
    if (d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
      dayDiv.className = "day today";
    }

    // Click to select a day
    dayDiv.onclick = function() {
      var allDays = document.querySelectorAll(".day");
      allDays.forEach(function(el) {
        el.classList.remove("selected");
      });
      this.classList.add("selected");
    };

    container.appendChild(dayDiv);
  }
}

function changeMonth(direction) {
  currentMonth += direction;

  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }

  showCalendar();
}

showCalendar();