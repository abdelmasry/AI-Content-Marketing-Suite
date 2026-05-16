type IconProps = {
  name: string;
  filled?: boolean;
  className?: string;
  size?: number;
};

const Icon = ({ name, filled = false, className = '', size }: IconProps) => (
  <span
    className={`material-symbols-outlined leading-none ${className}`}
    style={{
      fontVariationSettings: filled ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
      ...(size ? { fontSize: size } : {}),
    }}
  >
    {name}
  </span>
);

export default Icon;
