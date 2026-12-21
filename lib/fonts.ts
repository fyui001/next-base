import { Inter, LINE_Seed_JP } from 'next/font/google'

export const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const lineSeedJp = LINE_Seed_JP({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-jp',
  preload: false,
})

export const fontVariables = `${inter.variable} ${lineSeedJp.variable}`
