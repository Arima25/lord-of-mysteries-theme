import type { Register, ThemeSetArgs, ThemeSound, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { PALETTES, sceneFor, type Period } from './scene'

// Midnight blue, cold gold eyes, electric orb light. Dark mode only.
const { theme, problems } = makeColors({
  label: 'Hooded Seer',
  only: 'dark',
  roles: { accent: '#c9a54a', danger: '#c0504d', success: '#5f9e7a', warning: '#c8913a', pro: '#7fa8e8' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0d18',
        'surface-1': '#10152a',
        'surface-2': '#151b33',
        'surface-3': '#1a2140',
        'text-primary': '#e8e6f0',
        'text-secondary': '#b9bcd4',
        'text-muted': '#9095b5',
      },
    },
  },
})

const STYLE: ThemeStyle = {
  Heading: { color: '#e3c271', fontFamily: ['serif'], fontWeight: 'semibold', letterSpacing: 0.5 },
  UserMessage: {
    color: '#ece9f5',
    backgroundColor: '#16204af2',
    borderColor: '#c9a54a',
    borderWidth: 1,
    radius: 10,
    paddingX: 14,
    paddingY: 10,
    shadow: { y: 0, blur: 14, color: '#c9a54a33' },
  },
  AssistantMessage: {
    color: '#e8e6f0',
    backgroundColor: '#0d1224f2',
    borderColor: '#2a3566',
    borderWidth: 1,
    radius: 6,
    padding: 14,
    shadow: { y: 4, blur: 16, color: '#00000088' },
  },
  ToolUse: { color: '#b9bcd4', backgroundColor: '#10152af0', radius: 6, paddingX: 8 },
}

// Low hum, a distant wind-chime now and then; quiet enough to work beside.
const SOUND: ThemeSound = {
  ambience: {
    reverb: 0.6,
    layers: [
      { wave: 'brown', drone: true, gain: 0.14, filter: { type: 'lowpass', hz: 380, to: 220 } },
      { wave: 'sine', drone: true, notes: ['D2', 'A2'], gain: 0.1, tremolo: { hz: 0.08, depth: 0.35 } },
      { wave: 'bell', notes: ['D5', 'F5', 'A5', 'C6'], scatter: 0.05, gain: 0.07, attack: 0.01, release: 3, pan: 0.4 },
    ],
  },
  cues: {
    send: { reverb: 0.4, layers: [{ wave: 'bell', notes: ['A5'], gain: 0.22, release: 0.8 }] },
    tool: { layers: [{ wave: 'triangle', notes: ['D6'], gain: 0.06, release: 0.12 }] },
    done: {
      reverb: 0.5,
      layers: [
        { wave: 'bell', notes: ['D4', 'A4'], step: 0.15, gain: 0.28, release: 3 },
        { wave: 'sine', notes: ['D3'], gain: 0.15, attack: 0.05, release: 2.5 },
      ],
    },
    ask: { reverb: 0.4, layers: [{ wave: 'bell', notes: ['F5', 'C5'], step: 0.2, gain: 0.2, release: 1.2 }] },
    error: {
      layers: [
        { wave: 'saw', notes: ['D2'], glide: -5, gain: 0.2, release: 0.6, filter: { type: 'lowpass', hz: 300 } },
      ],
    },
    compact: { layers: [{ wave: 'pink', gain: 0.12, attack: 0.3, release: 1.5, filter: { type: 'lowpass', hz: 2000, to: 200 } }] },
    click: { reverb: 0.5, layers: [{ wave: 'bell', notes: ['D5', 'F5', 'A5', 'C6', 'D6'], gain: 0.18, release: 1.5 }] },
  },
}

// Night 21-4, pre-dawn 4-7, overcast day 7-17, dusk 17-21 (local time).
const periodNow = (): Period => {
  const hour = new Date().getHours()

  if (hour >= 21 || hour < 4) return 'night'
  if (hour < 7) return 'predawn'
  if (hour < 17) return 'day'

  return 'dusk'
}

const baseFor = (period: Period): ThemeSetArgs => ({
  colors: theme,
  backdrop: { scene: `hooded-seer-${period}`, glass: { blur: 20, tint: '#0a0d18', opacity: 0.7 } },
})

const SCENES = {
  night: sceneFor(PALETTES.night),
  predawn: sceneFor(PALETTES.predawn),
  day: sceneFor(PALETTES.day),
  dusk: sceneFor(PALETTES.dusk),
} satisfies Record<Period, string>

const WATCHING = [
  'The seer is watching…',
  'Something stirs in the fog…',
  'The orb is reading the threads…',
  'Listening to the quiet…',
  'The hooded one is thinking…',
  'Do not look away…',
]

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)] ?? ''

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let current = periodNow()

    const apply = async (period: Period) => {
      try {
        return await $.theme.set({ ...baseFor(period), style: STYLE, sound: SOUND })
      } catch (error) {
        $.ui.log(String(error))

        return await $.theme.set(baseFor(period))
      }
    }

    const set = await apply(current)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    // Re-check the hour every ten minutes and repaint when the period changes.
    $.clock.every(10 * 60 * 1000, () => {
      const due = periodNow()

      if (due !== current) {
        current = due
        void apply(due)
      }
    })

    return next(e)
  })

  on('turn.start', ($, e, next) => {
    $.ui.status(pick(WATCHING))

    return next(e)
  })

  on('turn.complete', ($, e, next) => {
    $.ui.status(undefined)

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    const scene = String(e.props.scene ?? '').replace('hooded-seer-', '')
    const source = scene in SCENES ? SCENES[scene as Period] : SCENES.night

    return <Svg source={source} alt="A faceless hooded figure holding a glowing orb in drifting fog" />
  })
}
