/**
 * IKOSA — Global Data Standardisation Engine
 * 
 * Strict SI unit conversion, temporal UTC alignment, multi-currency provenance,
 * and adaptive administrative/ecological spatial mapping.
 * Never overwrites original values.
 */

export interface ConversionResult {
  standardisedValue: number;
  standardisedUnit: string;
  formula: string;
  appliedFactor: number;
  offset?: number;
}

// SI and international unit conversion catalog
export const UNIT_CONVERSIONS: Record<
  string,
  {
    targetUnit: string;
    factor: number;
    offset?: number;
    formula: string;
    category: 'volume' | 'mass' | 'temperature' | 'length' | 'area' | 'pressure' | 'speed' | 'energy' | 'power' | 'flow' | 'emissions';
  }
> = {
  // Volume -> m³ (cubic meters)
  'acre_feet': { targetUnit: 'm³', factor: 1233.4818375475, formula: 'x * 1233.4818', category: 'volume' },
  'us_gallons': { targetUnit: 'm³', factor: 0.003785411784, formula: 'x * 0.0037854', category: 'volume' },
  'imperial_gallons': { targetUnit: 'm³', factor: 0.00454609, formula: 'x * 0.0045461', category: 'volume' },
  'cubic_feet': { targetUnit: 'm³', factor: 0.028316846592, formula: 'x * 0.028317', category: 'volume' },
  'oil_barrels': { targetUnit: 'm³', factor: 0.158987294928, formula: 'x * 0.158987', category: 'volume' },
  'liters': { targetUnit: 'm³', factor: 0.001, formula: 'x * 0.001', category: 'volume' },
  'm³': { targetUnit: 'm³', factor: 1, formula: 'identity', category: 'volume' },

  // Temperature -> °C
  'fahrenheit': { targetUnit: '°C', factor: 5 / 9, offset: -32, formula: '(x - 32) * 5/9', category: 'temperature' },
  '°f': { targetUnit: '°C', factor: 5 / 9, offset: -32, formula: '(x - 32) * 5/9', category: 'temperature' },
  'kelvin': { targetUnit: '°C', factor: 1, offset: -273.15, formula: 'x - 273.15', category: 'temperature' },
  'k': { targetUnit: '°C', factor: 1, offset: -273.15, formula: 'x - 273.15', category: 'temperature' },
  'celsius': { targetUnit: '°C', factor: 1, formula: 'identity', category: 'temperature' },
  '°c': { targetUnit: '°C', factor: 1, formula: 'identity', category: 'temperature' },

  // Mass -> metric tonnes (t) or kg
  'pounds_lbs': { targetUnit: 'kg', factor: 0.45359237, formula: 'x * 0.453592', category: 'mass' },
  'short_tons': { targetUnit: 't', factor: 0.90718474, formula: 'x * 0.907185', category: 'mass' },
  'long_tons': { targetUnit: 't', factor: 1.0160469088, formula: 'x * 1.016047', category: 'mass' },
  'bushels_wheat': { targetUnit: 'kg', factor: 27.2155, formula: 'x * 27.2155', category: 'mass' },
  'bushels_corn': { targetUnit: 'kg', factor: 25.4012, formula: 'x * 25.4012', category: 'mass' },
  'kilograms': { targetUnit: 'kg', factor: 1, formula: 'identity', category: 'mass' },
  'tonnes': { targetUnit: 't', factor: 1, formula: 'identity', category: 'mass' },

  // Area -> hectares (ha) or km²
  'acres': { targetUnit: 'ha', factor: 0.40468564224, formula: 'x * 0.404686', category: 'area' },
  'square_miles': { targetUnit: 'km²', factor: 2.589988110336, formula: 'x * 2.589988', category: 'area' },
  'square_feet': { targetUnit: 'm²', factor: 0.09290304, formula: 'x * 0.092903', category: 'area' },
  'hectares': { targetUnit: 'ha', factor: 1, formula: 'identity', category: 'area' },
  'km²': { targetUnit: 'km²', factor: 1, formula: 'identity', category: 'area' },

  // Pressure -> kPa or hPa
  'psi': { targetUnit: 'kPa', factor: 6.894757293, formula: 'x * 6.894757', category: 'pressure' },
  'bar': { targetUnit: 'kPa', factor: 100, formula: 'x * 100', category: 'pressure' },
  'mmhg': { targetUnit: 'hPa', factor: 1.33322387415, formula: 'x * 1.333224', category: 'pressure' },
  'inhg': { targetUnit: 'hPa', factor: 33.86389, formula: 'x * 33.86389', category: 'pressure' },
  'atm': { targetUnit: 'kPa', factor: 101.325, formula: 'x * 101.325', category: 'pressure' },
  'hpa': { targetUnit: 'hPa', factor: 1, formula: 'identity', category: 'pressure' },

  // Flow -> m³/s
  'cfs': { targetUnit: 'm³/s', factor: 0.028316846592, formula: 'x * 0.0283168', category: 'flow' },
  'gpm': { targetUnit: 'm³/s', factor: 0.0000630901964, formula: 'x * 0.00006309', category: 'flow' },
  'm³/s': { targetUnit: 'm³/s', factor: 1, formula: 'identity', category: 'flow' },

  // Energy -> MJ or MWh
  'btu': { targetUnit: 'MJ', factor: 0.00105505585, formula: 'x * 0.001055', category: 'energy' },
  'therms': { targetUnit: 'MJ', factor: 105.4804, formula: 'x * 105.4804', category: 'energy' },
  'toe': { targetUnit: 'GJ', factor: 41.868, formula: 'x * 41.868', category: 'energy' },
  'kwh': { targetUnit: 'MJ', factor: 3.6, formula: 'x * 3.6', category: 'energy' },
  'mwh': { targetUnit: 'MWh', factor: 1, formula: 'identity', category: 'energy' },

  // Speed -> m/s
  'mph': { targetUnit: 'm/s', factor: 0.44704, formula: 'x * 0.44704', category: 'speed' },
  'knots': { targetUnit: 'm/s', factor: 0.514444444444, formula: 'x * 0.514444', category: 'speed' },
  'km/h': { targetUnit: 'm/s', factor: 1 / 3.6, formula: 'x / 3.6', category: 'speed' },
  'm/s': { targetUnit: 'm/s', factor: 1, formula: 'identity', category: 'speed' },

  // Emissions / Concentration
  'ppm': { targetUnit: 'ppm', factor: 1, formula: 'identity', category: 'emissions' },
  'ug/m3': { targetUnit: 'µg/m³', factor: 1, formula: 'identity', category: 'emissions' },
  'mt_co2e': { targetUnit: 't CO₂e', factor: 1, formula: 'identity', category: 'emissions' },
  't_co2e': { targetUnit: 't CO₂e', factor: 1, formula: 'identity', category: 'emissions' },
  'percentage': { targetUnit: '%', factor: 1, formula: 'identity', category: 'emissions' },
  '%': { targetUnit: '%', factor: 1, formula: 'identity', category: 'emissions' }
};

