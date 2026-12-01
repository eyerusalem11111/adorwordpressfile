import React, { useState } from 'react';
import { validatePassword, generateStrongPassword } from '../utils/passwordUtils';
import { Check, X, KeyRound, Eye, EyeOff } from 'lucide-react';

interface PasswordValidatorFieldProps {
  value: string;
  onChange: (value: string) => void;
  onSuggestPassword?: (value: string) => void;
  label?: string;
  placeholder?: string;
  id?: string;
  showSuggestions?: boolean;
}

export const PasswordValidatorField: React.FC<PasswordValidatorFieldProps> = ({
  value,
  onChange,
  onSuggestPassword,
  label = 'Password',
  placeholder = 'Enter strong password (8-24 chars)',
  id = 'password-field',
  showSuggestions = true,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const check = validatePassword(value);

  const handleSuggest = () => {
    const strong = generateStrongPassword();
    onChange(strong);
    if (onSuggestPassword) {
      onSuggestPassword(strong);
    }
    setShowPassword(true);
  };

  return (
    <div className="space-y-1.5 text-[#004AAD]">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="block text-xs font-bold text-[#004AAD]">
          {label}
        </label>
        {showSuggestions && (
          <button
            type="button"
            onClick={handleSuggest}
            className="text-[11px] font-bold text-[#004AAD] hover:underline flex items-center gap-1 transition-colors"
            title="Generate a cryptographically secure 12-char password"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#004AAD]" />
            <span>Suggest Strong Password</span>
          </button>
        )}
      </div>

      <div className="relative">
        <input
          id={id}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={24}
          className="w-full px-3.5 py-2 text-xs rounded-xl border-2 border-[#004AAD] bg-white text-[#004AAD] pr-10 focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#004AAD] hover:opacity-80"
          tabIndex={-1}
        >
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>

      {/* Real-time Checklist */}
      <div className="p-2.5 rounded-xl bg-white border-2 border-[#004AAD] text-[11px] space-y-1 text-[#004AAD]">
        <p className="font-black text-[#004AAD] text-[10px] uppercase tracking-wider mb-0.5">
          Password Security Rules:
        </p>
        <div className="grid grid-cols-2 gap-1 text-[10px] text-[#004AAD]">
          <div className="flex items-center gap-1.5">
            {check.hasMinMaxLen ? (
              <Check className="w-3.5 h-3.5 text-[#004AAD] font-bold shrink-0" />
            ) : (
              <X className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
            )}
            <span className="text-[#004AAD] font-bold">
              Length 8-24 chars ({value.length}/24)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {check.hasUpper ? (
              <Check className="w-3.5 h-3.5 text-[#004AAD] font-bold shrink-0" />
            ) : (
              <X className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
            )}
            <span className="text-[#004AAD] font-bold">
              Capital Letter (A-Z)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {check.hasLower ? (
              <Check className="w-3.5 h-3.5 text-[#004AAD] font-bold shrink-0" />
            ) : (
              <X className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
            )}
            <span className="text-[#004AAD] font-bold">
              Small Letter (a-z)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {check.hasSpecial ? (
              <Check className="w-3.5 h-3.5 text-[#004AAD] font-bold shrink-0" />
            ) : (
              <X className="w-3.5 h-3.5 text-[#004AAD] shrink-0" />
            )}
            <span className="text-[#004AAD] font-bold">
              Special Symbol (!@#$...)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
