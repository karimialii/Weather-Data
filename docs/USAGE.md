# Usage Guide

## Getting Started

### 1. Access the Application

Open `src/index.html` in your web browser. The home page provides:
- Overview of features
- Link to the main dashboard
- Documentation references

### 2. Open the Dashboard

Click "Open Dashboard" or navigate directly to `src/dashboard.html`.

## Forecast Tab

### Getting Weather Forecast

1. **Enter Location**
   - Input latitude and longitude manually, OR
   - Click "Locate Me" to use your device's geolocation

2. **Get Forecast**
   - Click the "Get Forecast" button
   - Wait for the data to load

3. **View Results**
   - **Current Weather Card**: Shows temperature, condition, feels-like, wind, humidity
   - **7-Day Forecast Grid**: Shows daily high/low temperatures and conditions
   - **Hourly Chart**: Interactive temperature forecast over the next hours

### Geolocation

The "Locate Me" button uses your device's GPS or IP geolocation:
- Shows loading spinner while detecting
- Updates coordinates automatically
- Requires location permission

## Historical Tab

### Analyzing Historical Weather

1. **Switch to Historical Tab**
   - Click the "Historical" button at the top

2. **Select Date Range**
   - Use date pickers: Start Date and End Date
   - OR click quick preset buttons:
     - **Last 7 Days**: Past week
     - **Last 30 Days**: Past month
     - **YTD**: Year to date
     - **1 Year**: Past 12 months

3. **Configure Solar Panels (Optional)**
   - **Panel Tilt**: Set the angle (0° = horizontal, 90° = vertical)
   - **Panel Azimuth**: Set direction (0° = South, 90° = West, -90° = East)
   - These affect the "Global Tilted Irradiance" calculation

4. **Select Parameters**
   - Choose from available parameters grouped by category:
     - **Solar Radiation**: Direct, diffuse, DNI, GTI
     - **Atmosphere**: Temperature, humidity, dew point, pressure, precipitation, clouds
     - **Wind**: Speed at multiple altitudes, direction, gusts

5. **Quick Analysis Profiles**
   - **Solar Analysis**: Pre-selects solar radiation parameters with optimal tilt
   - **Wind Study**: Pre-selects all wind parameters
   - **Atmosphere**: Pre-selects atmospheric parameters
   - Automatically runs analysis when selected

6. **Visualize Data**
   - Click "Visualize History"
   - Charts are automatically organized by category:
     - Solar Analysis Chart
     - Wind Study Chart
     - Atmosphere Chart

7. **Download Data**
   - Click "Download CSV" to export data
   - Creates file: `weather_data_YYYYMMDD_YYYYMMDD.csv`
   - Includes all selected parameters with timestamps and units

## Parameter Guide

### Solar Radiation

- **Direct Radiation**: Beam radiation directly from the sun
- **Diffuse Radiation**: Scattered radiation from the sky
- **Direct Normal Irradiance (DNI)**: Direct radiation perpendicular to sun
- **Global Tilted Irradiance (GTI)**: Total radiation on tilted surface (panel)

**Use for**: Solar panel planning, energy production estimates

### Wind Parameters

- **Wind Speed 10m**: Wind speed at 10 meters height
- **Wind Speed 80m**: Wind speed at 80 meters (useful for turbines)
- **Wind Direction**: Direction wind is coming from (0° = North, 90° = East)
- **Wind Gusts**: Maximum wind speed in gust events

**Use for**: Wind farm assessment, architecture design

### Atmospheric Parameters

- **Temperature**: Air temperature at 2 meters height
- **Humidity**: Relative humidity percentage
- **Dew Point**: Temperature at which water condenses
- **Pressure**: Atmospheric pressure at sea level
- **Precipitation**: Rainfall/snowfall amount
- **Cloud Cover**: Percentage of sky covered by clouds

**Use for**: General weather analysis, climate studies, agricultural planning

## Chart Interpretation

### Line Charts
- **X-axis**: Time (hourly intervals)
- **Y-axis**: Parameter value with units
- **Points**: Specific data points
- **Shaded Area**: For solar data, shows intensity distribution

### Wind Direction Charts
- Displayed as scatter plot
- Points show direction (0-360°) at each time
- Useful for identifying wind pattern changes

### Precipitation Charts
- Displayed as bar chart
- Height indicates precipitation amount
- Shows rainfall intensity over time

## CSV Export

Downloaded CSV files include:
- **Header rows**: Metadata (location, dates, generation time)
- **Data rows**: Time, timestamp, and all selected parameters
- **Units**: Included in column headers
- **Format**: Standard comma-separated values, Excel-compatible

### Example CSV Structure
```
# Weather Data Export
# Location: 52.52, 13.41
# Date Range: 2024-01-01 to 2024-01-08
# Generated: 2024-01-15T12:30:45.123Z

DateTime,Temp (2m) (°C),Humidity (2m) (%),Precip (mm)
2024-01-01T00:00,8.1,72,0
2024-01-01T01:00,7.9,75,0
```

## Tips & Best Practices

### For Solar Analysis
1. Use "Solar Analysis" quick profile for automatic setup
2. Set appropriate panel tilt for your latitude
3. Analyze multiple years for seasonal variations
4. Use DNI for concentrated solar power systems

### For Wind Analysis
1. Check wind speed at 80m+ for turbine feasibility
2. Look at consistency (low variation = better)
3. Analyze seasonal patterns
4. Consider terrain effects not captured in data

### For General Weather Analysis
1. Compare atmospheric parameters together
2. Correlate precipitation with humidity and pressure
3. Check for trends over long periods
4. Use quick presets for common date ranges

### Performance Tips
- Limit historical data to 1-2 years for fastest loading
- Start with fewer parameters, add more as needed
- Close browser tabs for smoother operation
- Charts update automatically when changing parameters

## Troubleshooting

### "Please enter latitude and longitude"
- Ensure both fields have valid numbers
- Check that coordinates are in decimal format
- Valid range: Latitude -90 to 90, Longitude -180 to 180

### "Please select at least one parameter"
- Click parameter chips to toggle selection
- Orange highlights indicate selected parameters
- Need at least one parameter to visualize

### "No data available for download"
- First fetch historical data and visualize it
- Then click "Download CSV"
- Data must be loaded before downloading

### Slow Performance
- Try shorter date ranges
- Select fewer parameters
- Close unnecessary browser tabs
- Refresh the page to clear old charts

### Location Not Found
- Browser may need location permission
- Check device location settings
- Try entering coordinates manually
- Internet connection required for API

## Keyboard Shortcuts

While there are no built-in keyboard shortcuts, you can:
- Use **Tab** to navigate between fields
- Use **Enter** to submit forms
- Use **Arrow Keys** in charts to navigate data points

## Mobile Usage

The dashboard is responsive and works on mobile devices:
- Touch-friendly buttons and controls
- Responsive charts scale to screen size
- Vertical layout on small screens
- Swipe charts to navigate data (Chart.js feature)

## Privacy & Security

- All data is fetched from Open-Meteo API
- No location data is stored locally
- No personal information is collected
- All processing happens in your browser
- Geolocation data is only used for weather lookup
