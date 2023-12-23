import {colors} from '@/core/theme/schemes/colors.ts';


export type TypographyType = {
  subtitle2: { color: string; fontSize: number; fontWeight: number };
  subtitle1: { color: string; fontSize: number };
  body2: { fontSize: number };
  h1: { fontSize: number; fontWeight: number };
  caption: { color: string; fontSize: number };
  h2: { fontSize: number; fontWeight: number };
  h3: { color: string; fontSize: number; lineHeight: number; fontWeight: number };
  h4: { fontSize: number; fontWeight: number };
  h5: { fontSize: number; fontWeight: number };
  h6: { fontSize: number };
  button: { fontWeight: number };
  fontFamily: string;
  body1: { fontSize: number };
  overline: { fontSize: number; fontWeight: number }
}
export const typography: TypographyType = {
  fontFamily:
    '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
  h1: {
    fontWeight: 700,
    fontSize: 35
  },
  h2: {
    fontWeight: 700,
    fontSize: 30
  },
  h3: {
    fontWeight: 700,
    fontSize: 25,
    lineHeight: 1.4,
    color: colors.alpha.black[100]
  },
  h4: {
    fontWeight: 700,
    fontSize: 16
  },
  h5: {
    fontWeight: 700,
    fontSize: 14
  },
  h6: {
    fontSize: 15
  },
  body1: {
    fontSize: 14
  },
  body2: {
    fontSize: 14
  },
  button: {
    fontWeight: 600
  },
  caption: {
    fontSize: 13,
    // textTransform: 'uppercase',
    color: colors.alpha.black[50]
  },
  subtitle1: {
    fontSize: 14,
    color: colors.alpha.black[70]
  },
  subtitle2: {
    fontWeight: 400,
    fontSize: 15,
    color: colors.alpha.black[50]
  },
  overline: {
    fontSize: 13,
    fontWeight: 700,
    // textTransform: 'uppercase'
  }
}