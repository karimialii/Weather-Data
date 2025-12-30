const navMenu = document.getElementById("nav-menu");
const sections = document.querySelectorAll('section, #tools');
const navLinks = document.querySelectorAll('nav ul a');

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '-50px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// Active link highlighting on scroll
window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === currentSection) {
            link.classList.add('active');
        }
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Weather Data Tool
let chartInstances = {
    solar: null,
    wind: null,
    atmosphere: null,
    combined: null
};

// Store the last fetched data for download
let lastFetchedData = null;

// WMO Weather Code Mapping
function getWeatherDesc(code) {
    const codes = {
        0: { desc: 'Clear sky', icon: 'fa-sun' },
        1: { desc: 'Mainly clear', icon: 'fa-cloud-sun' },
        2: { desc: 'Partly cloudy', icon: 'fa-cloud-sun' },
        3: { desc: 'Overcast', icon: 'fa-cloud' },
        45: { desc: 'Fog', icon: 'fa-smog' },
        48: { desc: 'Depositing rime fog', icon: 'fa-smog' },
        51: { desc: 'Light drizzle', icon: 'fa-cloud-rain' },
        53: { desc: 'Moderate drizzle', icon: 'fa-cloud-rain' },
        55: { desc: 'Dense drizzle', icon: 'fa-cloud-rain' },
        61: { desc: 'Slight rain', icon: 'fa-cloud-showers-heavy' },
        63: { desc: 'Moderate rain', icon: 'fa-cloud-showers-heavy' },
        65: { desc: 'Heavy rain', icon: 'fa-cloud-showers-heavy' },
        71: { desc: 'Slight snow fall', icon: 'fa-snowflake' },
        73: { desc: 'Moderate snow fall', icon: 'fa-snowflake' },
        75: { desc: 'Heavy snow fall', icon: 'fa-snowflake' },
        77: { desc: 'Snow grains', icon: 'fa-snowflake' },
        80: { desc: 'Slight rain showers', icon: 'fa-cloud-rain' },
        81: { desc: 'Moderate rain showers', icon: 'fa-cloud-rain' },
        82: { desc: 'Violent rain showers', icon: 'fa-cloud-showers-heavy' },
        95: { desc: 'Thunderstorm', icon: 'fa-bolt' },
        96: { desc: 'Thunderstorm with light hail', icon: 'fa-bolt' },
        99: { desc: 'Thunderstorm with heavy hail', icon: 'fa-bolt' }
    };
    return codes[code] || { desc: 'Unknown', icon: 'fa-question' };
}

// Parameter Units Mapping
function getParameterUnit(param) {
    const units = {
        // Solar radiation
        'direct_radiation': 'W/m²',
        'diffuse_radiation': 'W/m²',
        'direct_normal_irradiance': 'W/m²',
        'global_tilted_irradiance': 'W/m²',
        'global_tilted_irradiance_instant': 'W/m²',
        'shortwave_radiation': 'W/m²',
        // Temperature
        'temperature_2m': '°C',
        'apparent_temperature': '°C',
        'dew_point_2m': '°C',
        // Humidity & Pressure
        'relative_humidity_2m': '%',
        'surface_pressure': 'hPa',
        'vapour_pressure_deficit': 'kPa',
        // Wind
        'wind_speed_10m': 'm/s',
        'wind_speed_80m': 'm/s',
        'wind_speed_100m': 'm/s',
        'wind_speed_120m': 'm/s',
        'wind_direction_10m': '°',
        'wind_direction_80m': '°',
        'wind_direction_100m': '°',
        'wind_direction_120m': '°',
        'wind_gusts_10m': 'm/s',
        // Precipitation
        'precipitation': 'mm',
        'rain': 'mm',
        'showers': 'mm',
        'snowfall': 'cm',
        // Cloud coverage
        'cloud_cover': '%',
        'cloud_cover_low': '%',
        'cloud_cover_mid': '%',
        'cloud_cover_high': '%',
        // Other
        'et0_fao_evapotranspiration': 'mm',
        'soil_moisture_0_to_1cm': 'm³/m³',
        'soil_moisture_1_to_3cm': 'm³/m³',
        'soil_temperature_0cm': '°C',
        'soil_temperature_6cm': '°C'
    };
    return units[param] || '';
}

// Get parameter with unit
function getParameterWithUnit(param, label) {
    const unit = getParameterUnit(param);
    return unit ? `${label} (${unit})` : label;
}

const getWeatherBtn = document.getElementById('getWeatherBtn');
const useLocationBtn = document.getElementById('useLocationBtn');

