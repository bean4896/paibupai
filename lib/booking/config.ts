export const BOOKING_EMAIL = process.env.BOOKING_EMAIL || 'paibupai.sg@gmail.com'
export const BOOKING_TZ = 'Asia/Singapore'

export const NOVEMBER_SCHEDULE_FROM = '2026-11-01'
export const TWO_SLOT_SCHEDULE_FROM = '2026-12-05'

export const TIME_SLOTS = [
  { id: 'morning', label: '9:30 AM – 1:00 PM', capacity: 4 },
  { id: 'afternoon', label: '3:15 PM – 6:30 PM', capacity: 4 },
] as const

/** Retired windows kept so existing bookings still parse and display. */
export const LEGACY_SLOTS = [
  { id: 'evening', label: '6:30 PM – 9:00 PM', capacity: 2 },
  { id: 'midday', label: '12:00 PM – 2:00 PM', capacity: 1 },
  { id: 'fullday', label: 'Full day', capacity: 2 },
] as const

export const ALL_SLOTS = [...TIME_SLOTS, ...LEGACY_SLOTS] as const

export type BookableSlotId = (typeof TIME_SLOTS)[number]['id']
export type SlotId = (typeof ALL_SLOTS)[number]['id']

export type BookableSlot = {
  id: SlotId
  label: string
  capacity: number
}

export const SLOT_IDS = ALL_SLOTS.map((slot) => slot.id)
export const BOOKABLE_SLOT_IDS = TIME_SLOTS.map((slot) => slot.id)

export function isSlotId(value: string): value is SlotId {
  return SLOT_IDS.includes(value as SlotId)
}

export function isBookableSlotId(value: string): value is BookableSlotId {
  return BOOKABLE_SLOT_IDS.includes(value as BookableSlotId)
}

export function slotLabel(id: string) {
  return ALL_SLOTS.find((slot) => slot.id === id)?.label ?? id
}

export const CUSTOMER_TYPES = ['new', 'existing'] as const
export type CustomerType = (typeof CUSTOMER_TYPES)[number]

export const CUSTOMER_PREFIXES = ['P', 'IP'] as const
export type CustomerPrefix = (typeof CUSTOMER_PREFIXES)[number]

export const CUSTOMER_CODE_MAX: Record<CustomerPrefix, number> = {
  P: 500,
  IP: 200,
}

export function isCustomerType(value: string): value is CustomerType {
  return CUSTOMER_TYPES.includes(value as CustomerType)
}

export function isCustomerPrefix(value: string): value is CustomerPrefix {
  return CUSTOMER_PREFIXES.includes(value as CustomerPrefix)
}

export function formatCustomerCode(prefix: CustomerPrefix, rawNumber: string | number): string | null {
  const digits = String(rawNumber).replace(/\D/g, '')
  const n = Number(digits)
  if (!digits || !Number.isInteger(n) || n < 1 || n > CUSTOMER_CODE_MAX[prefix]) return null
  return `${prefix}${String(n).padStart(3, '0')}`
}

export function parseCustomerCode(raw: string): string | null {
  const value = raw.trim().toUpperCase().replace(/[\s-]/g, '')
  const match = value.match(/^(IP|P)(\d{1,3})$/)
  if (!match) return null
  return formatCustomerCode(match[1] as CustomerPrefix, match[2])
}

export function getSlot(id: SlotId) {
  const slot = ALL_SLOTS.find((item) => item.id === id)
  if (!slot) throw new Error(`Unknown slot: ${id}`)
  return slot
}

export function usesNovemberSchedule(isoDate: string) {
  return isoDate >= NOVEMBER_SCHEDULE_FROM
}

export function usesTwoSlotSchedule(isoDate: string) {
  return isoDate >= TWO_SLOT_SCHEDULE_FROM
}

