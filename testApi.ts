import axios from "axios";

const BASE_URL = "http://localhost:3000/api/analytics";

const testApi = async () => {
  try {
    console.log("Testing POST /analytics/cities...");
    const postResponse = await axios.post(`${BASE_URL}/cities`, {
      cities: ["London", "New York", "Tokyo"]
    });
    console.log("POST Response:", postResponse.data);

    console.log("\nTesting GET /analytics/city/London...");
    const london = await axios.get(`${BASE_URL}/city/London`);
    console.log("London:", london.data);

    console.log("\nTesting GET /analytics/city/Tokyo...");
    const tokyo = await axios.get(`${BASE_URL}/city/Tokyo`);
    console.log("Tokyo:", tokyo.data);

    console.log("\nTesting GET /analytics/city/Atlantis...");
    try {
      const atlantis = await axios.get(`${BASE_URL}/city/Atlantis`);
      console.log("Atlantis:", atlantis.data);
    } catch (err: any) {
      if (err.response) {
        console.log("Atlantis Error Response:", err.response.data, "Status:", err.response.status);
      } else if (err.request) {
        console.log("Atlantis No Response:", err.request);
      } else {
        console.log("Atlantis Error:", err.message);
      }
    }

  } catch (err: any) {
    if (err.response) {
      console.error("API Test Error Response:", err.response.data, "Status:", err.response.status);
    } else if (err.request) {
      console.error("API Test No Response:", err.request);
    } else {
      console.error("API Test Error:", err.message);
    }
  }
};

testApi(); 