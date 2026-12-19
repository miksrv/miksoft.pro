import React, { useRef, useState } from 'react'

import { ExternalLink } from '@/components/external-link'
import { buildEmail, downloadVCard, SITE_URL, useSiteData } from '@/utils'

import { renderBold } from './utils'

import styles from './styles.module.sass'

const ActionButton: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
    <button
        className={'textLink'}
        type={'button'}
        onClick={onClick}
    >
        {label}
    </button>
)

export const Now: React.FC = () => {
    const data = useSiteData()

    const [email, setEmail] = useState<string>('')
    const [copied, setCopied] = useState<boolean>(false)
    const emailRef = useRef<HTMLElement>(null)

    const revealEmail = () => {
        const address = buildEmail(data.emailParts)
        setEmail(address)
        window.location.href = `mailto:${address}`
    }

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(email)
            setCopied(true)
        } catch {
            // Clipboard API refused: select the text so the user can copy it
            const selection = window.getSelection()
            if (emailRef.current && selection) {
                const range = document.createRange()
                range.selectNodeContents(emailRef.current)
                selection.removeAllRanges()
                selection.addRange(range)
            }
        }
    }

    const saveContact = async () => {
        await downloadVCard({
            name: data.biography.name,
            title: data.biography.title,
            email: buildEmail(data.emailParts),
            links: [SITE_URL, ...data.contactLinks.map((item) => item.link)]
        })
    }

    const links: Array<{ key: string; node: React.ReactNode }> = [
        ...data.contactLinks.map((item) => ({
            key: item.link,
            node: (
                <ExternalLink
                    className={'textLink'}
                    href={item.link}
                >
                    {item.label}
                </ExternalLink>
            )
        })),
        {
            key: 'email',
            node: (
                <ActionButton
                    label={'Email'}
                    onClick={revealEmail}
                />
            )
        },
        {
            key: 'resume',
            node: (
                <ActionButton
                    label={'Resume (PDF)'}
                    onClick={() => window.print()}
                />
            )
        },
        {
            key: 'vcard',
            node: (
                <ActionButton
                    label={'Save contact'}
                    onClick={saveContact}
                />
            )
        }
    ]

    return (
        <section aria-label={'About'}>
            <h2 className={'sectionLabel'}>{'Now'}</h2>

            <div className={styles.prose}>
                {data.biography.now.map((paragraph) => (
                    <p key={paragraph}>{renderBold(paragraph)}</p>
                ))}
            </div>

            <nav
                className={styles.links}
                aria-label={'Contact links'}
            >
                {links.map(({ key, node }, index) => (
                    <React.Fragment key={key}>
                        {index > 0 && (
                            <span
                                className={styles.sep}
                                aria-hidden={'true'}
                            >
                                {'·'}
                            </span>
                        )}
                        {node}
                    </React.Fragment>
                ))}
            </nav>

            {!!email && (
                <div className={styles.emailReveal}>
                    <code ref={emailRef}>{email}</code>
                    <ActionButton
                        label={copied ? 'Copied' : 'Copy'}
                        onClick={copyEmail}
                    />
                </div>
            )}
        </section>
    )
}
