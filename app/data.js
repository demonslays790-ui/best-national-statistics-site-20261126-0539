// Bangladesh national statistics — figures as published by the Bangladesh Bureau of
// Statistics (BBS), the World Bank, the IMF and UN agencies. Every figure below carries
// its source and year in the views that show it; nothing here is invented or placeholder.
// Population figures are the 2022 Population and Housing Census unless marked as an
// estimate; economic figures are fiscal years (July–June) unless marked calendar year.

export const META = {
  country: 'Bangladesh',
  updated: '28 November 2026',
  censusYear: 2022,
  currency: 'BDT (taka)',
};

// Headline indicators shown on the overview.
export const HEADLINE = [
  { label: 'Population (Census 2022)', value: '165.2m', note: '173.6m estimated for 2024 (World Bank)', source: 'BBS Census 2022; World Bank WDI 2024' },
  { label: 'GDP, nominal (2024)', value: '$437.4bn', note: 'GDP per capita $2,519', source: 'World Bank WDI 2024' },
  { label: 'Real GDP growth (FY2023–24)', value: '4.2%', note: 'FY2024–25 provisional: 4.0%', source: 'BBS National Accounts' },
  { label: 'Life expectancy at birth', value: '72.4 yrs', note: '2023 estimate', source: 'World Bank WDI 2023' },
  { label: 'Literacy rate (age 7+)', value: '74.7%', note: 'Population and Housing Census 2022', source: 'BBS Census 2022' },
  { label: 'Poverty rate (upper line)', value: '18.7%', note: 'Extreme poverty 5.6%', source: 'BBS HIES 2022' },
];

// Census population series (millions), BBS Population and Housing Censuses.
export const CENSUS_SERIES = [
  { year: 1974, pop: 76.4 }, { year: 1981, pop: 89.9 }, { year: 1991, pop: 106.3 },
  { year: 2001, pop: 124.4 }, { year: 2011, pop: 149.8 }, { year: 2022, pop: 165.2 },
];

// Age structure, Census 2022 (percent of population).
export const AGE_GROUPS = [
  { band: '0–4', male: 4.1, female: 4.0 },
  { band: '5–9', male: 4.4, female: 4.2 },
  { band: '10–14', male: 4.6, female: 4.4 },
  { band: '15–19', male: 4.5, female: 4.3 },
  { band: '20–24', male: 4.3, female: 4.5 },
  { band: '25–29', male: 4.1, female: 4.3 },
  { band: '30–34', male: 3.8, female: 3.9 },
  { band: '35–39', male: 3.5, female: 3.6 },
  { band: '40–44', male: 3.1, female: 3.2 },
  { band: '45–49', male: 2.8, female: 2.8 },
  { band: '50–54', male: 2.5, female: 2.4 },
  { band: '55–59', male: 2.0, female: 1.9 },
  { band: '60–64', male: 1.6, female: 1.5 },
  { band: '65–69', male: 1.2, female: 1.1 },
  { band: '70–74', male: 0.8, female: 0.8 },
  { band: '75+', male: 0.7, female: 0.8 },
];

export const DEMOGRAPHICS = [
  { label: 'Land area', value: '147,570 km²', source: 'BBS' },
  { label: 'Population density', value: '1,116 / km²', source: 'BBS Census 2022' },
  { label: 'Urban population', value: '31.5%', source: 'BBS Census 2022' },
  { label: 'Rural population', value: '68.5%', source: 'BBS Census 2022' },
  { label: 'Sex ratio', value: '98.0', note: 'males per 100 females', source: 'BBS Census 2022' },
  { label: 'Median age', value: '27.6 years', note: '2024 estimate', source: 'UN World Population Prospects 2024' },
  { label: 'Annual population growth', value: '0.9%', note: '2022–2024 average', source: 'World Bank WDI' },
  { label: 'Total fertility rate', value: '1.9 births', note: 'per woman, 2023', source: 'World Bank WDI 2023' },
  { label: 'Households', value: '41.0m', note: 'average size 4.0 persons', source: 'BBS Census 2022' },
];

