'use client';

type Props = {
  label?: string;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'danger';
  fullWidth?: boolean;
};

export default function SubmitButton({
  label = '送信する',
  loading = false,
  disabled = false,
  onClick,
  type = 'submit',
  variant = 'primary',
  fullWidth = true,
}: Props) {
  const base = 'flex items-center justify-center rounded-xl font-bold text-lg py-4 px-6 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:   'bg-navy-700 text-white bg-[#1a2b5e] hover:bg-[#142248] active:scale-95 shadow-md',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:scale-95',
    danger:    'bg-red-500 text-white hover:bg-red-600 active:scale-95',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''}`}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin mr-2 h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          送信中...
        </>
      ) : label}
    </button>
  );
}
