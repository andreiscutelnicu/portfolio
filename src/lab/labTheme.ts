export type Oklch = { l: number; c: number; h: number }
export type ThemeMode = 'light' | 'dark'

type Rgb = [number, number, number]

const toLinearRgb = ({ l, c, h }: Oklch): Rgb => {
  const hue = (h * Math.PI) / 180
  const a = c * Math.cos(hue)
  const b = c * Math.sin(hue)
  const lp = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const mp = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const sp = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * lp - 3.3077115913 * mp + 0.2309699292 * sp,
    -1.2684380046 * lp + 2.6097574011 * mp - 0.3413193965 * sp,
    -0.0041960863 * lp - 0.7034186147 * mp + 1.707614701 * sp,
  ]
}

const inGamut = (rgb: Rgb) => rgb.every((value) => value >= -1e-4 && value <= 1 + 1e-4)
const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

export const fitToGamut = (color: Oklch): Oklch => {
  if (inGamut(toLinearRgb(color))) return color
  let low = 0
  let high = color.c
  for (let step = 0; step < 20; step += 1) {
    const mid = (low + high) / 2
    if (inGamut(toLinearRgb({ ...color, c: mid }))) low = mid
    else high = mid
  }
  return { ...color, c: low }
}

const encode = (value: number) => {
  const v = clamp01(value)
  return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055
}

export const oklchToHex = (color: Oklch) =>
  `#${toLinearRgb(fitToGamut(color))
    .map((value) => Math.round(encode(value) * 255).toString(16).padStart(2, '0'))
    .join('')}`

const luminanceOfHex = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const v = parseInt(hex.slice(start, start + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const contrastRatio = (foreground: string, background: string) => {
  const [light, dark] = [luminanceOfHex(foreground), luminanceOfHex(background)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

export type ThemeTokens = {
  background: string
  surface: string
  text: string
  muted: string
  accent: string
  onAccent: string
  accentText: string
}

const recipes: Record<ThemeMode, Record<Exclude<keyof ThemeTokens, 'onAccent'>, [number, number]>> = {
  light: {
    background: [0.985, 0.06],
    surface: [0.95, 0.12],
    text: [0.25, 0.25],
    muted: [0.48, 0.2],
    accent: [0.56, 1],
    accentText: [0.5, 0.9],
  },
  dark: {
    background: [0.19, 0.12],
    surface: [0.25, 0.15],
    text: [0.95, 0.06],
    muted: [0.75, 0.12],
    accent: [0.74, 1],
    accentText: [0.8, 0.8],
  },
}

export const buildTheme = (hue: number, vividness: number, mode: ThemeMode) => {
  const make = ([l, share]: [number, number]) => oklchToHex({ l, c: vividness * share, h: hue })
  const recipe = recipes[mode]
  const accent = make(recipe.accent)
  const light = '#ffffff'
  const dark = oklchToHex({ l: 0.2, c: vividness * 0.2, h: hue })
  const tokens: ThemeTokens = {
    background: make(recipe.background),
    surface: make(recipe.surface),
    text: make(recipe.text),
    muted: make(recipe.muted),
    accent,
    onAccent: contrastRatio(light, accent) >= contrastRatio(dark, accent) ? light : dark,
    accentText: make(recipe.accentText),
  }
  const pairs = [
    { id: 'text', label: 'Text', fg: tokens.text, bg: tokens.background },
    { id: 'muted', label: 'Muted text', fg: tokens.muted, bg: tokens.background },
    { id: 'accent-text', label: 'Link text', fg: tokens.accentText, bg: tokens.background },
    { id: 'button', label: 'Button label', fg: tokens.onAccent, bg: tokens.accent },
  ]
  const checks = pairs.map((pair) => {
    const ratio = contrastRatio(pair.fg, pair.bg)
    return { ...pair, ratio, pass: ratio >= 4.5 }
  })
  return { tokens, checks }
}