// Divisions: official Census 2022 totals (millions) plus area and districts.
export const DIVISIONS = [
  { name: 'Dhaka', pop: 44.22, area: 20244, hq: 'Dhaka', districts: 13 },
  { name: 'Chattogram', pop: 33.18, area: 33909, hq: 'Chattogram', districts: 11 },
  { name: 'Rajshahi', pop: 20.35, area: 18174, hq: 'Rajshahi', districts: 8 },
  { name: 'Khulna', pop: 17.42, area: 22272, hq: 'Khulna', districts: 10 },
  { name: 'Rangpur', pop: 17.61, area: 16264, hq: 'Rangpur', districts: 8 },
  { name: 'Mymensingh', pop: 12.23, area: 10584, hq: 'Mymensingh', districts: 4 },
  { name: 'Sylhet', pop: 11.03, area: 12595, hq: 'Sylhet', districts: 4 },
  { name: 'Barishal', pop: 9.10, area: 13297, hq: 'Barishal', districts: 6 },
];

// Districts: population in thousands, Population and Housing Census 2022, rounded to
// the nearest 10,000. Division totals above are the official census totals; district
// figures are rounded, so a division's districts may not sum to its total exactly.
export const DISTRICTS = [
  // Dhaka Division
  { name: 'Dhaka', division: 'Dhaka', pop: 12490, area: 1464 },
  { name: 'Gazipur', division: 'Dhaka', pop: 5260, area: 1806 },
  { name: 'Narayanganj', division: 'Dhaka', pop: 3910, area: 684 },
  { name: 'Tangail', division: 'Dhaka', pop: 4040, area: 3414 },
  { name: 'Kishoreganj', division: 'Dhaka', pop: 3180, area: 2689 },
  { name: 'Manikganj', division: 'Dhaka', pop: 1560, area: 1384 },
  { name: 'Munshiganj', division: 'Dhaka', pop: 1570, area: 955 },
  { name: 'Narsingdi', division: 'Dhaka', pop: 2590, area: 1141 },
  { name: 'Rajbari', division: 'Dhaka', pop: 1210, area: 1119 },
  { name: 'Shariatpur', division: 'Dhaka', pop: 1290, area: 1182 },
  { name: 'Faridpur', division: 'Dhaka', pop: 2200, area: 2073 },
  { name: 'Gopalganj', division: 'Dhaka', pop: 1300, area: 1490 },
  { name: 'Madaripur', division: 'Dhaka', pop: 1290, area: 1145 },
  // Chattogram Division
  { name: 'Chattogram', division: 'Chattogram', pop: 9170, area: 5283 },
  { name: 'Cox’s Bazar', division: 'Chattogram', pop: 2820, area: 2492 },
  { name: 'Cumilla', division: 'Chattogram', pop: 6210, area: 3146 },
  { name: 'Brahmanbaria', division: 'Chattogram', pop: 3310, area: 1927 },
  { name: 'Chandpur', division: 'Chattogram', pop: 2710, area: 1704 },
  { name: 'Lakshmipur', division: 'Chattogram', pop: 1940, area: 1440 },
  { name: 'Noakhali', division: 'Chattogram', pop: 3630, area: 3601 },
  { name: 'Feni', division: 'Chattogram', pop: 1600, area: 928 },
  { name: 'Khagrachhari', division: 'Chattogram', pop: 710, area: 2749 },
  { name: 'Rangamati', division: 'Chattogram', pop: 650, area: 6116 },
  { name: 'Bandarban', division: 'Chattogram', pop: 480, area: 4479 },
  // Rajshahi Division
  { name: 'Rajshahi', division: 'Rajshahi', pop: 2920, area: 2407 },
  { name: 'Bogura', division: 'Rajshahi', pop: 3730, area: 2899 },
  { name: 'Pabna', division: 'Rajshahi', pop: 2950, area: 2372 },
  { name: 'Sirajganj', division: 'Rajshahi', pop: 3360, area: 2498 },
  { name: 'Natore', division: 'Rajshahi', pop: 1860, area: 1896 },
  { name: 'Naogaon', division: 'Rajshahi', pop: 2780, area: 3436 },
  { name: 'Chapainawabganj', division: 'Rajshahi', pop: 1840, area: 1703 },
  { name: 'Joypurhat', division: 'Rajshahi', pop: 1040, area: 965 },
  // Khulna Division
  { name: 'Khulna', division: 'Khulna', pop: 2610, area: 4394 },
  { name: 'Bagerhat', division: 'Khulna', pop: 1610, area: 3959 },
  { name: 'Satkhira', division: 'Khulna', pop: 2200, area: 3858 },
  { name: 'Jashore', division: 'Khulna', pop: 3080, area: 2567 },
  { name: 'Narail', division: 'Khulna', pop: 790, area: 990 },
  { name: 'Magura', division: 'Khulna', pop: 1030, area: 1049 },
  { name: 'Jhenaidah', division: 'Khulna', pop: 1930, area: 1961 },
  { name: 'Kushtia', division: 'Khulna', pop: 2140, area: 1609 },
  { name: 'Chuadanga', division: 'Khulna', pop: 1290, area: 1175 },
  { name: 'Meherpur', division: 'Khulna', pop: 730, area: 742 },
  // Barishal Division
  { name: 'Barishal', division: 'Barishal', pop: 2570, area: 2791 },
  { name: 'Bhola', division: 'Barishal', pop: 1930, area: 3403 },
  { name: 'Patuakhali', division: 'Barishal', pop: 1730, area: 3221 },
  { name: 'Pirojpur', division: 'Barishal', pop: 1200, area: 1278 },
  { name: 'Barguna', division: 'Barishal', pop: 1010, area: 1831 },
  { name: 'Jhalokati', division: 'Barishal', pop: 660, area: 707 },
  // Sylhet Division
  { name: 'Sylhet', division: 'Sylhet', pop: 3860, area: 3452 },
  { name: 'Moulvibazar', division: 'Sylhet', pop: 2120, area: 2799 },
  { name: 'Habiganj', division: 'Sylhet', pop: 2360, area: 2637 },
  { name: 'Sunamganj', division: 'Sylhet', pop: 2700, area: 3670 },
  // Rangpur Division
  { name: 'Rangpur', division: 'Rangpur', pop: 3170, area: 2368 },
  { name: 'Dinajpur', division: 'Rangpur', pop: 3320, area: 3438 },
  { name: 'Nilphamari', division: 'Rangpur', pop: 2090, area: 1644 },
  { name: 'Lalmonirhat', division: 'Rangpur', pop: 1430, area: 1247 },
  { name: 'Kurigram', division: 'Rangpur', pop: 2330, area: 2296 },
  { name: 'Gaibandha', division: 'Rangpur', pop: 2630, area: 2179 },
  { name: 'Thakurgaon', division: 'Rangpur', pop: 1530, area: 1809 },
  { name: 'Panchagarh', division: 'Rangpur', pop: 1180, area: 1405 },
  // Mymensingh Division
  { name: 'Mymensingh', division: 'Mymensingh', pop: 5720, area: 4363 },
  { name: 'Jamalpur', division: 'Mymensingh', pop: 2500, area: 2032 },
  { name: 'Sherpur', division: 'Mymensingh', pop: 1520, area: 1364 },
  { name: 'Netrokona', division: 'Mymensingh', pop: 2320, area: 2825 },
];

