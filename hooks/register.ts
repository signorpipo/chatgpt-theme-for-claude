import type { Register } from 'claude-code'

import { COLORS } from './colors'

const BASE = { colors: COLORS, overrideColorScheme: 'dark' } as const

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      await $.theme.set({
        ...BASE,
        style: {
          Text: { fontFamily: ['sans'], fontSize: 16, lineHeight: 22 },
          UserMessage: { backgroundColor: '#173e76', color: '#ffffff', radius: 22, paddingX: 16, paddingY: 12 },
        },
      })
    } catch (error) {
      // Claude Code builds without message styles: keep the colors only.
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })
}
