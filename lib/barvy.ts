/**
 * Paleta pro knihovny, které chtějí barvu jako hodnotu, ne jako třídu —
 * recharts, inline SVG. Jinde se barvy berou tokenem z app/globals.css.
 *
 * Hodnoty musí sedět s tokeny v @theme. Když se mění paleta, mění se
 * obě místa naráz; jiný zdroj barev v projektu není.
 */
export const BARVY = {
  navy: '#162459',
  navyDeep: '#0F1A45',
  navySoft: '#24367A',
  mint: '#009EE2',
  mintDark: '#0086C0',
  cream: '#F4F6FA',
  creamDeep: '#E8E9EE',
  surface: '#FFFFFF',
  line: '#DCE0EA',
  amber: '#F2B441',
  slate: '#5B6780',
  slateSoft: '#818EAF',
  danger: '#C2410C',
} as const