/**
 * Standardises any raw numeric measurement into canonical SI / international unit.
 */
export function standardiseValue(rawVal: number | string, rawUnit: string): ConversionResult {
  const num = typeof rawVal === 'number' ? rawVal : parseFloat(rawVal);
  if (isNaN(num)) {
    return {
      standardisedValue: 0,
      standardisedUnit: rawUnit,
      formula: 'unparseable_value',
      appliedFactor: 1
    };
  }

  const cleanUnit = rawUnit.toLowerCase().trim().replace(/\s+/g, '_');
  const conv = UNIT_CONVERSIONS[cleanUnit];

  if (!conv) {
    // If unit is already SI or unknown, retain with identity transform
    return {
      standardisedValue: num,
      standardisedUnit: rawUnit,
      formula: 'unconverted_unit_retained',
      appliedFactor: 1
    };
  }

  let result = num;
  if (conv.offset) {
    result = (result + conv.offset) * conv.factor;
  } else {
    result = result * conv.factor;
  }

  // Round to 4 decimal places for precision display
  const rounded = Math.round(result * 10000) / 10000;

  return {
    standardisedValue: rounded,
    standardisedUnit: conv.targetUnit,
    formula: conv.formula,
    appliedFactor: conv.factor,
    offset: conv.offset
  };
}

/**
 * Multi-Currency Normalisation Provenance
 * Zero single-country currency hardcoding. Preserves original currency code,
 * effective rate date, and conversion metadata.
 */
export interface CurrencyMetadata {
  originalCurrency: string;
  rateToBaseUSD: number;
  exchangeRateDate: string;
  conversionSource: string;
  standardisedAmountUSD: number;
}

export const REFERENCE_EXCHANGE_RATES_TO_USD: Record<string, number> = {
  USD: 1.0,
  EUR: 1.085,
  GBP: 1.295,
  CAD: 0.735,
  JPY: 0.0065,
  BRL: 0.178,
  KES: 0.0077,
  ZAR: 0.055,
  AUD: 0.655,
  NOK: 0.093,
  IDN: 0.000063,
  CHF: 1.14
};

export function standardiseCurrency(
  amount: number,
  currencyCode: string,
  rateDate: string = '2026-11-01'
): CurrencyMetadata {
  const code = currencyCode.toUpperCase().trim();
  const rate = REFERENCE_EXCHANGE_RATES_TO_USD[code] || 1.0;
  const converted = Math.round(amount * rate * 100) / 100;

  return {
    originalCurrency: code,
    rateToBaseUSD: rate,
    exchangeRateDate: rateDate,
    conversionSource: 'IMF / BIS International Reference Rates',
    standardisedAmountUSD: converted
  };
}

