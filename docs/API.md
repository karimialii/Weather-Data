# API Documentation

## Open-Meteo API

The Weather Dashboard uses the **Open-Meteo API** for all weather data. This API is:
- **Free** - No API key required
- **Open Source** - No rate limits for reasonable use
- **Comprehensive** - 45+ weather parameters
- **Global** - Available worldwide with 0.1° resolution

### Base URLs

- **Forecast**: `https://api.open-meteo.com/v1/forecast`
- **Historical**: `https://archive-api.open-meteo.com/v1/archive`

### Forecast Endpoint

Retrieve current weather and up to 16-day forecasts.

**Request:**
```
GET https://api.open-meteo.com/v1/forecast?
  latitude=52.52&
  longitude=13.41&
  current=temperature_2m,weather_code&
  hourly=temperature_2m&
  daily=weather_code,temperature_2m_max,temperature_2m_min&
  timezone=auto
```

**Response:**
```json
{
  "latitude": 52.52,
  "longitude": 13.41,
  "timezone": "Europe/Berlin",
  "current": {
    "temperature_2m": 8.1,
    "weather_code": 0
  },
  "hourly": {
    "time": ["2024-01-01T00:00", "2024-01-01T01:00"],
    "temperature_2m": [8.1, 7.9]
  },
  "daily": {
    "time": ["2024-01-01"],
    "weather_code": [0],
    "temperature_2m_max": [10.5],
    "temperature_2m_min": [5.2]
  }
}
```

### Historical Endpoint

Retrieve historical weather data.

**Request:**
```
GET https://archive-api.open-meteo.com/v1/archive?
  latitude=52.52&
  longitude=13.41&
  start_date=2023-01-01&
  end_date=2023-12-31&
  hourly=temperature_2m,precipitation&
  timezone=auto
```

### Parameters

#### Solar Radiation
- `direct_radiation` - Direct solar radiation (W/m²)
- `diffuse_radiation` - Diffuse solar radiation (W/m²)
- `direct_normal_irradiance` - Direct normal irradiance (W/m²)
- `global_tilted_irradiance` - Global tilted irradiance at specified angle (W/m²)
- `shortwave_radiation` - Shortwave radiation (W/m²)

#### Temperature & Humidity
- `temperature_2m` - Air temperature at 2m height (°C)
- `apparent_temperature` - Apparent temperature (°C)
- `dew_point_2m` - Dew point at 2m (°C)
- `relative_humidity_2m` - Relative humidity at 2m (%)

#### Pressure & Wind
- `surface_pressure` - Surface pressure (hPa)
- `wind_speed_10m` - Wind speed at 10m (m/s)
- `wind_speed_80m` - Wind speed at 80m (m/s)
- `wind_direction_10m` - Wind direction at 10m (°)
- `wind_direction_80m` - Wind direction at 80m (°)
- `wind_gusts_10m` - Wind gust speed at 10m (m/s)

#### Precipitation & Cloud
- `precipitation` - Precipitation amount (mm)
- `rain` - Rain amount (mm)
- `showers` - Shower amount (mm)
- `snowfall` - Snow amount (cm)
- `cloud_cover` - Total cloud coverage (%)
- `cloud_cover_low` - Low cloud coverage (%)
- `cloud_cover_mid` - Middle cloud coverage (%)
- `cloud_cover_high` - High cloud coverage (%)

### Weather Codes (WMO)

| Code | Description |
|------|-------------|
| 0 | Clear sky |
| 1 | Mainly clear |
| 2 | Partly cloudy |
| 3 | Overcast |
| 45 | Fog |
| 51-55 | Drizzle |
| 61-65 | Rain |
| 71-77 | Snow |
| 80-82 | Rain showers |
| 95-99 | Thunderstorm |

## Application API

### Weather Functions

#### getWeatherDesc(code)
Returns weather description and icon for a WMO code.

```javascript
const weather = getWeatherDesc(0);
// Returns: { desc: 'Clear sky', icon: 'fa-sun' }
```

#### getParameterUnit(param)
Returns the unit of measurement for a parameter.

```javascript
const unit = getParameterUnit('temperature_2m');
// Returns: '°C'
```

#### getParameterWithUnit(param, label)
Returns formatted parameter label with unit.

```javascript
const label = getParameterWithUnit('temperature_2m', 'Temp');
// Returns: 'Temp (°C)'
```

### Chart Management

#### destroyCharts()
Destroys all active Chart.js instances to prevent memory leaks.

```javascript
destroyCharts();
```

#### createCategoryChart(categoryKey, canvasId, categoryData, times)
Creates a category-specific chart with automatic styling.

```javascript
createCategoryChart('solar', 'solarChart', solarData, timeLabels);
```

## Response Examples

### Current Weather Response
```json
{
  "current": {
    "time": "2024-01-15T12:00",
    "temperature_2m": 8.1,
    "relative_humidity_2m": 72,
    "apparent_temperature": 5.3,
    "precipitation": 0,
    "weather_code": 2,
    "wind_speed_10m": 12.5
  }
}
```

### Hourly Data Response
```json
{
  "hourly": {
    "time": ["2024-01-15T00:00", "2024-01-15T01:00"],
    "temperature_2m": [8.1, 7.9],
    "precipitation_probability": [20, 15],
    "wind_speed_10m": [12.5, 13.1]
  }
}
```

## Error Handling

The application handles errors gracefully:

```javascript
try {
  const response = await fetch(url);
  const data = await response.json();
  
  if (data.error) {
    throw new Error(data.reason || 'Error fetching data');
  }
} catch (error) {
  alert('Failed: ' + error.message);
}
```

## Rate Limiting

Open-Meteo doesn't enforce strict rate limits for reasonable use. However:
- Keep requests to a reasonable frequency
- Cache results when possible
- Avoid requesting excessive historical data in single requests

## References

- [Open-Meteo Documentation](https://open-meteo.com/en/docs)
- [WMO Weather Code](https://www.noaa.gov/)
- [ISO 8601 Date Format](https://en.wikipedia.org/wiki/ISO_8601)
