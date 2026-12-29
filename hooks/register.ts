import type { Register } from 'claude-code'

import { COLORS } from './colors'

// Colors are set for dark mode only: the empty light half keeps the app's own.
const BASE = { colors: COLORS }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      await $.theme.set({
        ...BASE,
        style: {
          Text: { fontFamily: ['sans'], fontSize: 16, lineHeight: 22 },
          UserMessage: { radius: 22, paddingX: 16, paddingY: 12 },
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
