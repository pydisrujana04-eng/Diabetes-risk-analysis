async function getHealthData() {
  const response = await fetch("http://localhost:3000/data");
  const data = await response.json();

  /* Update dashboard boxes */

  document.getElementById("temp").innerText = data.temperature + " °C";

  document.getElementById("heart").innerText = data.heartRate + " BPM";

  document.getElementById("oxygen").innerText = data.oxygen + " %";

  document.getElementById("risk").innerText = data.diabetesRisk;

  checkAlerts(data);
}

/* Alert checking */

function checkAlerts(data) {
  let alertMessage = "Normal";

  if (data.temperature > 38 || data.temperature < 35) {
    alertMessage = "⚠ Temperature Critical!";
    playAlarm();
  }

  if (data.heartRate > 120 || data.heartRate < 50) {
    alertMessage = "⚠ Heart Rate Abnormal!";
    playAlarm();
  }

  if (data.oxygen < 92) {
    alertMessage = "⚠ Oxygen Level Low!";
    playAlarm();
  }

  document.getElementById("alert").innerText = alertMessage;
}

/* Alarm sound */

function playAlarm() {
  var audio = new Audio("alarm.mp3");
  audio.play();
}

/* Refresh every 2 seconds */

setInterval(getHealthData, 2000);
