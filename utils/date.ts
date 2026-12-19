import dayjs, { Dayjs } from 'dayjs'

/**
 * Parses the MM/DD/YYYY strings used in data.json. dayjs ignores a custom
 * format without the customParseFormat plugin, so the parts are read by hand
 * instead of relying on the engine's Date parsing.
 */
export const parseDate = (date: string): Dayjs => {
    const [month, day, year] = date.split('/').map(Number)

    return dayjs(new Date(year, month - 1, day))
}

export const formatDate = (date: string, format = 'DD/MM/YYYY'): string => parseDate(date).format(format)

const plural = (count: number, unit: string): string => `${count} ${unit}${count === 1 ? '' : 's'}`

/** Duration between the period's start and end (or today), e.g. "3 yrs 2 mos". */
export const formatPeriod = (period: string[]): string => {
    const [start, end] = period

    const startDate = parseDate(start)
    const endDate = end ? parseDate(end) : dayjs()

    if (startDate.isAfter(endDate)) {
        return ''
    }

    const years = endDate.diff(startDate, 'year')
    const months = endDate.diff(startDate.add(years, 'year'), 'month')

    if (years === 0) {
        return plural(Math.max(months, 1), 'mo')
    }

    return months === 0 ? plural(years, 'yr') : `${plural(years, 'yr')} ${plural(months, 'mo')}`
}

/** Start and end of a period, e.g. "2016 — 2021" or "2021 — now". */
export const formatRange = (period: string[], format = 'YYYY', present = 'now'): string => {
    const [start, end] = period

    return `${formatDate(start, format)} — ${end ? formatDate(end, format) : present}`
}
