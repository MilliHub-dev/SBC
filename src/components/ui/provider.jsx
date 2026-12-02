'use client'

import { ChakraProvider, createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'
import { ColorModeProvider } from './color-mode'

/*
 * Sabi Ride brand theme (matches sabiride and sabi_ride_web).
 * The pages were written with the old neon palette as `cyan.*` and `purple.*`, so those
 * scales are remapped here: cyan -> Sabi soft cyan, purple / pink / blue -> Sabi blue.
 * That restyles every page at once without touching each component.
 */
const sabiBlue = {
  50: { value: '#EAF6FD' },
  100: { value: '#D3EDFB' },
  200: { value: '#A6DAF6' },
  300: { value: '#6FC2EE' },
  400: { value: '#33A7E2' },
  500: { value: '#0088CD' },
  600: { value: '#0072AD' },
  700: { value: '#005C8B' },
  800: { value: '#033C59' },
  900: { value: '#022C42' },
  950: { value: '#011B29' },
}

const sabiCyan = {
  50: { value: '#ECFEFF' },
  100: { value: '#CFFAFE' },
  200: { value: '#A5F3FC' },
  300: { value: '#A5F3FC' },
  400: { value: '#67E8F9' },
  500: { value: '#3FD7EE' },
  600: { value: '#0EA5C6' },
  700: { value: '#0E7F9C' },
  800: { value: '#155E75' },
  900: { value: '#164E63' },
  950: { value: '#083344' },
}

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        blue: sabiBlue,
        purple: sabiBlue,
        pink: sabiBlue,
        cyan: sabiCyan,
        navy: { value: '#033C59' },
        deep: { value: '#022C42' },
        paper: { value: '#F1F6FA' },
      },
      fonts: {
        heading: { value: '"Bricolage Grotesque", Lato, system-ui, sans-serif' },
        body: { value: 'Lato, system-ui, sans-serif' },
      },
    },
  },
  globalCss: {
    'html, body': { fontFamily: 'body' },
  },
})

const system = createSystem(defaultConfig, config)

export function Provider(props) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  )
}
