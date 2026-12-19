import React from 'react'

/** A link that opens in a new tab without giving the target page access to this one. */
export const ExternalLink: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> = ({
    children,
    ...props
}) => (
    <a
        target={'_blank'}
        rel={'noopener noreferrer'}
        {...props}
    >
        {children}
    </a>
)
