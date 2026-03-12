const axios = require("axios");

setInterval(() => {
  const healthData = {
    temperature: (36 + Math.random() * 3).toFixed(1),

    heartRate: Math.floor(60 + Math.random() * 70),

    oxygen: Math.floor(90 + Math.random() * 10),
  };

  axios
    .post("http://localhost:3000/healthdata", healthData)

    .then(() => {
      console.log("Data Sent →", healthData);
    })

    .catch((error) => {
      console.log("Error sending data:", error.message);
    });
}, 2000);
