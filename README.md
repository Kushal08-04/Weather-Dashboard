# 🌤 Weather Dashboard

A modern, responsive **Weather Dashboard** built using **HTML5, CSS3, and Vanilla JavaScript** that fetches real-time weather data from a public REST API. The application demonstrates asynchronous JavaScript, API integration, JSON parsing, and dynamic DOM manipulation.

---

## 📌 Project Overview

The Weather Dashboard allows users to search for any city and instantly view current weather conditions, including temperature, humidity, wind speed, atmospheric pressure, and more. The application communicates with the OpenWeather API using the modern Fetch API and `async/await`, providing a smooth and responsive user experience.

---

## ✨ Features

### 🔍 Search Weather by City

* Search weather information for any city worldwide.
* Supports real-time weather updates.

### 🌡️ Live Weather Information

* Current Temperature
* Weather Description
* Feels Like Temperature
* Humidity
* Wind Speed
* Atmospheric Pressure
* Weather Icon
* Country Information

### ⚡ Asynchronous JavaScript

* Uses the Fetch API
* Implements `async/await`
* Handles asynchronous API requests efficiently

### 🛡️ Error Handling

* Invalid city detection
* Network request error handling
* User-friendly error messages

### 🎨 User Experience

* Responsive design
* Glassmorphism UI
* Loading spinner during API requests
* Dynamic background changes based on weather conditions
* Keyboard shortcuts

  * **Enter** → Search weather
  * **Escape** → Clear search input

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES6+)
* Fetch API
* Async / Await
* REST API
* JSON
* OpenWeather API

---

## 📂 Project Structure

```text
Weather-Dashboard/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── images/
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Weather-Dashboard.git
```

### 2. Open the Project

Open the project folder in **Visual Studio Code**.

### 3. Get an API Key

1. Create a free account on OpenWeather.
2. Generate an API key.
3. Open:

```text
js/script.js
```

Replace:

```javascript
const API_KEY = "YOUR_API_KEY";
```

with your own API key:

```javascript
const API_KEY = "YOUR_API_KEY_HERE";
```

### 4. Run the Project

Use the **Live Server** extension in Visual Studio Code or open `index.html` in your preferred web browser.

---

## 📊 Application Workflow

```text
User Enters City
        │
        ▼
Search Button / Enter Key
        │
        ▼
Fetch API Request
        │
        ▼
OpenWeather REST API
        │
        ▼
Receive JSON Response
        │
        ▼
Parse Weather Data
        │
        ▼
Update DOM
        │
        ▼
Display Live Weather
```

---

## 📖 JavaScript Concepts Demonstrated

* DOM Manipulation
* Event Handling
* Event Listeners
* Fetch API
* Async / Await
* Promises
* JSON Parsing
* REST API Integration
* Dynamic DOM Updates
* Error Handling
* Conditional Rendering

---

## 📱 Responsive Design

The application is optimized for:

* 📱 Mobile Devices
* 📱 Tablets
* 💻 Laptops
* 🖥️ Desktop Computers

---

## 🔮 Future Enhancements

* 🌍 Automatic location detection using Geolocation API
* 📅 5-Day Weather Forecast
* 🌙 Dark Mode
* ⭐ Favorite Cities
* 🕒 Recent Search History
* 🌡️ Celsius/Fahrenheit Toggle
* 🌅 Sunrise & Sunset Information
* 🌎 Interactive Weather Maps

---

## 👨‍💻 Author

**Kushal Chaudhary**

**B.Tech – Computer Science & Engineering**
**Specialization:** Data Science & Cloud Computing

### Connect with Me

**GitHub:** https://github.com/Kushal08-04

**LinkedIn:** https://www.linkedin.com/in/kushalchaudhary0804

---

## 📜 License

This project is developed for educational, learning, and portfolio purposes.

---

## ⭐ Acknowledgements

* OpenWeather API for providing real-time weather data.
* MDN Web Docs for JavaScript and Fetch API documentation.
* Google Fonts for the Poppins font family.

---

**If you found this project useful, consider giving it a ⭐ on GitHub!**