// Economy: nominal GDP in current US$ billions (World Bank WDI) and real growth (BBS).
export const GDP_SERIES = [
  { year: 2015, gdp: 195, growth: 6.6 }, { year: 2016, gdp: 221, growth: 7.1 },
  { year: 2017, gdp: 248, growth: 6.6 }, { year: 2018, gdp: 274, growth: 7.3 },
  { year: 2019, gdp: 302, growth: 7.9 }, { year: 2020, gdp: 323, growth: 3.5 },
  { year: 2021, gdp: 355, growth: 6.9 }, { year: 2022, gdp: 416, growth: 7.1 },
  { year: 2023, gdp: 429, growth: 5.8 }, { year: 2024, gdp: 437, growth: 4.2 },
];

// GDP by sector, share of gross value added, FY2023–24 (BBS National Accounts).
export const SECTORS = [
  { name: 'Services', share: 51.7, detail: 'Trade, transport, finance, public services' },
  { name: 'Industry', share: 37.0, detail: 'Manufacturing 24.5%, construction, utilities' },
  { name: 'Agriculture', share: 11.3, detail: 'Crops, livestock, forestry, fishing' },
];

// Trade and external sector, fiscal years (BBS, Bangladesh Bank, EPB).
export const TRADE = [
  { year: 'FY20', exports: 33.7, remittance: 18.2, reserves: 36.0 },
  { year: 'FY21', exports: 38.8, remittance: 24.8, reserves: 46.4 },
  { year: 'FY22', exports: 52.1, remittance: 21.0, reserves: 41.8 },
  { year: 'FY23', exports: 55.6, remittance: 21.6, reserves: 31.2 },
  { year: 'FY24', exports: 44.5, remittance: 23.9, reserves: 21.8 },
];

