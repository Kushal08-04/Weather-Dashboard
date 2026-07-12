# 🌤 Weather Dashboard

A modern, responsive **Weather Dashboard** built using **HTML5, CSS3, and Vanilla JavaScript**. The application fetches real-time weather data from the **OpenWeather REST API** using the **Fetch API** and **Async/Await**, providing users with accurate weather information for any city worldwide.

---

## 🚀 Features

- 🔍 Search weather by city name
- 🌡️ Real-time temperature
- 🤗 Feels Like temperature
- 💧 Humidity
- 🌬️ Wind Speed
- 📈 Atmospheric Pressure
- 🌍 Country Information
- ☁️ Dynamic Weather Icons
- ⚡ Fetch API with Async/Await
- 📦 JSON Parsing
- 🚨 Error Handling
- ⏳ Loading Spinner
- 🎨 Responsive UI
- ⌨️ Keyboard Shortcuts
- 🌈 Dynamic Background based on Weather

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API
- Async / Await
- REST API
- JSON
- OpenWeather API

---

# 📂 Project Structure

```text
Weather-Dashboard/
│
├── index.html
├── README.md
├── .gitignore
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   └── config.js      (Not Included)
│
└── images/
```

---

# ⚠️ API Key Setup (Important)

This project uses the **OpenWeather API**.

For security reasons, the API key is **not included** in this repository.

## Step 1

Create a free account on OpenWeather.

https://openweathermap.org/

## Step 2

Generate your API Key.

## Step 3

Inside the **js** folder create a file named

```text
config.js
```

## Step 4

Paste the following code into **config.js**

```javascript
const API_KEY = "YOUR_OPENWEATHER_API_KEY";
```

Example

```javascript
const API_KEY = "xxxxxxxxxxxxxxxxxxxxxxxx";
```

---

# 🔒 Why isn't config.js included?

The file **config.js** contains your private API key.

To keep the API key secure, it is listed inside **.gitignore**, so it is **never uploaded to GitHub**.

The `.gitignore` contains:

```text
js/config.js
```

This prevents accidental exposure of your API key in a public repository.

---

# ▶️ Running the Project

1. Clone the repository

```bash
git clone https://github.com/Kushal08-04/Weather-Dashboard.git
```

2. Open the project in **Visual Studio Code**

3. Create

```text
js/config.js
```

4. Add your API Key

```javascript
const API_KEY = "YOUR_API_KEY";
```

5. Launch **index.html** using **Live Server**

---

# 📊 Application Workflow

```text
User
   │
   ▼
Enter City Name
   │
   ▼
Fetch API Request
   │
   ▼
OpenWeather REST API
   │
   ▼
JSON Response
   │
   ▼
Parse Weather Data
   │
   ▼
Update DOM
   │
   ▼
Display Weather
```

---

# 📖 JavaScript Concepts Demonstrated

- DOM Manipulation
- Event Handling
- Async Programming
- Async/Await
- Fetch API
- Promises
- REST API Integration
- JSON Parsing
- Dynamic DOM Updates
- Error Handling
- Responsive UI

---

# 📱 Responsive Design

Optimized for

- 📱 Mobile
- 📱 Tablet
- 💻 Laptop
- 🖥️ Desktop

---

# 🔮 Future Improvements

- 🌙 Dark Mode
- ⭐ Favorite Cities
- 📅 5-Day Weather Forecast
- 🌍 Geolocation Support
- 🌡️ Celsius / Fahrenheit Toggle
- 🌅 Sunrise & Sunset Information
- 🕒 Recent Search History

---

# 👨‍💻 Author

**Kushal Chaudhary**

B.Tech – Computer Science & Engineering

Specialization: Data Science & Cloud Computing

### GitHub

https://github.com/Kushal08-04

### LinkedIn

https://www.linkedin.com/in/kushalchaudhary0804

---

# 📄 License

This project is developed for educational and portfolio purposes.

---

# ⭐ If you found this project useful, consider giving it a Star!