// Historical Data Elements
const getHistoryBtn = document.getElementById('getHistoryBtn');
const tabForecast = document.getElementById('tabForecast');
const tabHistorical = document.getElementById('tabHistorical');
const forecastControls = document.getElementById('forecastControls');
const historicalControls = document.getElementById('historicalControls');
const parameterChips = document.querySelectorAll('.param-chip');
const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');

// Initialize Dates (Last 7 days)
if (startDateInput && endDateInput) {
    const today = new Date();
    const lastWeek = new Date();
    lastWeek.setDate(today.getDate() - 7);

    endDateInput.value = today.toISOString().split('T')[0];
    startDateInput.value = lastWeek.toISOString().split('T')[0];
}

const activeForecastData = document.getElementById('activeForecastData');

// Tab Switching
if (tabForecast && tabHistorical) {
    tabForecast.addEventListener('click', () => {
        tabForecast.classList.add('bg-orange-500', 'text-white');
        tabForecast.classList.remove('bg-[#333]', 'text-gray-300');
        tabHistorical.classList.add('bg-[#333]', 'text-gray-300');
        tabHistorical.classList.remove('bg-blue-600', 'text-white');

        forecastControls.classList.remove('hidden');
        historicalControls.classList.add('hidden');
        if (activeForecastData) activeForecastData.classList.remove('hidden');
        
        // Hide all chart containers
        document.querySelectorAll('[id$="ChartContainer"]').forEach(container => {
            container.classList.add('hidden');
        });
    });

    tabHistorical.addEventListener('click', () => {
        tabHistorical.classList.add('bg-blue-600', 'text-white');
        tabHistorical.classList.remove('bg-[#333]', 'text-gray-300');
        tabForecast.classList.add('bg-[#333]', 'text-gray-300');
        tabForecast.classList.remove('bg-orange-500', 'text-white');

        historicalControls.classList.remove('hidden');
        forecastControls.classList.add('hidden');
        if (activeForecastData) activeForecastData.classList.add('hidden');
    });
}

// Chip Toggling
parameterChips.forEach(chip => {
    chip.addEventListener('click', () => {
        chip.classList.toggle('active');
        if (chip.classList.contains('active')) {
            chip.classList.add('bg-orange-500', 'text-white', 'border-orange-500');
            chip.classList.remove('bg-[#333]', 'text-gray-300', 'border-gray-600');
        } else {
            chip.classList.remove('bg-orange-500', 'text-white', 'border-orange-500');
            chip.classList.add('bg-[#333]', 'text-gray-300', 'border-gray-600');
        }
    });
});

// Geolocation Handler
if (useLocationBtn) {
    useLocationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            useLocationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Locating...';
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    document.getElementById('latitude').value = position.coords.latitude.toFixed(4);
                    document.getElementById('longitude').value = position.coords.longitude.toFixed(4);
                    useLocationBtn.innerHTML = '<i class="fas fa-check"></i> Found';
                    setTimeout(() => {
                        useLocationBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Locate Me';
                    }, 1000);
                },
                (error) => {
                    alert('Error getting location: ' + error.message);
                    useLocationBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Locate Me';
                }
            );
        } else {
            alert('Geolocation is not supported by this browser.');
        }
    });
}

// Helper to destroy charts
function destroyCharts() {
    Object.keys(chartInstances).forEach(key => {
        if (chartInstances[key]) {
            chartInstances[key].destroy();
            chartInstances[key] = null;
        }
    });
}

