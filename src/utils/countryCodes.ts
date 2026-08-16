export interface CountryInfo {
  name: string;
  code: string;
  dialCode: string;
  flag: string;
}

export const COUNTRY_CODES: CountryInfo[] = [
  { name: 'Nigeria', code: 'NG', dialCode: '+234', flag: '🇳🇬' },
  { name: 'United Kingdom', code: 'GB', dialCode: '+44', flag: '🇬🇧' },
  { name: 'United States', code: 'US', dialCode: '+1', flag: '🇺🇸' },
  { name: 'Canada', code: 'CA', dialCode: '+1', flag: '🇨🇦' },
  { name: 'Ghana', code: 'GH', dialCode: '+233', flag: '🇬🇭' },
  { name: 'South Africa', code: 'ZA', dialCode: '+27', flag: '🇿🇦' },
  { name: 'Kenya', code: 'KE', dialCode: '+254', flag: '🇰🇪' },
  { name: 'Cameroon', code: 'CM', dialCode: '+237', flag: '🇨🇲' },
  { name: 'Liberia', code: 'LR', dialCode: '+231', flag: '🇱🇷' },
  { name: 'Sierra Leone', code: 'SL', dialCode: '+232', flag: '🇸🇱' },
  { name: 'Uganda', code: 'UG', dialCode: '+256', flag: '🇺🇬' },
  { name: 'Tanzania', code: 'TZ', dialCode: '+255', flag: '🇹🇿' },
  { name: 'Rwanda', code: 'RW', dialCode: '+250', flag: '🇷🇼' },
  { name: 'Gambia', code: 'GM', dialCode: '+220', flag: '🇬🇲' },
  { name: 'Benin', code: 'BJ', dialCode: '+229', flag: '🇧🇯' },
  { name: 'Togo', code: 'TG', dialCode: '+228', flag: '🇹🇬' },
  { name: 'Ivory Coast', code: 'CI', dialCode: '+225', flag: '🇨🇮' },
  { name: 'United Arab Emirates', code: 'AE', dialCode: '+971', flag: '🇦🇪' },
  { name: 'Australia', code: 'AU', dialCode: '+61', flag: '🇦🇺' },
  { name: 'Germany', code: 'DE', dialCode: '+49', flag: '🇩🇪' },
  { name: 'France', code: 'FR', dialCode: '+33', flag: '🇫🇷' },
  { name: 'Ireland', code: 'IE', dialCode: '+353', flag: '🇮🇪' },
  { name: 'Italy', code: 'IT', dialCode: '+39', flag: '🇮🇹' },
  { name: 'Spain', code: 'ES', dialCode: '+34', flag: '🇪🇸' },
  { name: 'Netherlands', code: 'NL', dialCode: '+31', flag: '🇳🇱' },
  { name: 'Belgium', code: 'BE', dialCode: '+32', flag: '🇧🇪' },
  { name: 'Switzerland', code: 'CH', dialCode: '+41', flag: '🇨🇭' },
  { name: 'India', code: 'IN', dialCode: '+91', flag: '🇮🇳' },
  { name: 'China', code: 'CN', dialCode: '+86', flag: '🇨🇳' },
  { name: 'Brazil', code: 'BR', dialCode: '+55', flag: '🇧🇷' },
  { name: 'Jamaica', code: 'JM', dialCode: '+1876', flag: '🇯🇲' },
  { name: 'Trinidad and Tobago', code: 'TT', dialCode: '+1868', flag: '🇹🇹' },
];

export const DEFAULT_COUNTRY = COUNTRY_CODES[0]; // Nigeria

/**
 * Splits a full international phone number into { dialCode, nationalNumber, country }
 */
export function parsePhoneNumber(fullPhone?: string | null): {
  country: CountryInfo;
  dialCode: string;
  nationalNumber: string;
} {
  if (!fullPhone || !fullPhone.trim()) {
    return {
      country: DEFAULT_COUNTRY,
      dialCode: DEFAULT_COUNTRY.dialCode,
      nationalNumber: '',
    };
  }

  const cleaned = fullPhone.trim();

  // Sort dial codes by length descending so longer dial codes match first (e.g. +1876 before +1)
  const sortedCountries = [...COUNTRY_CODES].sort((a, b) => b.dialCode.length - a.dialCode.length);

  for (const c of sortedCountries) {
    if (cleaned.startsWith(c.dialCode)) {
      const nationalNumber = cleaned.slice(c.dialCode.length).trim();
      return {
        country: c,
        dialCode: c.dialCode,
        nationalNumber,
      };
    }
  }

  // Handle local 0... numbers assuming default country (Nigeria)
  if (cleaned.startsWith('0')) {
    return {
      country: DEFAULT_COUNTRY,
      dialCode: DEFAULT_COUNTRY.dialCode,
      nationalNumber: cleaned.slice(1),
    };
  }

  // Default fallback
  return {
    country: DEFAULT_COUNTRY,
    dialCode: DEFAULT_COUNTRY.dialCode,
    nationalNumber: cleaned,
  };
}

/**
 * Formats a phone number for display with flag emoji and spacing
 */
export function formatPhoneNumber(fullPhone?: string | null): {
  flag: string;
  dialCode: string;
  formatted: string;
  countryName: string;
} {
  const { country, dialCode, nationalNumber } = parsePhoneNumber(fullPhone);
  if (!nationalNumber) {
    return {
      flag: country.flag,
      dialCode: country.dialCode,
      formatted: fullPhone || '',
      countryName: country.name,
    };
  }

  return {
    flag: country.flag,
    dialCode,
    formatted: `${dialCode} ${nationalNumber}`,
    countryName: country.name,
  };
}
