/* Pragya India working locations — 20 districts across 9 states.
   Coordinates are approximate district headquarters (decimal degrees). */
window.WORK_STATES = {
  "Assam":            { color: "#d9480f", capital: "Dispur",  region: "North-East",            note: "All three lie on the north bank of the Brahmaputra, along the Arunachal Pradesh foothills." },
  "Bihar":            { color: "#2f9e44", capital: "Patna",   region: "East – Gangetic plain", note: "Both are in the Kosi/Seemanchal belt of north-east Bihar near the Nepal border; flood-prone." },
  "Madhya Pradesh":   { color: "#7048e8", capital: "Bhopal",  region: "Central India",         note: "Jhabua is at MP's western edge, next to Gujarat and Rajasthan's Dungarpur/Banswara." },
  "Rajasthan":        { color: "#c2255c", capital: "Jaipur",  region: "North-West",            note: "Udaipur and Dungarpur are neighbours in southern Rajasthan (Mewar–Vagad), Aravalli hills." },
  "Haryana":          { color: "#1c7ed6", capital: "Chandigarh", region: "North – NCR",        note: "Nuh lies in south Haryana, within the National Capital Region, about 70 km south of Delhi." },
  "Uttarakhand":      { color: "#0c8599", capital: "Dehradun (winter) · Gairsain (summer)", region: "North – Himalaya", note: "Chamoli, Rudraprayag and Uttarkashi in Garhwal; Pithoragarh in Kumaon." },
  "West Bengal":      { color: "#e67700", capital: "Kolkata", region: "East – Gangetic delta", note: "Kolkata and the two 24 Parganas districts form the Kolkata metro and Sundarbans region." },
  "Himachal Pradesh": { color: "#5c940d", capital: "Shimla (summer) · Dharamshala (winter)", region: "North – Himalaya", note: "Chamba, Kangra and Lahaul & Spiti cover north-western and northern HP." },
  "Meghalaya":        { color: "#862e9c", capital: "Shillong", region: "North-East",           note: "East Khasi Hills holds the state capital, Shillong." }
};

window.WORK_LOCATIONS = [
  { id: 1,  state: "Assam", district: "Biswanath", hq: "Biswanath Chariali", lat: 26.73, lon: 93.15, area: 1750,  info: "Carved out of Sonitpur in 2015; on the north bank of the Brahmaputra, borders Arunachal Pradesh; tea-garden belt." },
  { id: 2,  state: "Assam", district: "Lakhimpur", hq: "North Lakhimpur", lat: 27.24, lon: 94.10, area: 3089,  info: "North bank of the Brahmaputra at the foot of the Arunachal hills; flood-prone (Ranganadi, Subansiri); rice & tea." },
  { id: 3,  state: "Assam", district: "Sonitpur", hq: "Tezpur", lat: 26.63, lon: 92.80, area: 3467, info: "Tezpur is a major town of central Assam; Nameri National Park; borders Arunachal Pradesh." },
  { id: 4,  state: "Bihar", district: "Araria", hq: "Araria", lat: 26.15, lon: 87.45, area: 2781, info: "Seemanchal region of north-east Bihar; shares an international border with Nepal; Kosi flood plain." },
  { id: 5,  state: "Bihar", district: "Madhepura", hq: "Madhepura", lat: 25.92, lon: 86.79, area: 1734, info: "Kosi region of north Bihar; flood-prone alluvial plain; agriculture-based economy." },
  { id: 6,  state: "Madhya Pradesh", district: "Jhabua", hq: "Jhabua", lat: 22.77, lon: 74.59, area: 3355, info: "Western MP; tribal-majority (Bhil, Bhilala); borders Gujarat and Rajasthan; known for the Bhagoria festival." },
  { id: 7,  state: "Rajasthan", district: "Dungarpur", hq: "Dungarpur", lat: 23.84, lon: 73.71, area: 3709, info: "Vagad region of southern Rajasthan; tribal-majority district; borders Gujarat; Aravalli foothills." },
  { id: 8,  state: "Rajasthan", district: "Udaipur", hq: "Udaipur", lat: 24.58, lon: 73.71, area: 11864, info: "Mewar region; 'City of Lakes' (Pichola, Fateh Sagar); Aravalli hills; large tribal population in the south." },
  { id: 9,  state: "Haryana", district: "Nuh", hq: "Nuh", lat: 28.10, lon: 77.00, area: 1414, info: "Formerly Mewat district (renamed 2016); NITI Aayog Aspirational District; part of NCR, south of Gurugram." },
  { id: 10, state: "Uttarakhand", district: "Chamoli", hq: "Gopeshwar", lat: 30.41, lon: 79.32, area: 7864, info: "Garhwal division; borders Tibet (China); Badrinath, Valley of Flowers, Hemkund; Alaknanda valley." },
  { id: 11, state: "Uttarakhand", district: "Pithoragarh", hq: "Pithoragarh", lat: 29.58, lon: 80.22, area: 7235, info: "Kumaon division; borders Nepal and Tibet (China); route to Kailash-Mansarovar via Lipulekh." },
  { id: 12, state: "Uttarakhand", district: "Rudraprayag", hq: "Rudraprayag", lat: 30.28, lon: 78.98, area: 1974, info: "Garhwal division; Kedarnath shrine; confluence of the Alaknanda and Mandakini rivers." },
  { id: 13, state: "Uttarakhand", district: "Uttarkashi", hq: "Uttarkashi", lat: 30.73, lon: 78.45, area: 8029, info: "Garhwal division; borders Tibet (China) and HP; Gangotri & Yamunotri shrines; source of the Ganga (Bhagirathi)." },
  { id: 14, state: "West Bengal", district: "Kolkata", hq: "Kolkata", lat: 22.57, lon: 88.36, area: 206, info: "State capital on the Hooghly river; India's third-largest urban agglomeration; major port city." },
  { id: 15, state: "West Bengal", district: "North 24 Parganas", hq: "Barasat", lat: 22.72, lon: 88.48, area: 4042, info: "Borders Bangladesh; includes Salt Lake & Dum Dum; part of the Sundarbans in the south; dense population." },
  { id: 16, state: "West Bengal", district: "South 24 Parganas", hq: "Alipore", lat: 22.53, lon: 88.33, area: 6295, info: "Largest district of West Bengal by area; Sundarbans mangroves & Bay of Bengal coast; Sagar Island (Gangasagar)." },
  { id: 17, state: "Himachal Pradesh", district: "Chamba", hq: "Chamba", lat: 32.55, lon: 76.13, area: 6480, info: "North-west HP on the Ravi river; borders Jammu & Kashmir; Pangi & Bharmour tribal areas; Dalhousie." },
  { id: 18, state: "Himachal Pradesh", district: "Lahaul and Spiti", label: "Lahaul & Spiti", hq: "Keylong", lat: 32.57, lon: 77.03, area: 14030, info: "HP's largest district by area; cold desert; borders Ladakh and Tibet (China); Atal Tunnel." },
  { id: 19, state: "Himachal Pradesh", district: "Kangra", hq: "Dharamshala", lat: 32.22, lon: 76.32, area: 5748, info: "Most populous district of HP; Dhauladhar range; Dharamshala/McLeodganj; Kangra tea & valley." },
  { id: 20, state: "Meghalaya", district: "East Khasi Hills", hq: "Shillong", lat: 25.58, lon: 91.89, area: 2849, info: "Contains Shillong (state capital); Sohra (Cherrapunji), among the wettest places on Earth; Khasi hills plateau." }
];