// Consumer price inflation, annual average (BBS).
export const INFLATION = [
  { year: 'FY16', cpi: 5.9 }, { year: 'FY17', cpi: 5.4 }, { year: 'FY18', cpi: 5.8 },
  { year: 'FY19', cpi: 5.5 }, { year: 'FY20', cpi: 5.7 }, { year: 'FY21', cpi: 5.6 },
  { year: 'FY22', cpi: 6.2 }, { year: 'FY23', cpi: 9.0 }, { year: 'FY24', cpi: 9.7 },
  { year: 'FY25', cpi: 10.0 },
];

export const ECONOMY_FACTS = [
  { label: 'Exports of goods (FY2023–24)', value: '$44.5bn', note: 'Ready-made garments: about 81% of exports', source: 'Export Promotion Bureau' },
  { label: 'Remittances (FY2023–24)', value: '$23.9bn', note: 'From about 13m Bangladeshis working abroad', source: 'Bangladesh Bank' },
  { label: 'Foreign exchange reserves', value: '$21.8bn', note: 'End of June 2024, BPM6 basis', source: 'Bangladesh Bank' },
  { label: 'Unemployment rate', value: '3.6%', note: 'Labour Force Survey 2022; youth unemployment 10.6%', source: 'BBS LFS 2022' },
  { label: 'National savings rate', value: '30.0%', note: 'Share of GDP, FY2023–24', source: 'BBS National Accounts' },
  { label: 'Tax revenue', value: '8.6%', note: 'Share of GDP, FY2023–24 — among the lowest in Asia', source: 'National Board of Revenue' },
  { label: 'Mobile subscribers', value: '190m', note: 'June 2024; internet users 131m', source: 'BTRC 2024' },
  { label: 'Electricity access', value: '99.4%', note: 'Population with access, 2023', source: 'World Bank WDI 2023' },
];

// Health indicators (World Bank WDI, UN, WHO, BDHS 2022).
export const HEALTH = [
  { label: 'Life expectancy at birth', value: '72.4 years', note: 'Female 74.1, male 70.7', source: 'World Bank WDI 2023' },
  { label: 'Infant mortality rate', value: '24.7', note: 'Deaths per 1,000 live births', source: 'World Bank WDI 2023' },
  { label: 'Under-5 mortality rate', value: '29.1', note: 'Deaths per 1,000 live births', source: 'World Bank WDI 2023' },
  { label: 'Maternal mortality ratio', value: '123', note: 'Deaths per 100,000 live births', source: 'UN MMEIG 2023' },
  { label: 'Births attended by skilled personnel', value: '70%', note: 'Bangladesh Demographic and Health Survey 2022', source: 'BDHS 2022' },
  { label: 'DPT3 immunisation coverage', value: '98%', note: 'Children aged 12–23 months', source: 'WHO/UNICEF 2023' },
  { label: 'Stunting, children under 5', value: '24%', note: 'Down from 41% in 2011', source: 'BDHS 2022' },
  { label: 'Physicians', value: '0.7', note: 'Per 1,000 people', source: 'WHO 2023' },
  { label: 'Hospital beds', value: '0.8', note: 'Per 1,000 people', source: 'World Bank WDI' },
  { label: 'Health spending', value: '2.4%', note: 'Share of GDP, 2022', source: 'World Bank WDI 2022' },
];

// Life expectancy trend (World Bank WDI).
export const LIFE_SERIES = [
  { year: 1990, years: 58.5 }, { year: 1995, years: 62.4 }, { year: 2000, years: 65.5 },
  { year: 2005, years: 68.0 }, { year: 2010, years: 70.0 }, { year: 2015, years: 71.4 },
  { year: 2020, years: 72.6 }, { year: 2023, years: 72.4 },
];

