# Weather Dashboard

A powerful, open-source weather analysis tool with real-time forecasting, historical data visualization, and specialized analysis for solar and wind energy applications.

## 🌤️ Features

- **Real-time Weather Forecast**: Get current weather conditions and 7-day forecasts for any location
- **Historical Weather Data**: Analyze weather patterns with detailed hourly historical data
- **Solar Analysis**: Calculate solar irradiance with configurable panel tilt and azimuth
- **Wind Study**: Analyze wind speed and direction at multiple altitudes
- **Interactive Charts**: Beautiful, responsive Chart.js visualizations
- **CSV Export**: Download weather data in CSV format for analysis
- **Geolocation Support**: Automatically detect your location
- **Multiple Parameters**: Track temperature, humidity, precipitation, pressure, cloud coverage, and more

## 🚀 Quick Start

1. **Open the application**: Open `src/index.html` in your browser
2. **Navigate to Dashboard**: Click the "Open Dashboard" button or go to `src/dashboard.html`
3. **Get Weather Data**:
   - **Forecast Tab**: Enter coordinates or use "Locate Me" to get your current weather
   - **Historical Tab**: Select a date range and parameters to analyze past weather data

## 📊 Usage Guide

### Forecast Tab
- Enter latitude and longitude
- Click "Locate Me" to use your device's geolocation
- View current conditions and 7-day forecast
- Interactive hourly temperature chart

### Historical Tab
- Select start and end dates (or use quick presets)
- Choose parameters to analyze
- Use **Quick Analysis Profiles** for pre-configured studies:
  - **Solar Analysis**: Direct/diffuse radiation, GTI, temperature
  - **Wind Study**: Wind speed at multiple altitudes and direction
  - **Atmosphere**: Temperature, humidity, pressure, precipitation
- Configure solar panels with tilt (0° = horizontal) and azimuth (0° = South)
- Download data as CSV

## 🛠️ Technology Stack

- **Frontend**: HTML5, Tailwind CSS, JavaScript
- **Charts**: Chart.js
- **Weather API**: Open-Meteo (Free, no API key required)
- **Icons**: FontAwesome 6.4.0
- **Animations**: AOS (Animate on Scroll)

## 📁 Project Structure

```
Weather Data/
├── src/
│   ├── index.html          # Home page
│   ├── dashboard.html      # Main dashboard
│   ├── weather.js          # Application logic
│   └── ...
├── tests/                  # Test files
├── docs/                   # Documentation
├── package.json            # Project metadata
├── README.md               # This file
├── LICENSE                 # MIT License
└── .gitignore              # Git ignore rules
```

## 🌍 API Details

The application uses the **Open-Meteo API**, which provides:
- Free, no API key required
- Real-time and historical weather data
- 45+ weather parameters
- Global coverage with 0.1° resolution
- Forecast up to 16 days
- Historical data available

### Supported Parameters

**Solar Radiation:**
- Direct Radiation (W/m²)
- Diffuse Radiation (W/m²)
- Direct Normal Irradiance - DNI (W/m²)
- Global Tilted Irradiance - GTI (W/m²)

**Atmosphere:**
- Temperature (°C)
- Relative Humidity (%)
- Dew Point (°C)
- Surface Pressure (hPa)
- Precipitation (mm)
- Cloud Cover (%)

**Wind:**
- Wind Speed at 10m, 80m, 100m, 120m (m/s)
- Wind Direction at 10m, 80m, 100m, 120m (°)
- Wind Gusts (m/s)

## 🔧 Installation & Development

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No backend server required

### Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/weather-dashboard.git
cd weather-dashboard

# Open in browser
open src/index.html
```

## 📝 Running Tests

Tests can be added in the `tests/` directory. Current test structure is set up for future expansion.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Weather data provided by [Open-Meteo](https://open-meteo.com/)
- Chart visualization by [Chart.js](https://www.chartjs.org/)
- Icons from [FontAwesome](https://fontawesome.com/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)
- Animations by [AOS](https://michalsnik.github.io/aos/)

## 📮 Contact & Support

For questions, issues, or suggestions:
- Open an Issue on GitHub
- Check existing documentation in `/docs`

---

Made with ❤️ for weather enthusiasts and energy analysts
