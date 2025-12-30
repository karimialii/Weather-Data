# Development Guide

## Project Setup

### Prerequisites
- Git
- Node.js 14+ (optional, only needed if using build tools)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/weather-dashboard.git
cd weather-dashboard

# Install dependencies (optional)
npm install

# Start local development server
npm start

# Or use http-server directly
npx http-server src -p 8080 -o
```

## Project Structure

```
weather-dashboard/
├── src/
│   ├── index.html          # Home page
│   ├── dashboard.html      # Main weather dashboard
│   ├── weather.js          # Core application logic
│   └── styles.css          # Custom styles (if added)
│
├── tests/
│   └── weather.test.js     # Test cases
│
├── docs/
│   ├── API.md              # API documentation
│   ├── USAGE.md            # User guide
│   ├── DEVELOPMENT.md      # This file
│   └── CONTRIBUTING.md     # Contribution guidelines
│
├── package.json            # NPM configuration
├── .gitignore              # Git ignore rules
├── README.md               # Project overview
└── LICENSE                 # MIT License
```

## Code Architecture

### Main Components

#### 1. HTML Structure (`src/dashboard.html`)
- Navigation bar
- Tab system (Forecast/Historical)
- Control panels for inputs
- Chart containers
- Data display areas

#### 2. JavaScript Logic (`src/weather.js`)

**Global Variables:**
```javascript
let chartInstances = { solar, wind, atmosphere, combined };
let lastFetchedData = null;
```

**Core Functions:**
- `getWeatherDesc(code)` - WMO code to description mapping
- `getParameterUnit(param)` - Get unit for parameter
- `getParameterWithUnit(param, label)` - Format with unit
- `destroyCharts()` - Clean up Chart.js instances
- `createCategoryChart(...)` - Create category-specific charts

**Event Listeners:**
- Tab switching
- Geolocation button
- Weather fetch button
- Historical data fetch button
- Parameter selection chips
- Quick profile buttons
- CSV download

#### 3. Styling (Tailwind CSS)
- Dark theme (black background, gray tones)
- Orange accent color (#f97316)
- Responsive grid layout
- Hover effects and transitions

### Data Flow

```
User Input
    ↓
Fetch from Open-Meteo API
    ↓
Parse JSON Response
    ↓
Transform Data for Charts
    ↓
Render Charts & Display Results
```

## Adding Features

### Adding a New Weather Parameter

1. **Add to parameter mapping** in `getParameterUnit()`:
```javascript
'your_parameter': 'Your Unit',
```

2. **Add parameter chip** in `dashboard.html`:
```html
<button class="param-chip" data-param="your_parameter" data-label="Your Label">
  Your Label
</button>
```

3. **Update API request** if adding to forecast or historical tabs:
```javascript
const params = new URLSearchParams({
  // ... existing params ...
  hourly: 'existing_param,your_parameter',
});
```

### Adding a New Analysis Profile

1. **Add button** in `dashboard.html`:
```html
<button class="profile-btn" data-profile="your_profile">
  <i class="fas fa-your-icon"></i> Your Profile
</button>
```

2. **Add handler** in `weather.js`:
```javascript
else if (profile === 'your_profile') {
  selectParams(['param1', 'param2', 'param3']);
}
```

### Adding a Custom Chart

1. **Create canvas element** in `dashboard.html`:
```html
<div id="yourChartContainer" class="hidden">
  <canvas id="yourChart"></canvas>
</div>
```

2. **Create chart instance** in `weather.js`:
```javascript
chartInstances.your_chart = new Chart(ctx, {
  type: 'line', // or 'bar', 'scatter', etc.
  data: { /* ... */ },
  options: { /* ... */ }
});
```

## Testing

### Running Tests

```bash
# Run basic tests
npm test