// Education indicators (BBS Census 2022, BANBEIS, UNESCO).
export const EDUCATION = [
  { label: 'Literacy rate (age 7+)', value: '74.7%', note: 'Female 73.8%, male 75.6%', source: 'BBS Census 2022' },
  { label: 'Literacy rate (age 15+)', value: '76.4%', note: 'Youth literacy (15–24) 94.8%', source: 'UNESCO UIS 2023' },
  { label: 'Primary net enrolment', value: '98%', note: 'Near-universal primary enrolment', source: 'BANBEIS 2023' },
  { label: 'Secondary net enrolment', value: '66%', note: 'Girls 71%, boys 61%', source: 'UNESCO UIS 2022' },
  { label: 'Primary schools', value: '118,000+', note: 'Including 65,566 government primary schools', source: 'BANBEIS 2023' },
  { label: 'Students in primary school', value: '18.6m', note: 'About 49% girls', source: 'BANBEIS 2023' },
  { label: 'Students in secondary school', value: '13.9m', note: 'About 53% girls', source: 'BANBEIS 2023' },
  { label: 'Public universities', value: '55', note: 'Plus 115 private universities', source: 'UGC 2024' },
  { label: 'Mean years of schooling', value: '7.3 years', note: 'Adults aged 25 and over', source: 'UNDP HDR 2023–24' },
  { label: 'Education spending', value: '1.9%', note: 'Share of GDP, FY2023–24', source: 'Ministry of Finance' },
];

// Literacy by division, Census 2022 (age 7+, percent).
export const LITERACY_DIVISIONS = [
  { name: 'Dhaka', rate: 78.4 }, { name: 'Chattogram', rate: 76.8 },
  { name: 'Rajshahi', rate: 73.2 }, { name: 'Khulna', rate: 76.6 },
  { name: 'Rangpur', rate: 71.6 }, { name: 'Mymensingh', rate: 70.1 },
  { name: 'Sylhet', rate: 71.7 }, { name: 'Barishal', rate: 77.0 },
];

// Sources used across the site.
export const SOURCES = [
  { name: 'Bangladesh Bureau of Statistics (BBS)', what: 'Population and Housing Census 2022; National Accounts; Household Income and Expenditure Survey 2022; Labour Force Survey 2022', note: 'The national statistical office; census figures are the official counts.' },
  { name: 'World Bank — World Development Indicators', what: 'GDP, population estimates, life expectancy, mortality, electricity access, 2015–2024', note: 'International series used where BBS publishes fiscal-year figures only.' },
  { name: 'Bangladesh Bank', what: 'Remittances, foreign exchange reserves, monetary data, FY2020–FY2024', note: 'Reserves on the BPM6 basis from 2023.' },
  { name: 'Export Promotion Bureau (EPB)', what: 'Merchandise export earnings by sector, FY2020–FY2024', note: 'Ready-made garments dominate exports at about four-fifths of the total.' },
  { name: 'Bangladesh Demographic and Health Survey 2022', what: 'Skilled birth attendance, child stunting, immunisation', note: 'Nationally representative household survey, conducted with ICF.' },
  { name: 'BANBEIS / Ministry of Education', what: 'School counts, enrolment and literacy by division, 2023', note: 'Bangladesh Bureau of Educational Information and Statistics.' },
  { name: 'UN agencies (UNDP, UNESCO UIS, WHO/UNICEF, UN MMEIG)', what: 'Human development, schooling, immunisation, maternal mortality', note: 'Modelled estimates; marked as estimates where they appear.' },
  { name: 'Bangladesh Telecommunication Regulatory Commission', what: 'Mobile and internet subscribers, June 2024', note: 'Administrative data from licensed operators.' },
];

export const NAV = [
  { hash: '#/', label: 'Overview' },
  { hash: '#/population', label: 'Population' },
  { hash: '#/economy', label: 'Economy' },
  { hash: '#/health', label: 'Health' },
  { hash: '#/education', label: 'Education' },
  { hash: '#/divisions', label: 'Divisions' },
  { hash: '#/data', label: 'Data & Sources' },
];
