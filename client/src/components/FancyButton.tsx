import { useState, useRef, MouseEvent, ReactNode } from 'react';

export interface FancyButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function FancyButton({
  children,
  onClick,
  disabled = false,
  loading = false,
  type = 'button',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ariaLabel,
}: FancyButtonProps) {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;

    // Create ripple effect at click position
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now();

      setRipples(prev => [...prev, { x, y, id }]);

      // Add brief scale pulse for tactile feedback
      buttonRef.current.style.transform = 'scale(0.97)';
      setTimeout(() => {
        if (buttonRef.current) {
          buttonRef.current.style.transform = '';
        }
      }, 100);

      // Remove ripple after animation
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== id));
      }, 600);
    }

    onClick?.();
  };

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600
      hover:from-purple-500 hover:via-pink-500 hover:to-purple-500
      shadow-glow-purple hover:shadow-glow-purple-lg
      disabled:from-gray-700 disabled:to-gray-700
    `,
    secondary: `
      bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600
      hover:from-indigo-500 hover:via-blue-500 hover:to-indigo-500
      shadow-glow-purple hover:shadow-glow-purple-lg
      disabled:from-gray-700 disabled:to-gray-700
    `,
    danger: `
      bg-gradient-to-r from-red-600 via-pink-600 to-red-600
      hover:from-red-500 hover:via-pink-500 hover:to-red-500
      shadow-glow-pink hover:shadow-neon-pink
      disabled:from-gray-700 disabled:to-gray-700
    `,
  };

  const sizeClasses = {
    sm: 'px-4 py-2.5 text-sm rounded-xl min-h-[44px]',
    md: 'px-6 py-3 text-base rounded-xl min-h-[44px]',
    lg: 'px-8 py-4 text-lg rounded-xl min-h-[48px]',
    xl: 'px-8 py-5 text-xl rounded-xl min-h-[52px]',
  };

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading}
      className={`
        relative overflow-hidden
        ${fullWidth ? 'w-full' : 'inline-flex'}
        items-center justify-center
        font-bold text-white
        transition-all duration-300 ease-out
        transform hover:scale-105 active:scale-95
        disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-50
        shadow-depth-md hover:shadow-depth-lg active:shadow-depth-sm
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900
        gpu-accelerated
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${loading ? 'btn-loading' : ''}
        ${className}
      `.trim().replace(/\s+/g, ' ')}
      style={{
        backgroundSize: '200% 200%',
        animation: 'gradient-shift 3s ease infinite',
      }}
    >
      {/* Shimmer overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none"
        style={{ transform: 'translateX(-200%)' }}
      />

      {/* Ripple effects */}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: '20px',
            height: '20px',
            marginLeft: '-10px',
            marginTop: '-10px',
          }}
        />
      ))}

      {/* Loading spinner */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-inherit rounded-inherit">
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      )}

      {/* Button content */}
      <span className={`relative z-10 flex items-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {children}
      </span>
    </button>
  );
}
