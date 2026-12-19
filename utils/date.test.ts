import { formatDate, formatPeriod, formatRange, parseDate } from './date'

describe('parseDate', () => {
    it('reads MM/DD/YYYY strings', () => {
        expect(parseDate('09/01/2021').format('YYYY-MM-DD')).toBe('2021-09-01')
    })
})

describe('formatDate', () => {
    it('formats with the default format', () => {
        expect(formatDate('10/01/2023')).toBe('01/10/2023')
    })

    it('formats with a provided format', () => {
        expect(formatDate('10/01/2023', 'MMM YYYY')).toBe('Oct 2023')
    })
})

describe('formatPeriod', () => {
    const testCases = [
        { period: ['01/01/2020', '01/01/2022'], expected: '2 yrs' },
        { period: ['01/01/2022', '01/01/2020'], expected: '' },
        { period: ['01/01/2022', '06/01/2022'], expected: '5 mos' },
        { period: ['01/01/2022', '02/01/2022'], expected: '1 mo' },
        { period: ['01/01/2022', '01/15/2022'], expected: '1 mo' },
        { period: ['01/01/2021', '01/01/2022'], expected: '1 yr' },
        { period: ['01/01/2021', '02/01/2022'], expected: '1 yr 1 mo' },
        { period: ['01/01/2021', '06/01/2022'], expected: '1 yr 5 mos' }
    ]

    testCases.forEach(({ period, expected }) => {
        it(`formats ${period.join(' to ')} as "${expected}"`, () => {
            expect(formatPeriod(period)).toBe(expected)
        })
    })

    it('counts an open period up to today', () => {
        expect(formatPeriod(['01/01/2000'])).toMatch(/^\d+ yrs/)
    })
})

describe('formatRange', () => {
    it('formats a closed period as years', () => {
        expect(formatRange(['08/01/2016', '07/01/2021'])).toBe('2016 — 2021')
    })

    it('uses the present label for an open period', () => {
        expect(formatRange(['09/01/2021'], 'MMM YYYY', 'Present')).toBe('Sep 2021 — Present')
    })
})
