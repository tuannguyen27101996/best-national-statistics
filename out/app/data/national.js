// World Bank World Development Indicators for Viet Nam, updated 11 November 2026.
// Rates are rounded to two decimals from the published series. People and dollars are whole numbers.

const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

function series(fields) {
  return { years, fromZero: false, digits: 1, ...fields };
}

export const population = series({
  id: 'population',
  label: 'Population',
  unit: 'people',
  kind: 'people',
  digits: 0,
  source: 'World Bank, World Development Indicators, SP.POP.TOTL. Mid-year estimates. The chart axis does not start at zero.',
  values: [92823254, 94000117, 95176977, 96237319, 97173776, 98079191, 98935098, 99680655, 100352192, 100987686],
});

export const urban = series({
  id: 'urban',
  label: 'Urban population',
  unit: 'percent of people',
  kind: 'percent',
  digits: 2,
  fromZero: false,
  source: 'World Bank, World Development Indicators, SP.URB.TOTL.IN.ZS.',
  values: [32.38, 32.85, 33.36, 33.94, 34.62, 35.57, 36.65, 37.55, 38.13, 38.49],
});

export const life = series({
  id: 'life',
  label: 'Life expectancy at birth',
  unit: 'years',
  kind: 'years',
  digits: 2,
  source: 'World Bank, World Development Indicators, SP.DYN.LE00.IN.',
  values: [73.96, 73.98, 74.03, 74.1, 74.21, 75.38, 74.15, 74.5, 74.59, 74.74],
});

export const growth = series({
  id: 'growth',
  label: 'GDP growth',
  unit: 'percent',
  kind: 'percent',
  digits: 2,
  fromZero: true,
  source: 'World Bank, World Development Indicators, NY.GDP.MKTP.KD.ZG. Annual percent.',
  values: [6.99, 6.69, 6.94, 7.47, 7.36, 2.87, 2.55, 8.54, 4.98, 7.04],
});

export const gdp = series({
  id: 'gdp',
  label: 'GDP',
  unit: 'current US dollars',
  kind: 'dollars',
  digits: 0,
  fromZero: true,
  source: 'World Bank, World Development Indicators, NY.GDP.MKTP.CD. Current US dollars.',
  values: [239258328382, 257096001178, 281353605987, 310106478395, 334365270497, 346615738538, 366474752771, 413445230669, 433805036898, 476324572784],
});

export const income = series({
  id: 'income',
  label: 'GDP per person',
  unit: 'current US dollars',
  kind: 'usd',
  digits: 0,
  fromZero: true,
  source: 'World Bank, World Development Indicators, NY.GDP.PCAP.CD. Current US dollars.',
  values: [2578, 2735, 2956, 3222, 3441, 3534, 3704, 4148, 4323, 4717],
});

export const prices = series({
  id: 'prices',
  label: 'Consumer price inflation',
  unit: 'percent',
  kind: 'percent',
  digits: 2,
  fromZero: true,
  source: 'World Bank, World Development Indicators, FP.CPI.TOTL.ZG. Annual percent.',
  values: [0.63, 2.67, 3.52, 3.54, 2.8, 3.22, 1.83, 3.16, 3.25, 3.62],
});

export const jobless = series({
  id: 'jobless',
  label: 'Unemployment',
  unit: 'percent of the labour force',
  kind: 'percent',
  digits: 2,
  fromZero: true,
  source: 'International Labour Organization estimate via the World Bank, SL.UEM.TOTL.ZS.',
  values: [1.85, 1.85, 1.87, 1.16, 1.68, 2.1, 2.38, 1.57, 1.65, 1.6],
});

export const decade = [population, urban, life, growth, gdp, income, prices, jobless];
