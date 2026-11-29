// China in Numbers — the figures behind the site.
//
// Every number below comes from an official release, named beside it.
// Headline figures are from the National Bureau of Statistics (NBS)
// "Statistical Communiqué of the People's Republic of China on the 2024
// National Economic and Social Development" (28 February 2025), unless a
// different source is named. Money is in yuan (CNY) unless stated otherwise.
// Figures are the preliminary estimates as published in that communiqué.

export const META = {
  country: 'China',
  edition: '2024 edition',
  referenceDate: '31 December 2024',
  headlineSource: 'National Bureau of Statistics of China, Statistical Communiqué on the 2024 National Economic and Social Development, 28 February 2025',
  updated: '28 February 2025',
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  {
    id: 'gdp',
    label: 'Gross domestic product',
    value: '¥134.91 trillion',
    change: '+5.0% real growth',
    note: 'Preliminary estimate, 2024. Second-largest economy in the world.',
    source: 'NBS Statistical Communiqué 2024',
  },
  {
    id: 'population',
    label: 'Population (year-end)',
    value: '1,408.28 million',
    change: '−1.39 million on 2023',
    note: 'Third straight year of decline. 51.1% male, 48.9% female.',
    source: 'NBS Statistical Communiqué 2024',
  },
  {
    id: 'gdp-per-capita',
    label: 'GDP per capita',
    value: '¥95,749',
    change: '+5.1% on 2023',
    note: 'Up 5.1% in real terms; the economy passed ¥130 trillion for the first time.',
    source: 'NBS Statistical Communiqué 2024',
  },
  {
    id: 'income',
    label: 'Disposable income per capita',
    value: '¥41,314',
    change: '+5.3% nominal, +5.1% real',
    note: 'Urban ¥54,188; rural ¥23,119.',
    source: 'NBS Statistical Communiqué 2024',
  },
  {
    id: 'unemployment',
    label: 'Urban surveyed unemployment',
    value: '5.1%',
    change: '−0.1 pp on 2023 (annual average)',
    note: '12.56 million new jobs created in urban areas.',
    source: 'NBS Statistical Communiqué 2024',
  },
  {
    id: 'rd',
    label: 'R&D expenditure',
    value: '¥3.61 trillion',
    change: '+8.3% on 2023 · 2.68% of GDP',
    note: 'Research and development spending kept growing faster than GDP.',
    source: 'NBS Statistical Communiqué 2024',
  },
];

// GDP at current prices, trillion yuan, as first published each year.
export const GDP_SERIES = [
  { year: 2015, gdp: 68.89, growth: 6.9 },
  { year: 2016, gdp: 74.64, growth: 6.8 },
  { year: 2017, gdp: 83.2, growth: 6.9 },
  { year: 2018, gdp: 91.93, growth: 6.7 },
  { year: 2019, gdp: 98.65, growth: 6.0 },
  { year: 2020, gdp: 101.36, growth: 2.2 },
  { year: 2021, gdp: 114.92, growth: 8.6 },
  { year: 2022, gdp: 120.47, growth: 3.0 },
  { year: 2023, gdp: 126.06, growth: 5.2 },
  { year: 2024, gdp: 134.91, growth: 5.0 },
];

// Value added by industry, 2024, billion yuan.
export const SECTORS = [
  { name: 'Primary industry', note: 'Agriculture, forestry, animal husbandry, fishery', value: 9141.4, growth: 3.5, share: 6.8 },
  { name: 'Secondary industry', note: 'Industry and construction', value: 49208.7, growth: 5.3, share: 36.5 },
  { name: 'Tertiary industry', note: 'Services', value: 76558.3, growth: 5.0, share: 56.7 },
];

// Year-end population, million persons.
export const POPULATION_SERIES = [
  { year: 2015, total: 1374.62 },
  { year: 2016, total: 1382.71 },
  { year: 2017, total: 1390.08 },
  { year: 2018, total: 1395.38 },
  { year: 2019, total: 1400.05 },
  { year: 2020, total: 1411.78 },
  { year: 2021, total: 1412.6 },
  { year: 2022, total: 1411.75 },
  { year: 2023, total: 1409.67 },
  { year: 2024, total: 1408.28 },
];

// Age structure at the end of 2024, million persons.
export const AGE_GROUPS = [
  { group: '0–15 years', value: 239.99, share: 17.0 },
  { group: '16–59 years', value: 857.98, share: 60.9 },
  { group: '60 years and over', value: 310.31, share: 22.0 },
  { group: '65 years and over', value: 220.23, share: 15.6, subset: true },
];

export const VITAL = [
  { label: 'Births', value: '9.54 million', rate: '6.77‰ birth rate' },
  { label: 'Deaths', value: '10.93 million', rate: '7.76‰ death rate' },
  { label: 'Natural growth', value: '−1.39 million', rate: '−0.99‰ natural growth rate' },
  { label: 'Life expectancy', value: '79.0 years', rate: '2024 · National Health Commission' },
];

export const URBAN = [
  { label: 'Urban resident population', value: '943.36 million', share: '67.0% of total' },
  { label: 'Rural resident population', value: '464.92 million', share: '33.0% of total' },
  { label: 'Urbanisation rate', value: '67.00%', share: '+0.84 pp on 2023' },
  { label: 'Urban employed persons', value: '473.45 million', share: 'of 734.39 million employed in total' },
];

