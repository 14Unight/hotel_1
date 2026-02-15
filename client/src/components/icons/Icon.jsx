import { memo } from 'react';
import { iconPaths } from './icons.jsx';

/**
 * Icon Component - Universal SVG icon system
 * Uses thin stroke style (1.5px) with rounded caps
 * Supports animations and custom colors
 */
const Icon = memo(({
  name,
  size = 24,
  color = 'currentColor',
  strokeWidth = 1.5,
  className = '',
  animate = false,
  ...props
}) => {
  const icon = iconPaths[name];

  if (!icon) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={icon.viewBox || '0 0 24 24'}
      fill={icon.fill || 'none'}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon icon--${name} ${animate ? 'icon--animated' : ''} ${className}`}
      role="img"
      aria-label={icon.label || name}
      {...props}
    >
      {icon.title && <title>{icon.title}</title>}
      {icon.paths}
    </svg>
  );
});

Icon.displayName = 'Icon';

export default Icon;