// Forecast Logic
if (getWeatherBtn) {
    getWeatherBtn.addEventListener('click', async () => {
        const lat = document.getElementById('latitude').value;
        const lon = document.getElementById('longitude').value;
        const btn = getWeatherBtn;

        if (!lat || !lon) {
            alert('Please enter latitude and longitude.');
            return;
        }

        btn.disabled = true;
        btn.textContent = 'Loading...';

        try {
            const params = new URLSearchParams({
                latitude: lat,
                longitude: lon,
                current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
                hourly: 'temperature_2m,apparent_temperature,precipitation_probability,wind_speed_10m',
                daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
                timezone: 'auto'
            });

            const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
            const data = await response.json();

            if (data.error) throw new Error(data.reason || 'Error fetching weather data');

            document.getElementById('dashboardContent').classList.remove('hidden');

            // Current Weather
            document.getElementById('currentTemp').textContent = `${Math.round(data.current.temperature_2m)}°C`;
            document.getElementById('currentFeelsLike').textContent = `${Math.round(data.current.apparent_temperature)}°`;
            document.getElementById('currentWind').textContent = `${Math.round(data.current.wind_speed_10m)} km/h`;
            document.getElementById('currentHumidity').textContent = `${data.current.relative_humidity_2m}%`;
            document.getElementById('currentPrecip').textContent = `${data.current.precipitation} mm`;
            document.getElementById('currentLocationLabel').textContent = `Coordinates: ${lat}, ${lon}`;

            const weatherInfo = getWeatherDesc(data.current.weather_code);
            document.getElementById('weatherDescription').textContent = weatherInfo.desc;
            document.getElementById('currentWeatherIcon').className = `fas ${weatherInfo.icon} text-9xl text-gray-400 opacity-80`;

            // Daily Forecast
            const dailyContainer = document.getElementById('dailyForecastContainer');
            dailyContainer.innerHTML = '';
            
            data.daily.time.slice(0, 7).forEach((date, index) => {
                const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
                const maxTemp = Math.round(data.daily.temperature_2m_max[index]);
                const minTemp = Math.round(data.daily.temperature_2m_min[index]);
                const desc = getWeatherDesc(data.daily.weather_code[index]);

                const cardHtml = `
                    <div class="bg-[#2a2a2a] p-4 rounded-lg text-center flex flex-col items-center justify-center hover:bg-[#333] transition duration-300">
                        <span class="text-gray-400 text-sm mb-2 font-bold uppercase">${index === 0 ? 'Today' : dayName}</span>
                        <i class="fas ${desc.icon} text-2xl sm:text-3xl text-orange-400 mb-2"></i>
                        <span class="text-xs text-gray-500 mb-2">${desc.desc}</span>
                        <div class="flex gap-2 text-sm font-bold">
                            <span class="text-white">${maxTemp}°</span>
                            <span class="text-gray-500">${minTemp}°</span>
                        </div>
                    </div>
                `;
                dailyContainer.insertAdjacentHTML('beforeend', cardHtml);
            });

            // Chart
            const times = data.hourly.time.map(t => new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }));
            const temps = data.hourly.temperature_2m;
            destroyCharts();

            // Show combined chart container
            document.getElementById('combinedChartContainer').classList.remove('hidden');
            
            const ctx = document.getElementById('weatherChart').getContext('2d');
            chartInstances.combined = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: times,
                    datasets: [{
                        label: 'Temperature (°C)',
                        data: temps,
                        borderColor: '#f97316',
                        backgroundColor: (context) => {
                            const ctx = context.chart.ctx;
                            const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                            gradient.addColorStop(0, 'rgba(249, 115, 22, 0.4)');
                            gradient.addColorStop(1, 'rgba(249, 115, 22, 0.0)');
                            return gradient;
                        },
                        borderWidth: 3,
                        pointBackgroundColor: '#f97316',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: { color: '#888', maxTicksLimit: 6 }
                        },
                        y: {
                            grid: { color: '#333' },
                            ticks: { color: '#888' }
                        }
                    }
                }
            });

        } catch (error) {
            console.error('Error:', error);
            alert('Failed to fetch weather data: ' + error.message);
        } finally {
            btn.disabled = false;
            btn.textContent = 'Get Forecast';
        }
    });
}