// GDP by province, 2024, billion yuan. Source: provincial statistical
// communiqués, January–February 2025.
export const PROVINCES = [
  { name: 'Guangdong', gdp: 141633, growth: 3.5 },
  { name: 'Jiangsu', gdp: 137008, growth: 5.8 },
  { name: 'Shandong', gdp: 98166, growth: 5.7 },
  { name: 'Zhejiang', gdp: 90194, growth: 5.5 },
  { name: 'Sichuan', gdp: 64649, growth: 5.7 },
  { name: 'Henan', gdp: 63510, growth: 5.1 },
  { name: 'Hubei', gdp: 60013, growth: 5.8 },
  { name: 'Fujian', gdp: 57702, growth: 5.5 },
  { name: 'Shanghai', gdp: 53935, growth: 5.0 },
  { name: 'Hunan', gdp: 53211, growth: 4.8 },
  { name: 'Anhui', gdp: 50625, growth: 5.4 },
  { name: 'Beijing', gdp: 49846, growth: 5.2 },
];

// Trade, consumption and industry, 2024.
export const TRADE = [
  { label: 'Goods trade, total', value: '¥43,846.3 billion', change: '+5.0%' },
  { label: 'Goods exports', value: '¥25,454.5 billion', change: '+7.1%' },
  { label: 'Goods imports', value: '¥18,391.8 billion', change: '+2.3%' },
  { label: 'Goods trade surplus', value: '¥7,062.7 billion', change: 'exports minus imports' },
  { label: 'Services trade, total', value: '¥7,524.5 billion', change: '+14.4%' },
];

export const CONSUMPTION = [
  { label: 'Retail sales of consumer goods', value: '¥48,789.5 billion', change: '+3.5%' },
  { label: 'of which: goods', value: '¥43,217.7 billion', change: '+3.2%' },
  { label: 'of which: catering', value: '¥5,571.8 billion', change: '+5.3%' },
  { label: 'Urban retail sales', value: '¥42,116.6 billion', change: '+3.4%' },
  { label: 'Rural retail sales', value: '¥6,672.9 billion', change: '+4.3%' },
  { label: 'Fixed asset investment', value: '¥51,437.4 billion', change: '+3.2%' },
];

export const INDUSTRY = [
  { label: 'Grain output', value: '706.50 million tonnes', change: '+1.6% — a record harvest' },
  { label: 'of which: corn', value: '294.92 million tonnes', change: '+2.1%' },
  { label: 'of which: rice', value: '207.53 million tonnes', change: '+0.5%' },
  { label: 'of which: wheat', value: '140.10 million tonnes', change: '+2.6%' },
  { label: 'New energy vehicle output', value: '13.17 million units', change: '+38.7%' },
  { label: 'Clean-energy power generation', value: '3.71 trillion kWh', change: '+16.4%' },
  { label: 'Value added of industry above designated size', value: '—', change: '+5.8%' },
  { label: 'High-tech manufacturing value added', value: '—', change: '+8.9%' },
];

export const MONEY = [
  { label: 'Consumer prices (CPI)', value: '+0.2%', note: 'annual average change, 2024' },
  { label: 'Foreign exchange reserves', value: 'US$3,202.4 billion', note: 'end of 2024' },
  { label: 'Broad money (M2)', value: '¥313.53 trillion', note: '+7.3% on end-2023' },
  { label: 'High-speed rail in operation', value: '48,000 km', note: 'end of 2024 · railway network 162,000 km' },
];

// Sources page: every figure's origin.
export const SOURCES = [
  {
    title: 'National Bureau of Statistics of China — Statistical Communiqué on the 2024 National Economic and Social Development',
    date: '28 February 2025',
    covers: 'GDP and growth, industry shares, population and age structure, births and deaths, urbanisation, employment and unemployment, income, retail sales, fixed asset investment, trade in goods and services, grain output, R&D, prices.',
    url: 'stats.gov.cn',
  },
  {
    title: 'National Bureau of Statistics of China — preliminary annual data release',
    date: '17 January 2025',
    covers: 'The same headline 2024 figures as first announced: GDP ¥134,908.4 billion, grain 706.50 million tonnes, retail sales ¥48,789.5 billion.',
    url: 'stats.gov.cn',
  },
  {
    title: 'Provincial bureaus of statistics — 2024 statistical communiqués',
    date: 'January–February 2025',
    covers: 'Provincial GDP and growth for the twelve provinces in the Provinces table.',
    url: 'Provincial statistical bureaus',
  },
  {
    title: 'National Health Commission — 2024 health statistics',
    date: '2025',
    covers: 'Life expectancy at birth, 79.0 years.',
    url: 'nhc.gov.cn',
  },
];

export const NOTES = [
  'GDP growth rates are at constant prices; GDP levels are at current prices.',
  'The 2024 GDP level shown here is the preliminary estimate (¥134,908.4 billion) published in the February 2025 communiqué. The NBS final verification (December 2025) put it at ¥134,806.6 billion, with growth unchanged at 5.0%.',
  'GDP by year before 2024 is as first published in each year; the 2023 level was later revised to ¥129.43 trillion in the fifth national economic census.',
  'Population figures are year-end resident population and exclude Hong Kong, Macao and Taiwan.',
  'The 65-and-over group is a subset of the 60-and-over group, not an additional group.',
  '“Above designated size” means industrial enterprises with annual main business revenue of ¥20 million or more.',
];
