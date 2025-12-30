// Example test file for Weather Dashboard
// Add your test framework (Jest, Mocha, etc.) and run tests

// Test: getWeatherDesc function
function testGetWeatherDesc() {
  const result = getWeatherDesc(0);
  console.assert(result.desc === 'Clear sky', 'Clear sky test failed');
  console.assert(result.icon === 'fa-sun', 'Sun icon test failed');
  console.log('✓ getWeatherDesc tests passed');
}

// Test: getParameterUnit function
function testGetParameterUnit() {
  const temp = getParameterUnit('temperature_2m');
  console.assert(temp === '°C', 'Temperature unit test failed');
  
  const wind = getParameterUnit('wind_speed_10m');
  console.assert(wind === 'm/s', 'Wind unit test failed');
  
  const precip = getParameterUnit('precipitation');
  console.assert(precip === 'mm', 'Precipitation unit test failed');
  
  console.log('✓ getParameterUnit tests passed');
}

// Test: getParameterWithUnit function
function testGetParameterWithUnit() {
  const result = getParameterWithUnit('temperature_2m', 'Temp');
  console.assert(result === 'Temp (°C)', 'Parameter with unit test failed');
  console.log('✓ getParameterWithUnit tests passed');
}

// Run all tests
function runTests() {
  console.log('Running Weather Dashboard Tests...\n');
  testGetWeatherDesc();
  testGetParameterUnit();
  testGetParameterWithUnit();
  console.log('\n✓ All tests passed!');
}

// Export for use in test frameworks
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { testGetWeatherDesc, testGetParameterUnit, testGetParameterWithUnit, runTests };
}
