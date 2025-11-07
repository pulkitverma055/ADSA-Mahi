// Indian States Graph Data
const statesData = {
  states: [
    "Delhi", "Uttar Pradesh", "Haryana", "Punjab", "Rajasthan",
    "Gujarat", "Maharashtra", "Madhya Pradesh", "Karnataka", "Tamil Nadu",
    "Kerala", "Andhra Pradesh", "Telangana", "Odisha", "West Bengal",
    "Bihar", "Jharkhand", "Chhattisgarh", "Himachal Pradesh", "Uttarakhand"
  ],
  
  connections: [
    // North India
    { from: "Delhi", to: "Uttar Pradesh", distance: 450 },
    { from: "Delhi", to: "Haryana", distance: 30 },
    { from: "Delhi", to: "Rajasthan", distance: 280 },
    { from: "Delhi", to: "Uttarakhand", distance: 250 },
    { from: "Haryana", to: "Punjab", distance: 150 },
    { from: "Haryana", to: "Rajasthan", distance: 200 },
    { from: "Haryana", to: "Himachal Pradesh", distance: 200 },
    { from: "Punjab", to: "Himachal Pradesh", distance: 120 },
    { from: "Punjab", to: "Rajasthan", distance: 400 },
    { from: "Himachal Pradesh", to: "Uttarakhand", distance: 280 },
    
    // Central India
    { from: "Uttar Pradesh", to: "Madhya Pradesh", distance: 400 },
    { from: "Uttar Pradesh", to: "Bihar", distance: 300 },
    { from: "Uttar Pradesh", to: "Uttarakhand", distance: 350 },
    { from: "Uttar Pradesh", to: "Rajasthan", distance: 500 },
    { from: "Uttar Pradesh", to: "Jharkhand", distance: 450 },
    { from: "Rajasthan", to: "Gujarat", distance: 450 },
    { from: "Rajasthan", to: "Madhya Pradesh", distance: 350 },
    { from: "Madhya Pradesh", to: "Gujarat", distance: 400 },
    { from: "Madhya Pradesh", to: "Maharashtra", distance: 450 },
    { from: "Madhya Pradesh", to: "Chhattisgarh", distance: 300 },
    
    // West India
    { from: "Gujarat", to: "Maharashtra", distance: 500 },
    { from: "Maharashtra", to: "Karnataka", distance: 600 },
    { from: "Maharashtra", to: "Telangana", distance: 550 },
    { from: "Maharashtra", to: "Chhattisgarh", distance: 500 },
    
    // South India
    { from: "Karnataka", to: "Tamil Nadu", distance: 350 },
    { from: "Karnataka", to: "Kerala", distance: 300 },
    { from: "Karnataka", to: "Telangana", distance: 550 },
    { from: "Karnataka", to: "Andhra Pradesh", distance: 400 },
    { from: "Tamil Nadu", to: "Kerala", distance: 350 },
    { from: "Tamil Nadu", to: "Andhra Pradesh", distance: 400 },
    { from: "Telangana", to: "Andhra Pradesh", distance: 150 },
    { from: "Andhra Pradesh", to: "Odisha", distance: 500 },
    
    // East India
    { from: "Odisha", to: "West Bengal", distance: 450 },
    { from: "Odisha", to: "Jharkhand", distance: 400 },
    { from: "Odisha", to: "Chhattisgarh", distance: 350 },
    { from: "West Bengal", to: "Bihar", distance: 400 },
    { from: "West Bengal", to: "Jharkhand", distance: 300 },
    { from: "Bihar", to: "Jharkhand", distance: 200 },
    { from: "Jharkhand", to: "Chhattisgarh", distance: 350 }
  ],
  
  // State coordinates for visualization (approximate lat, lng)
  coordinates: {
    "Delhi": { lat: 28.6139, lng: 77.2090 },
    "Uttar Pradesh": { lat: 26.8467, lng: 80.9462 },
    "Haryana": { lat: 29.0588, lng: 76.0856 },
    "Punjab": { lat: 31.1471, lng: 75.3412 },
    "Rajasthan": { lat: 27.0238, lng: 74.2179 },
    "Gujarat": { lat: 22.2587, lng: 71.1924 },
    "Maharashtra": { lat: 19.7515, lng: 75.7139 },
    "Madhya Pradesh": { lat: 22.9734, lng: 78.6569 },
    "Karnataka": { lat: 15.3173, lng: 75.7139 },
    "Tamil Nadu": { lat: 11.1271, lng: 78.6569 },
    "Kerala": { lat: 10.8505, lng: 76.2711 },
    "Andhra Pradesh": { lat: 15.9129, lng: 79.7400 },
    "Telangana": { lat: 18.1124, lng: 79.0193 },
    "Odisha": { lat: 20.9517, lng: 85.0985 },
    "West Bengal": { lat: 22.9868, lng: 87.8550 },
    "Bihar": { lat: 25.0961, lng: 85.3131 },
    "Jharkhand": { lat: 23.6102, lng: 85.2799 },
    "Chhattisgarh": { lat: 21.2787, lng: 81.8661 },
    "Himachal Pradesh": { lat: 31.1048, lng: 77.1734 },
    "Uttarakhand": { lat: 30.0668, lng: 79.0193 }
  }
};

module.exports = statesData;