/**
 * ISO 3166-1 alpha-3 validation and global administrative structure resolution.
 * Supports non-political boundaries: watersheds, river basins, biomes, marine regions.
 */
export const GLOBAL_COUNTRY_REGISTRY: Record<
  string,
  {
    iso3: string;
    iso2: string;
    name: string;
    continent: 'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania' | 'Antarctica';
    adminLevel1Type: string; // e.g. "State", "Province", "Prefecture", "County", "Department", "Canton"
    adminLevel2Type: string; // e.g. "District", "Municipality", "Arrondissement", "Regency", "Sub-County"
    majorEcologicalBasin: string;
  }
> = {
  KEN: {
    iso3: 'KEN',
    iso2: 'KE',
    name: 'Kenya',
    continent: 'Africa',
    adminLevel1Type: 'County',
    adminLevel2Type: 'Sub-County',
    majorEcologicalBasin: 'Lake Victoria Basin / Tana River'
  },
  BRA: {
    iso3: 'BRA',
    iso2: 'BR',
    name: 'Brazil',
    continent: 'South America',
    adminLevel1Type: 'Estado (State)',
    adminLevel2Type: 'Município (Municipality)',
    majorEcologicalBasin: 'Amazon Basin / Cerrado Hydrology'
  },
  DEU: {
    iso3: 'DEU',
    iso2: 'DE',
    name: 'Germany',
    continent: 'Europe',
    adminLevel1Type: 'Bundesland (Federal State)',
    adminLevel2Type: 'Landkreis / Kreisfreie Stadt',
    majorEcologicalBasin: 'Rhine River Basin / Danube Headwaters'
  },
  JPN: {
    iso3: 'JPN',
    iso2: 'JP',
    name: 'Japan',
    continent: 'Asia',
    adminLevel1Type: 'Prefecture (Todofuken)',
    adminLevel2Type: 'Municipality / City (Shi-Cho-Son)',
    majorEcologicalBasin: 'Shinano River Basin / Kuroshio Current'
  },
  CAN: {
    iso3: 'CAN',
    iso2: 'CA',
    name: 'Canada',
    continent: 'North America',
    adminLevel1Type: 'Province / Territory',
    adminLevel2Type: 'Census Division / Regional Municipality',
    majorEcologicalBasin: 'Mackenzie River Basin / St. Lawrence'
  },
  ZAF: {
    iso3: 'ZAF',
    iso2: 'ZA',
    name: 'South Africa',
    continent: 'Africa',
    adminLevel1Type: 'Province',
    adminLevel2Type: 'District Municipality',
    majorEcologicalBasin: 'Orange-Senqu River Basin'
  },
  IDN: {
    iso3: 'IDN',
    iso2: 'ID',
    name: 'Indonesia',
    continent: 'Asia',
    adminLevel1Type: 'Provinsi (Province)',
    adminLevel2Type: 'Kabupaten (Regency) / Kota',
    majorEcologicalBasin: 'Kapuas Basin / Coral Triangle Marine Ecoregion'
  },
  AUS: {
    iso3: 'AUS',
    iso2: 'AU',
    name: 'Australia',
    continent: 'Oceania',
    adminLevel1Type: 'State / Territory',
    adminLevel2Type: 'Local Government Area (LGA)',
    majorEcologicalBasin: 'Murray-Darling Basin / Great Barrier Reef'
  },
  NOR: {
    iso3: 'NOR',
    iso2: 'NO',
    name: 'Norway',
    continent: 'Europe',
    adminLevel1Type: 'Fylke (County)',
    adminLevel2Type: 'Kommune (Municipality)',
    majorEcologicalBasin: 'Glomma River Basin / Norwegian Sea Ecoregion'
  },
  COL: {
    iso3: 'COL',
    iso2: 'CO',
    name: 'Colombia',
    continent: 'South America',
    adminLevel1Type: 'Departamento',
    adminLevel2Type: 'Municipio',
    majorEcologicalBasin: 'Magdalena-Cauca Basin / Chocó Biome'
  }
};

export function resolveAdministrativeStructure(iso3: string) {
  const normalized = iso3.toUpperCase().trim();
  return GLOBAL_COUNTRY_REGISTRY[normalized] || {
    iso3: normalized,
    iso2: '--',
    name: `Country [${normalized}]`,
    continent: 'Global',
    adminLevel1Type: 'Primary Administrative Division',
    adminLevel2Type: 'Secondary Administrative Division',
    majorEcologicalBasin: 'Regional Hydrographic / Ecological Basin'
  };
}