// Historical Data Logic
if (getHistoryBtn) {
    getHistoryBtn.addEventListener('click', async () => {
        const lat = document.getElementById('latitude').value;
        const lon = document.getElementById('longitude').value;
        const start = document.getElementById('startDate').value;
        const end = document.getElementById('endDate').value;
        const tilt = document.getElementById('panelTilt').value || 0;
        const azimuth = document.getElementById('panelAzimuth').value || 0;
        const btn = getHistoryBtn;

        if (!lat || !lon || !start || !end) {
            alert('Please select location and date range.');
            return;
        }

        const activeChips = Array.from(document.querySelectorAll('.param-chip.active'));
        if (activeChips.length === 0) {
            alert('Please select at least one parameter to visualize.');
            return;
        }

        const paramsList = activeChips.map(chip => chip.getAttribute('data-param')).join(',');

        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

        try {
            const params = new URLSearchParams({
                latitude: lat,
                longitude: lon,
                start_date: start,
                end_date: end,
                hourly: paramsList,
                timezone: 'auto',
                tilt: tilt,
                azimuth: azimuth
            });

            const response = await fetch(`https://archive-api.open-meteo.com/v1/archive?${params.toString()}`);
            const data = await response.json();

            if (data.error) throw new Error(data.reason || 'Error fetching historical data');

            // Store data for download
            lastFetchedData = {
                data: data,
                activeChips: activeChips,
                location: { lat, lon },
                dateRange: { start, end }
            };

            document.getElementById('dashboardContent').classList.remove('hidden');

            const times = data.hourly.time.map(t => {
                const date = new Date(t);
                return date.toLocaleDateString() + ' ' + date.getHours().toString().padStart(2, '0') + ':00';
            });

            // Categorize parameters
            const categories = {
                solar: [],
                wind: [],
                atmosphere: [],
                other: []
            };

            activeChips.forEach(chip => {
                const param = chip.getAttribute('data-param');
                const label = chip.getAttribute('data-label');
                const rawData = data.hourly[param];

                if (param.includes('radiation') || param.includes('irradiance')) {
                    categories.solar.push({ param, label, rawData });
                } else if (param.includes('wind')) {
                    categories.wind.push({ param, label, rawData });
                } else if (param.includes('temperature') || param.includes('humidity') || 
                          param.includes('pressure') || param.includes('precipitation') || 
                          param.includes('dew_point') || param.includes('cloud')) {
                    categories.atmosphere.push({ param, label, rawData });
                } else {
                    categories.other.push({ param, label, rawData });
                }
            });

            destroyCharts();

            // Hide all chart containers first
            document.querySelectorAll('[id$="ChartContainer"]').forEach(container => {
                container.classList.add('hidden');
            });

            // Create charts for each category
            if (categories.solar.length > 0) {
                createCategoryChart('solar', 'solarChart', categories.solar, times);
                document.getElementById('solarChartContainer').classList.remove('hidden');
            }

            if (categories.wind.length > 0) {
                createCategoryChart('wind', 'windChart', categories.wind, times);
                document.getElementById('windChartContainer').classList.remove('hidden');
            }

            if (categories.atmosphere.length > 0) {
                createCategoryChart('atmosphere', 'atmosphereChart', categories.atmosphere, times);
                document.getElementById('atmosphereChartContainer').classList.remove('hidden');
            }

            if (categories.other.length > 0) {
                createCategoryChart('combined', 'weatherChart', categories.other, times);
                document.getElementById('combinedChartContainer').classList.remove('hidden');
            }

        } catch (error) {
            console.error('Error:', error);
            alert('Failed to fetch history: ' + error.message);
        } finally {
            btn.disabled = false;
            btn.innerHTML = 'Visualize History';
        }
    });
}

// Function to create category-specific charts
function createCategoryChart(categoryKey, canvasId, categoryData, times) {
    const datasets = categoryData.map(item => {
        const { param, label, rawData } = item;
        
        let color = '#fff';
        let type = 'line';
        let fill = false;
        let tension = 0.3;

        // Solar parameters (Yellow/Gold)
        if (categoryKey === 'solar') {
            if (param.includes('direct_normal_irradiance')) color = '#ca8a04';
            else if (param.includes('global_tilted_irradiance')) color = '#facc15';
            else if (param.includes('diffuse')) color = '#fde047';
            else color = '#eab308';
            fill = true;
        }
        // Wind parameters (Green)
        else if (categoryKey === 'wind') {
            if (param.includes('gusts')) { color = '#059669'; tension = 0.1; }
            else if (param.includes('direction')) { color = '#6ee7b7'; type = 'scatter'; }
            else if (param.includes('80m')) color = '#047857';
            else color = '#10b981';
        }
        // Atmosphere parameters (Blue/Orange)
        else if (categoryKey === 'atmosphere') {
            if (param.includes('temperature') || param.includes('dew_point')) color = '#f97316';
            else if (param.includes('humidity') || param.includes('moisture')) color = '#3b82f6';
            else if (param.includes('precipitation') || param.includes('rain') || param.includes('showers')) {
                color = '#60a5fa'; type = 'bar';
            }
            else if (param.includes('pressure')) color = '#9ca3af';
            else if (param.includes('cloud')) { color = '#d1d5db'; fill = true; }
            else color = '#8b5cf6';
        }

        return {
            label: getParameterWithUnit(param, label),
            data: rawData,
            borderColor: color,
            backgroundColor: type === 'bar' || fill ? (fill ? color + '40' : color) : 'transparent',
            type: type,
            borderWidth: 2,
            pointRadius: 0,
            tension: tension,
            fill: fill
        };
    });

    // Determine y-axis title based on category and parameters
    let yAxisTitle = 'Value';
    if (categoryKey === 'solar') {
        yAxisTitle = 'Solar Radiation (W/m²)';
    } else if (categoryKey === 'wind') {
        const hasDirection = categoryData.some(item => item.param.includes('direction'));
        const hasSpeed = categoryData.some(item => item.param.includes('speed') || item.param.includes('gusts'));
        if (hasDirection && hasSpeed) {
            yAxisTitle = 'Speed (m/s) / Direction (°)';
        } else if (hasDirection) {
            yAxisTitle = 'Wind Direction (°)';
        } else if (hasSpeed) {
            yAxisTitle = 'Wind Speed (m/s)';
        }
    } else if (categoryKey === 'atmosphere') {
        // For atmosphere, we might have mixed units, so keep it general
        yAxisTitle = 'Atmospheric Parameters';
    }

    const ctx = document.getElementById(canvasId).getContext('2d');
    chartInstances[categoryKey] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: times,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#fff' }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#888', maxTicksLimit: 12 }
                },
                y: {
                    grid: { color: '#333' },
                    ticks: { color: '#888' },
                    title: {
                        display: true,
                        text: yAxisTitle,
                        color: '#888',
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// Quick Date Presets
document.querySelectorAll('.quick-date').forEach(btn => {
    btn.addEventListener('click', () => {
        const range = btn.dataset.range;
        const today = new Date();
        let start = new Date();

        if (range === '7') start.setDate(today.getDate() - 7);
        if (range === '30') start.setDate(today.getDate() - 30);
        if (range === 'ytd') start = new Date(today.getFullYear(), 0, 1);
        if (range === '1y') start.setFullYear(today.getFullYear() - 1);

        document.getElementById('endDate').value = today.toISOString().split('T')[0];
        document.getElementById('startDate').value = start.toISOString().split('T')[0];
    });
});

// Analysis Profiles
document.querySelectorAll('.profile-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const profile = btn.dataset.profile;
        const chips = document.querySelectorAll('.param-chip');

        // Reset all
        chips.forEach(c => {
            c.classList.remove('active', 'bg-orange-500', 'text-white', 'border-orange-500');
            c.classList.add('bg-[#333]', 'text-gray-300', 'border-gray-600');
        });

        const selectParams = (params) => {
            chips.forEach(c => {
                if (params.includes(c.dataset.param)) {
                    c.click();
                }
            });
        };

        if (profile === 'solar') {
            selectParams(['global_tilted_irradiance', 'direct_normal_irradiance', 'temperature_2m']);
            const tiltInput = document.getElementById('panelTilt');
            if (tiltInput.value == 0) tiltInput.value = 35;
        }
        else if (profile === 'wind') {
            selectParams(['wind_speed_10m', 'wind_speed_80m', 'wind_gusts_10m', 'wind_direction_10m']);
        }
        else if (profile === 'atmosphere') {
            selectParams(['temperature_2m', 'relative_humidity_2m', 'surface_pressure', 'precipitation']);
        }

        setTimeout(() => document.getElementById('getHistoryBtn').click(), 100);
    });
});

