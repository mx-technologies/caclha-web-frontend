import React, { useState, useEffect, useRef } from 'react';
import { COUNTRY_CODES, CountryInfo, DEFAULT_COUNTRY, parsePhoneNumber } from '../../utils/countryCodes';
import { ChevronDown, Search, Check } from 'lucide-react';

interface PhoneInputProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  id?: string;
}

export default function PhoneInput({
  value = '',
  onChange,
  placeholder = '801 234 5678',
  disabled = false,
  required = false,
  className = '',
  id,
}: PhoneInputProps) {
  const [selectedCountry, setSelectedCountry] = useState<CountryInfo>(DEFAULT_COUNTRY);
  const [nationalNumber, setNationalNumber] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync internal state when external value changes
  useEffect(() => {
    const parsed = parsePhoneNumber(value);
    setSelectedCountry(parsed.country);
    setNationalNumber(parsed.nationalNumber);
  }, [value]);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleCountrySelect = (country: CountryInfo) => {
    setSelectedCountry(country);
    setIsOpen(false);
    setSearchQuery('');
    const fullNumber = nationalNumber.trim() ? `${country.dialCode} ${nationalNumber.trim()}` : '';
    onChange(fullNumber);
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value.replace(/[^0-9\s-]/g, '');
    // If user typed leading 0, strip it if dialCode is already applied
    if (input.startsWith('0') && input.length > 1) {
      input = input.substring(1);
    }
    setNationalNumber(input);
    const fullNumber = input.trim() ? `${selectedCountry.dialCode} ${input.trim()}` : '';
    onChange(fullNumber);
  };

  const filteredCountries = COUNTRY_CODES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.dialCode.includes(searchQuery) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`relative flex items-center ${className}`} ref={dropdownRef}>
      {/* Country Flag & Dial Code Trigger */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1.5 px-3 py-2.5 bg-neutral-950 border border-neutral-900 rounded-l-xl text-neutral-200 text-xs font-semibold hover:border-neutral-800 hover:bg-neutral-900/60 focus:outline-none transition-all shrink-0 select-none"
        title={`${selectedCountry.name} (${selectedCountry.dialCode})`}
      >
        <span className="text-base leading-none">{selectedCountry.flag}</span>
        <span className="font-mono text-neutral-300 text-[11px]">{selectedCountry.dialCode}</span>
        <ChevronDown className="w-3 h-3 text-neutral-500" />
      </button>

      {/* National Number Input */}
      <input
        id={id}
        type="tel"
        required={required}
        disabled={disabled}
        placeholder={placeholder}
        value={nationalNumber}
        onChange={handleNumberChange}
        className="w-full bg-neutral-950 border border-l-0 border-neutral-900 text-neutral-200 text-xs rounded-r-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
      />

      {/* Country Selector Dropdown Popover */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1.5 w-72 max-h-72 bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-100">
          {/* Search Header */}
          <div className="p-2.5 border-b border-neutral-800/80 bg-neutral-950/60 flex items-center space-x-2">
            <Search className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Search country or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-neutral-200 text-xs placeholder-neutral-500 focus:outline-none"
            />
          </div>

          {/* Country List */}
          <div className="overflow-y-auto divide-y divide-neutral-900/50 p-1">
            {filteredCountries.length === 0 ? (
              <div className="p-3 text-center text-xs text-neutral-500">No country found</div>
            ) : (
              filteredCountries.map((c) => {
                const isSelected = selectedCountry.code === c.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => handleCountrySelect(c)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl text-left hover:bg-neutral-800/80 transition-colors ${
                      isSelected ? 'bg-neutral-800/60 text-white font-bold' : 'text-neutral-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      <span className="text-base leading-none">{c.flag}</span>
                      <span className="truncate">{c.name}</span>
                    </div>
                    <div className="flex items-center space-x-2 shrink-0">
                      <span className="text-neutral-500 font-mono text-[11px]">{c.dialCode}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