export function slotsForDate(isoDate: string): BookableSlot[] {
  const morning = { id: 'morning' as const, label: '9:30 AM – 1:00 PM' }
  const afternoonNov = { id: 'afternoon' as const, label: '3:15 PM – 6:30 PM' }
  const evening = { id: 'evening' as const, label: '6:30 PM – 9:00 PM' }

  if (usesTwoSlotSchedule(isoDate)) {
    return [
      { ...morning, capacity: 4 },
      { ...afternoonNov, capacity: 4 },
    ]
  }

  if (!usesNovemberSchedule(isoDate)) {
    return [
      { ...morning, capacity: 4 },
      { id: 'afternoon', label: '2:30 PM – 6:30 PM', capacity: 4 },
      { ...evening, capacity: 2 },
    ]
  }

  const weekday = weekdayInSingapore(isoDate)

  if (weekday === 0) {
    return [
      { ...morning, capacity: 1 },
      { ...afternoonNov, capacity: 1 },
    ]
  }

  if (weekday === 6) {
    return [
      { ...morning, capacity: 3 },
      { ...afternoonNov, capacity: 3 },
      { ...evening, capacity: 2 },
    ]
  }

  return [
    { ...morning, capacity: 4 },
    { ...afternoonNov, capacity: 4 },
    { ...evening, capacity: 2 },
  ]
}

export function getSlotForDate(isoDate: string, id: SlotId) {
  const offered = slotsForDate(isoDate).find((slot) => slot.id === id)
  if (offered) return offered
  return getSlot(id)
}

export function isBookableOnDate(isoDate: string, value: string): value is SlotId {
  return slotsForDate(isoDate).some((slot) => slot.id === value)
}

export function slotLabelForDate(isoDate: string, id: string) {
  return slotsForDate(isoDate).find((slot) => slot.id === id)?.label ?? slotLabel(id)
}

export function addCalendarDays(isoDate: string, days: number) {
  const [year, month, day] = isoDate.split('-').map(Number)
  const next = new Date(Date.UTC(year, month - 1, day + days))
  return next.toISOString().slice(0, 10)
}

export function upcomingOpenDates(count = 14, from = todayInSingapore()) {
  const dates: string[] = []
  let cursor = from
  for (let i = 0; i < 90 && dates.length < count; i += 1) {
    if (!dateClosedReason(cursor)) dates.push(cursor)
    cursor = addCalendarDays(cursor, 1)
  }
  return dates
}

/** Singapore gazette holidays + weekday-in-lieu dates, 2026–2027. */
export const SG_HOLIDAYS: Record<string, string> = {
  '2026-01-01': "New Year's Day",
  '2026-02-17': 'Chinese New Year',
  '2026-02-18': 'Chinese New Year',
  '2026-03-21': 'Hari Raya Puasa',
  '2026-04-03': 'Good Friday',
  '2026-05-01': 'Labour Day',
  '2026-05-27': 'Hari Raya Haji',
  '2026-05-31': 'Vesak Day',
  '2026-06-01': 'Vesak Day (observed)',
  '2026-08-09': 'National Day',
  '2026-08-10': 'National Day (observed)',
  '2026-11-08': 'Deepavali',
  '2026-11-09': 'Deepavali (observed)',
  '2026-12-25': 'Christmas Day',
  '2027-01-01': "New Year's Day",
  '2027-02-06': 'Chinese New Year',
  '2027-02-07': 'Chinese New Year',
  '2027-02-08': 'Chinese New Year (observed)',
  '2027-03-10': 'Hari Raya Puasa',
  '2027-03-26': 'Good Friday',
  '2027-05-01': 'Labour Day',
  '2027-05-17': 'Hari Raya Haji',
  '2027-05-20': 'Vesak Day',
  '2027-08-09': 'National Day',
  '2027-10-28': 'Deepavali',
  '2027-12-25': 'Christmas Day',
}

export const BOOKING_OPENS_ON = '2026-10-01'

export function todayInSingapore() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: BOOKING_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export function earliestBookableDate() {
  const today = todayInSingapore()
  return today > BOOKING_OPENS_ON ? today : BOOKING_OPENS_ON
}

export function parseSingaporeDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00+08:00`)
}

export function weekdayInSingapore(isoDate: string) {
  return parseSingaporeDate(isoDate).getDay()
}

export function isSunday(isoDate: string) {
  return weekdayInSingapore(isoDate) === 0
}

export function holidayName(isoDate: string) {
  return SG_HOLIDAYS[isoDate] ?? null
}

export function dateClosedReason(isoDate: string): 'past' | 'sunday' | 'holiday' | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return 'past'
  if (isoDate < earliestBookableDate()) return 'past'
  if (holidayName(isoDate)) return 'holiday'
  if (isSunday(isoDate) && !usesNovemberSchedule(isoDate)) return 'sunday'
  return null
}

export function formatLongDate(isoDate: string) {
  return new Intl.DateTimeFormat('en-SG', {
    timeZone: BOOKING_TZ,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parseSingaporeDate(isoDate))
}