// Download Functionality
const downloadBtn = document.getElementById('downloadBtn');
if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        if (!lastFetchedData) {
            alert('No data available for download. Please fetch historical data first.');
            return;
        }

        const { data, activeChips, location, dateRange } = lastFetchedData;
        
        let csvContent = '';
        
        // Add metadata
        csvContent += `# Weather Data Export\n`;
        csvContent += `# Location: ${location.lat}, ${location.lon}\n`;
        csvContent += `# Date Range: ${dateRange.start} to ${dateRange.end}\n`;
        csvContent += `# Generated: ${new Date().toISOString()}\n`;
        csvContent += `\n`;
        
        // Create headers
        const headers = ['DateTime'];
        const parameterColumns = [];
        
        activeChips.forEach(chip => {
            const param = chip.getAttribute('data-param');
            const label = chip.getAttribute('data-label');
            const labelWithUnit = getParameterWithUnit(param, label || param);
            headers.push(labelWithUnit);
            parameterColumns.push(param);
        });
        
        csvContent += headers.join(',') + '\n';
        
        // Add data rows
        if (data.hourly && data.hourly.time) {
            data.hourly.time.forEach((time, index) => {
                const row = [time];
                parameterColumns.forEach(param => {
                    const value = data.hourly[param] ? data.hourly[param][index] : '';
                    row.push(value !== null && value !== undefined ? value : '');
                });
                csvContent += row.join(',') + '\n';
            });
        }
        
        // Download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            
            const startDate = dateRange.start.replace(/-/g, '');
            const endDate = dateRange.end.replace(/-/g, '');
            const filename = `weather_data_${startDate}_${endDate}.csv`;
            link.setAttribute('download', filename);
            
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Show success message
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = '<i class="fas fa-check mr-2"></i> Downloaded!';
            downloadBtn.classList.add('bg-green-800');
            downloadBtn.classList.remove('bg-green-600');
            
            setTimeout(() => {
                downloadBtn.innerHTML = originalText;
                downloadBtn.classList.remove('bg-green-800');
                downloadBtn.classList.add('bg-green-600');
            }, 2000);
        }
    });
}
