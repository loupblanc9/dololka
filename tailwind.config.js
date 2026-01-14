/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,jsx,ts,tsx,html}",
    "./**/*.html",
  ],
  theme: {
    extend: {
      // ============================================
      // COULEURS - Palette monochrome
      // ============================================
      colors: {
        // Noirs
        black: {
          DEFAULT: '#000000',
          90: '#1A1A1A',
          80: '#333333',
          70: '#4D4D4D',
        },
        // Gris
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#2D2D2D',
          900: '#1F1F1F',
        },
        // Blancs
        white: {
          DEFAULT: '#FFFFFF',
          95: '#F2F2F2',
          90: '#E6E6E6',
        },
        // Couleurs sémantiques
        primary: {
          DEFAULT: '#000000',
          hover: '#2D2D2D',
          active: '#404040',
        },
        secondary: {
          DEFAULT: '#525252',
          hover: '#404040',
          active: '#2D2D2D',
        },
        danger: {
          DEFAULT: '#2D2D2D',
          hover: '#000000',
          active: '#1A1A1A',
        },
        success: '#404040',
        warning: '#525252',
        info: '#737373',
        // Arrière-plans
        bg: {
          primary: '#FFFFFF',
          secondary: '#FAFAFA',
          tertiary: '#F5F5F5',
          inverse: '#000000',
          overlay: 'rgba(0, 0, 0, 0.75)',
        },
        // Bordures
        border: {
          light: '#E5E5E5',
          medium: '#D4D4D4',
          dark: '#A3A3A3',
          focus: '#000000',
        },
        // Texte
        text: {
          primary: '#000000',
          secondary: '#404040',
          tertiary: '#737373',
          disabled: '#A3A3A3',
          inverse: '#FFFFFF',
          link: '#000000',
          'link-hover': '#404040',
        },
      },

      // ============================================
      // TYPOGRAPHIE
      // ============================================
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        heading: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'SF Mono',
          'Monaco',
          'Cascadia Code',
          'Roboto Mono',
          'Consolas',
          'monospace',
        ],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.5' }],      // 12px
        sm: ['0.875rem', { lineHeight: '1.5' }],     // 14px
        base: ['1rem', { lineHeight: '1.75' }],      // 16px
        lg: ['1.125rem', { lineHeight: '1.75' }],   // 18px
        xl: ['1.25rem', { lineHeight: '1.5' }],      // 20px
        '2xl': ['1.5rem', { lineHeight: '1.5' }],   // 24px
        '3xl': ['1.875rem', { lineHeight: '1.25' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '1.25' }], // 36px
        '5xl': ['3rem', { lineHeight: '1.25' }],   // 48px
        '6xl': ['3.75rem', { lineHeight: '1.25' }], // 60px
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.25',
        normal: '1.5',
        relaxed: '1.75',
        loose: '2',
      },
      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.01em',
        normal: '0',
        wide: '0.05em',
      },

      // ============================================
      // ESPACEMENTS - Système basé sur 4px
      // ============================================
      spacing: {
        0: '0',
        1: '0.25rem',   // 4px
        2: '0.5rem',    // 8px
        3: '0.75rem',   // 12px
        4: '1rem',      // 16px
        5: '1.25rem',   // 20px
        6: '1.5rem',    // 24px
        8: '2rem',      // 32px
        10: '2.5rem',   // 40px
        12: '3rem',     // 48px
        16: '4rem',     // 64px
        20: '5rem',     // 80px
        24: '6rem',     // 96px
        32: '8rem',     // 128px
      },

      // ============================================
      // BORDURES
      // ============================================
      borderWidth: {
        thin: '1px',
        medium: '2px',
        thick: '3px',
      },
      borderRadius: {
        none: '0',
        sm: '0.25rem',    // 4px
        base: '0.375rem', // 6px
        md: '0.5rem',     // 8px
        lg: '0.75rem',    // 12px
        xl: '1rem',       // 16px
        '2xl': '1.5rem',  // 24px
        full: '9999px',
      },

      // ============================================
      // OMBRES
      // ============================================
      boxShadow: {
        xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        base: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        md: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        lg: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        xl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        '2xl': '0 30px 60px -12px rgba(0, 0, 0, 0.3)',
        inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      },

      // ============================================
      // TRANSITIONS
      // ============================================
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
        slow: '300ms',
        slower: '500ms',
      },
      transitionTimingFunction: {
        'ease-in-out-custom': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'zoom-in': {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        'zoom-out': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(0.95)' },
        },
        'slide-in-from-top': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'slide-in-from-bottom': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'slide-in-from-left': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-in-from-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-out-to-top': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100%)' },
        },
        'slide-out-to-bottom': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'slide-out-to-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'slide-out-to-right': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-in-out',
        'fade-out': 'fade-out 0.2s ease-in-out',
        'zoom-in': 'zoom-in 0.2s ease-in-out',
        'zoom-out': 'zoom-out 0.2s ease-in-out',
        'slide-in-from-top': 'slide-in-from-top 0.2s ease-in-out',
        'slide-in-from-bottom': 'slide-in-from-bottom 0.2s ease-in-out',
        'slide-in-from-left': 'slide-in-from-left 0.2s ease-in-out',
        'slide-in-from-right': 'slide-in-from-right 0.2s ease-in-out',
        'slide-out-to-top': 'slide-out-to-top 0.2s ease-in-out',
        'slide-out-to-bottom': 'slide-out-to-bottom 0.2s ease-in-out',
        'slide-out-to-left': 'slide-out-to-left 0.2s ease-in-out',
        'slide-out-to-right': 'slide-out-to-right 0.2s ease-in-out',
      },

      // ============================================
      // Z-INDEX
      // ============================================
      zIndex: {
        base: '0',
        dropdown: '1000',
        sticky: '1020',
        fixed: '1030',
        'modal-backdrop': '1040',
        modal: '1050',
        popover: '1060',
        tooltip: '1070',
      },

      // ============================================
      // LAYOUT
      // ============================================
      maxWidth: {
        container: '1280px',
      },
      width: {
        container: '1280px',
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
      gap: {
        6: '1.5rem', // 24px
      },

      // ============================================
      // BREAKPOINTS (déjà définis par défaut dans Tailwind)
      // ============================================
      screens: {
        xs: '0px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
}