# Or open tests in browser
open tests/weather.test.js
```

### Writing Tests

Add tests to `tests/weather.test.js`:

```javascript
function testYourFeature() {
  const result = yourFunction(input);
  console.assert(result === expected, 'Test description');
  console.log('✓ Your feature test passed');
}
```

### Test Coverage Areas

- [ ] Weather code to description mapping
- [ ] Parameter unit retrieval
- [ ] Chart creation and destruction
- [ ] API error handling
- [ ] Geolocation functionality
- [ ] CSV export format
- [ ] Date range calculation

## Performance Optimization

### Current Optimizations
- Chart.js instances are destroyed before creating new ones (prevents memory leaks)
- Data is stored in memory, not repeatedly fetched
- Responsive images and CSS minimize download size
- Tailwind CSS is used via CDN (cached)

### Recommended Improvements
- Implement service workers for offline capability
- Add data caching with IndexedDB or LocalStorage
- Lazy load charts (only render visible ones)
- Optimize chart data by sampling large datasets
- Add request debouncing for frequent API calls

## Debugging

### Browser DevTools

1. **Open Developer Tools** (F12 or Cmd+Option+I)
2. **Console Tab**: Check for JavaScript errors
3. **Network Tab**: Monitor API requests
4. **Elements Tab**: Inspect HTML structure
5. **Application Tab**: Check stored data

### Common Issues

**Chart not appearing:**
- Check browser console for errors
- Verify canvas element exists in DOM
- Ensure Chart.js library is loaded
- Check that chart data is not empty

**API requests failing:**
- Check network tab for failed requests
- Verify parameters are correct
- Check API response for error messages
- Ensure internet connection is stable

**Styling issues:**
- Verify Tailwind CSS is loaded from CDN
- Check for CSS conflicts
- Clear browser cache
- Test in incognito mode

### Debug Log Examples

```javascript
// Log API response
console.log('API Response:', data);

// Log chart data
console.log('Chart Data:', { labels, datasets });

// Log selected parameters
console.log('Selected Params:', Array.from(document.querySelectorAll('.param-chip.active')));
```

## Code Style Guidelines

### JavaScript
- Use ES6 syntax (const, arrow functions, template literals)
- Use meaningful variable names
- Add comments for complex logic
- Keep functions focused and small
- Use async/await for promises

### HTML
- Use semantic HTML5 elements
- Add data attributes for JavaScript hooks
- Keep structure clean and readable
- Use meaningful class names

### CSS/Tailwind
- Use Tailwind utility classes
- Avoid custom CSS when possible
- Use meaningful class names
- Maintain dark theme consistency

### Example Function:

```javascript
/**
 * Fetches weather forecast for given coordinates
 * @param {number} latitude - Latitude coordinate
 * @param {number} longitude - Longitude coordinate
 * @returns {Promise<Object>} Weather data from API
 */
async function fetchWeatherForecast(latitude, longitude) {
  try {
    const params = new URLSearchParams({
      latitude,
      longitude,
      current: 'temperature_2m,weather_code',
      timezone: 'auto'
    });
    
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    const data = await response.json();
    
    if (data.error) throw new Error(data.reason);
    return data;
  } catch (error) {
    console.error('Forecast fetch failed:', error);
    throw error;
  }
}
```

## Building for Production

Since this is a static site, no build process is strictly necessary. However, you can:

### Optimize Assets
```bash
# Minify JavaScript (optional)
npm install --save-dev terser
npx terser src/weather.js -o src/weather.min.js

# Or use online minifiers
```

### Deploy to GitHub Pages
```bash
# Push to gh-pages branch
git subtree push --prefix src origin gh-pages
```

### Deploy to Netlify
```bash
# Connect repository
# Set build command: (none)
# Set publish directory: src/
```

## Version Control

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "Add description of changes"

# Push and create PR
git push origin feature/new-feature
```

### Commit Message Format
```
[type] Brief description

Detailed explanation if needed.

- Bullet points for multiple changes
- Reference issues with #123
```

Types: feat, fix, docs, style, refactor, perf, test

## Documentation

### Update Documentation When:
- Adding new features
- Changing API usage
- Modifying file structure
- Adding new parameters or profiles

### Documentation Files:
- `README.md` - Project overview
- `docs/USAGE.md` - User guide
- `docs/API.md` - API documentation
- `docs/DEVELOPMENT.md` - This file
- `docs/CONTRIBUTING.md` - Contribution guidelines

## Resources

- [Chart.js Documentation](https://www.chartjs.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Open-Meteo API](https://open-meteo.com/en/docs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Web API Standards](https://html.spec.whatwg.org/)

## Getting Help

- Check existing issues on GitHub
- Review documentation in `/docs`
- Ask questions in discussions
- Submit bug reports with details
