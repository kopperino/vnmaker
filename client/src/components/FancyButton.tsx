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
      disabled:from-gray-700 disabled:to-gray-700
    `,
    secondary: `
      bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600
      hover:from-indigo-500 hover:via-blue-500 hover:to-indigo-500
      disabled:from-gray-700 disabled:to-gray-700
    `,
    danger: `
      bg-gradient-to-r from-red-600 via-pink-600 to-red-600
      hover:from-red-500 hover:via-pink-500 hover:to-red-500
      disabled:from-gray-700 disabled:to-gray-700
    `,
  };

  const sizeClasses = {
    sm: 'px-4 py-2.5 text-sm rounded-xl min-h-[44px]',
    md: 'px-6 py-3 text-base rounded-xl min-h-[44px]',
    lg: 'px-8 py-4 text-lg rounded-xl min-h-[48px]',
    xl: 'px-8 py-5 text-xl rounded-xl min-h-[52px]',
  };

  const isDisabled = disabled || loading;

  return (
    <div className={`relative ${fullWidth ? 'w-full' : 'inline-block'} group`}>
      {/* Animated glow border - hidden when disabled */}
      {!isDisabled && (
        <div
          className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-300"
          style={{
            backgroundSize: '200% 200%',
            animation: 'gradient-shift 3s ease infinite',
          }}
        />
      )}

      <button
        ref={buttonRef}
        type={type}
        onClick={handleClick}
        disabled={isDisabled}
        aria-label={ariaLabel}
        aria-busy={loading}
        className={`
          relative overflow-hidden
          w-full
          items-center justify-center
          font-bold
          transition-all duration-300 ease-out
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900
          gpu-accelerated
          ${sizeClasses[size]}
          ${loading ? 'btn-loading' : ''}
          ${className}
          ${isDisabled
            ? 'bg-gray-700 text-gray-400 cursor-not-allowed border border-gray-600'
            : `${variantClasses[variant]} text-white transform group-hover:scale-[1.02] active:scale-[0.98]`
          }
        `.trim().replace(/\s+/g, ' ')}
        style={isDisabled ? {} : {
          backgroundSize: '200% 200%',
          animation: 'gradient-shift 3s ease infinite',
        }}
      >
        {/* Shimmer overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            animation: 'shimmer 2s infinite',
          }}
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
        <span className={`relative z-10 flex items-center justify-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          {children}
        </span>
      </button>
    </div>
  );
}
