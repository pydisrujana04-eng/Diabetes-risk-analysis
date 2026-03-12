const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.json());
app.use(express.static(__dirname));

/* Store latest patient data */

let patientData = {
  temperature: 0,
  heartRate: 0,
  oxygen: 0,
  diabetesRisk: "Low",
};

/* Diabetes Risk Logic */

function diabetesRisk(data) {
  let risk = "Low";

  if (data.heartRate > 100 && data.temperature > 37.5) risk = "Moderate";

  if (data.heartRate > 110 && data.oxygen < 95) risk = "High";

  return risk;
}

/* API that receives simulator sensor data */

app.post("/healthdata", (req, res) => {
  patientData.temperature = req.body.temperature;
  patientData.heartRate = req.body.heartRate;
  patientData.oxygen = req.body.oxygen;

  patientData.diabetesRisk = diabetesRisk(patientData);

  console.log("Sensor Data Received →", patientData);

  res.send("Data received");
});

/* API that sends data to website */

app.get("/data", (req, res) => {
  res.json(patientData);
});

/* Load dashboard page */

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

/* Start server */

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
