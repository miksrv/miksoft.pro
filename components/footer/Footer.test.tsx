import { render, screen } from '@testing-library/react'

import data from '@/public/data.json'
import { DataProvider } from '@/utils'

import { Footer } from './Footer'

describe('Footer Component', () => {
    it('renders the copyright with the current year and name', () => {
        render(
            <DataProvider>
                <Footer />
            </DataProvider>
        )

        expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))).toBeInTheDocument()
        expect(screen.getByText(new RegExp(data.biography.name))).toBeInTheDocument()
    })

    it('renders the location from site data', () => {
        render(
            <DataProvider>
                <Footer />
            </DataProvider>
        )

        const city = data.biography.location.split(',')[0]
        expect(screen.getByText(new RegExp(`Based in ${city}`))).toBeInTheDocument()
    })

    it('links to the site source code and renders the Say hi button', () => {
        render(
            <DataProvider>
                <Footer />
            </DataProvider>
        )

        expect(screen.getByRole('link', { name: 'open source' })).toHaveAttribute(
            'href',
            'https://github.com/miksrv/miksoft.pro'
        )
        expect(screen.getByRole('button', { name: 'Say hi' })).toBeInTheDocument()
    })
})
