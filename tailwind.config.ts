import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        stoneWarm: '#FBF9F5',
        brandGold: '#D97706',
        brandAmber: '#F59E0B',
        brandDark: '#1C1917',
        brandBrown: '#44403C',
        brandLight: '#FEF3C7',
        amberWarm: '#FFF8E7',
        cocoa: '#2C1810',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    }
  }
}
