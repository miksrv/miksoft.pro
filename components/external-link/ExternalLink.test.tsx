import { render, screen } from '@testing-library/react'

import { ExternalLink } from './ExternalLink'

describe('ExternalLink Component', () => {
    it('opens in a new tab with a safe rel', () => {
        render(
            <ExternalLink
                href={'https://example.com'}
                className={'textLink'}
            >
                {'Example'}
            </ExternalLink>
        )

        const link = screen.getByRole('link', { name: 'Example' })
        expect(link).toHaveAttribute('href', 'https://example.com')
        expect(link).toHaveAttribute('target', '_blank')
        expect(link).toHaveAttribute('rel', 'noopener noreferrer')
        expect(link).toHaveClass('textLink')
    })
})
