# Weather Analytics API

A TypeScript-based API built with **Express.js** to fetch, store, and analyze weather data for multiple cities. Provides aggregated analytics, forecasts, and warnings based on temperature thresholds.

---

## Table of Contents

- [Features](#features)  
- [Tech Stack](#tech-stack)  
- [Installation](#installation)  
- [Environment Variables](#environment-variables)  
- [Database Setup](#database-setup)  
- [API Endpoints](#api-endpoints)  
- [Testing the API](#testing-the-api)  
- [Future Improvements](#future-improvements)  

---

## Features

- Fetch current weather data for multiple cities (simulated or from a real API)  
- Store weather data in PostgreSQL  
- Calculate aggregated analytics: average, highest, lowest temperatures  
- Identify hot cities exceeding 35°C  
- Get 5-day forecast for a single city  
- Return warnings if temperature exceeds thresholds  

---

## Tech Stack

- **Backend:** Node.js, TypeScript, Express.js  
- **Database:** PostgreSQL  


---
RUN / Test PROJECT USE  THIS CMD 

C:\Projects\weather-analytics-api>npm run dev  (Run the Main file)

Second Terminal  in C:\Projects\weather-analytics-api>npx ts-node testApi.ts ( this is use run test cases  )
## Installation



