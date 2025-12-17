function displayClock() {
  // Get the HTML element where the clock will be displayed
  const clockElement = document.getElementById('clock');

  // Create a new Date object
  const now = new Date();

  // Get the hours, minutes, and seconds from the Date object
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Add a leading zero if the number is less than 10 for a consistent format
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;

  // Format the time string
  const timeString = `${hours}:${minutes}:${seconds}`;

  // Update the HTML element with the new time
  clockElement.textContent = timeString;
}

// Use setInterval to call the displayClock function every 1000 milliseconds (1 second)
setInterval(displayClock, 1000);
