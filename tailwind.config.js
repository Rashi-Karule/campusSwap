/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        campus: {
          base:        'var(--campus-base)',
          card:        'var(--campus-card)',
          surface:     'var(--campus-surface)',
          border:      'var(--campus-border)',
          text:        'var(--campus-text)',
          muted:       'var(--campus-muted)',
          hint:        'var(--campus-hint)',
          green:       'var(--campus-green)',
          'green-mid': 'var(--campus-green-mid)',
          'green-lt':  'var(--campus-green-lt)',
          'green-dk':  'var(--campus-green-dk)',
          amber:       'var(--campus-amber)',
          'amber-lt':  'var(--campus-amber-lt)',
          coral:       'var(--campus-coral)',
          'coral-lt':  'var(--campus-coral-lt)',
          purple:      'var(--campus-purple)',
          'purple-lt': 'var(--campus-purple-lt)',
          blue:        'var(--campus-blue)',
          'blue-lt':   'var(--campus-blue-lt)',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '14px',
        '2xl': '18px',
      },
    },
  },
  plugins: [],
}
