import type { ClockPort } from '@/application/ports/ClockPort'

export const systemClock: ClockPort = {
  now: () => new Date(),
}
