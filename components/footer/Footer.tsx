import React from 'react'

import { ExternalLink } from '@/components/external-link'
import { buildEmail, SOURCE_URL, useSiteData } from '@/utils'

import styles from './styles.module.sass'

export const Footer: React.FC = () => {
    const data = useSiteData()

    const sayHi = () => {
        window.location.href = `mailto:${buildEmail(data.emailParts)}`
    }

    return (
        <footer className={styles.footer}>
            <span>
                {`Based in ${data.biography.location.split(',')[0]} · Open to a good conversation. `}
                <button
                    className={'textLink'}
                    type={'button'}
                    onClick={sayHi}
                >
                    {'Say hi'}
                </button>
                {'.'}
            </span>
            <span className={styles.small}>
                {'© '}
                {new Date().getFullYear()} {data.biography.name}
                {' · This site is '}
                <ExternalLink
                    className={'textLink'}
                    href={SOURCE_URL}
                >
                    {'open source'}
                </ExternalLink>
            </span>
        </footer>
    )
}
