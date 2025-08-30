// utils/dataProcessing.js
export const processData = async () => {
  try {
    const response = await fetch('Electric_Vehicle_Population_Data.csv');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const csvText = await response.text();

    const lines = csvText.split('\n');
    const headers = lines[0].split(',').map(header => header.trim());

    const data = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Handle commas inside quotes
      const values = [];
      let inQuote = false;
      let currentValue = '';
      for (let char of line) {
        if (char === '"') {
          inQuote = !inQuote;
        } else if (char === ',' && !inQuote) {
          values.push(currentValue.trim());
          currentValue = '';
        } else {
          currentValue += char;
        }
      }
      values.push(currentValue.trim());

      const entry = {};
      headers.forEach((header, index) => {
        entry[header] = values[index] ? values[index].replace(/^"|"$/g, '') : '';
      });

      // Parse numbers
      if (entry['Model Year']) entry['Model Year'] = parseInt(entry['Model Year'], 10);
      if (entry['Electric Range']) entry['Electric Range'] = parseInt(entry['Electric Range'], 10);
      if (entry['Base MSRP']) entry['Base MSRP'] = parseInt(entry['Base MSRP'], 10);
      if (entry['Legislative District']) entry['Legislative District'] = parseInt(entry['Legislative District'], 10);

      data.push(entry);
    }
    return data;
  } catch (error) {
    console.error('Error loading CSV data:', error);
    throw error;
  }
};

export const getTopMakes = (data) => {
  const makeCount = {};
  data.forEach(vehicle => {
    const make = vehicle.Make;
    if (make) makeCount[make] = (makeCount[make] || 0) + 1;
  });
  return Object.entries(makeCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }));
};

export const getVehicleTypeData = (data) => {
  const typeCount = {};
  data.forEach(vehicle => {
    const type = vehicle['Electric Vehicle Type'];
    if (type) typeCount[type] = (typeCount[type] || 0) + 1;
  });
  return Object.entries(typeCount).map(([type, count]) => ({ type, count }));
};

export const getYearlyTrends = (data) => {
  const yearCount = {};
  data.forEach(vehicle => {
    const year = vehicle['Model Year'];
    if (year && !isNaN(year) && year > 1900 && year < 2100) {
      yearCount[year] = (yearCount[year] || 0) + 1;
    }
  });
  return Object.entries(yearCount)
    .sort(([a], [b]) => parseInt(a, 10) - parseInt(b, 10))
    .map(([year, count]) => ({ year: parseInt(year, 10), count }));
};

export const getTopCounties = (data) => {
  const countyCount = {};
  data.forEach(vehicle => {
    const county = vehicle.County;
    if (county) countyCount[county] = (countyCount[county] || 0) + 1;
  });
  return Object.entries(countyCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }));
};

export const getAverageElectricRange = (data) => {
  let totalRange = 0;
  let count = 0;
  data.forEach(vehicle => {
    const range = vehicle['Electric Range'];
    if (range && !isNaN(range) && range > 0) {
      totalRange += range;
      count++;
    }
  });
  return count > 0 ? (totalRange / count).toFixed(0) : 'N/A';
};