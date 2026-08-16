import React from 'react';
import { formatPhoneNumber } from '../../utils/countryCodes';

interface PhoneDisplayProps {
  phone?: string | null;
  showFlag?: boolean;
  clickable?: boolean;
  className?: string;
  fallbackText?: string;
}

export default function PhoneDisplay({
  phone,
  showFlag = true,
  clickable = true,
  className = '',
  fallbackText = 'No phone',
}: PhoneDisplayProps) {
  if (!phone || !phone.trim()) {
    return <span className={`text-neutral-500 text-xs ${className}`}>{fallbackText}</span>;
  }

  const { flag, formatted, countryName } = formatPhoneNumber(phone);

  const content = (
    <span className={`inline-flex items-center space-x-1.5 font-mono text-xs ${className}`} title={`${countryName}: ${phone}`}>
      {showFlag && <span className="text-sm leading-none select-none">{flag}</span>}
      <span className="text-neutral-300 group-hover:text-white transition-colors">{formatted}</span>
    </span>
  );

  if (clickable) {
    return (
      <a
        href={`tel:${phone.replace(/\s+/g, '')}`}
        onClick={(e) => e.stopPropagation()}
        className="group inline-flex items-center hover:underline decoration-neutral-600 transition-colors"
      >
        {content}
      </a>
    );
  }

  return content;
}
