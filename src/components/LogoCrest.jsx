export default function LogoCrest({ light = false, variant = 'full', className = '' }) {
  if (variant === 'icon') {
    return (
      <img
        src={light ? '/pk-icon-light.png' : '/pk-icon.png'}
        alt="PKARTHICK ASSOCIATES Monogram"
        className={`h-9 w-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <img
      src={light ? '/pk-logo-light.png' : '/pk-logo.png'}
      alt="PKARTHICK ASSOCIATES — Accounting, Tax Consultancy & Business Advisory"
      className={`h-11 sm:h-12 w-auto object-contain select-none ${className}`}
    />
  );
}
