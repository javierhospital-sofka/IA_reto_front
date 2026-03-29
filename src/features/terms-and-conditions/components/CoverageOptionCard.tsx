import type { CoverageOption } from '../api/terms.api';

interface CoverageOptionCardProps {
  label: string;
  option: CoverageOption;
  disabled?: boolean;
  onToggle: (coverageCode: string) => void;
}

export function CoverageOptionCard({ disabled, label, onToggle, option }: CoverageOptionCardProps) {
  return (
    <label className={`coverage-toggle${option.aplicar ? ' coverage-toggle--active' : ''}`}>
      <input
        type="checkbox"
        checked={option.aplicar}
        disabled={disabled}
        onChange={() => onToggle(option.cobertura)}
      />
      <span className="coverage-toggle__label">{label}</span>
      <span className="coverage-toggle__status">{option.aplicar ? 'Activa' : 'Inactiva'}</span>
    </label>
  );
}