import React, { useEffect, useState } from 'react'

import { buildEmail, formatPeriod, formatRange, SITE_HOST, useSiteData } from '@/utils'

import styles from './styles.module.sass'

/**
 * Hidden print-only resume layout: "Resume (PDF)" triggers window.print(),
 * and this is the document that gets printed / saved as PDF.
 * The email is assembled after hydration so it never appears in the static HTML.
 */
export const PrintResume: React.FC = () => {
    const data = useSiteData()
    const [email, setEmail] = useState<string>('')

    useEffect(() => {
        setEmail(buildEmail(data.emailParts))
    }, [data.emailParts])

    return (
        <div
            className={styles.printResume}
            aria-hidden={'true'}
        >
            <header className={styles.header}>
                <h1>{data.biography.name}</h1>
                <p className={styles.title}>{data.biography.title}</p>
                <p className={styles.contacts}>
                    {data.biography.location}
                    {email && ` · ${email}`}
                    {` · ${SITE_HOST}`}
                </p>
                <p className={styles.contacts}>{data.contactLinks.map((item) => item.link).join(' · ')}</p>
            </header>

            <section>
                {data.biography.now.map((paragraph) => (
                    <p
                        key={paragraph}
                        className={styles.summary}
                    >
                        {paragraph.replace(/\*\*/g, '')}
                    </p>
                ))}
            </section>

            <section>
                <h2>{'Experience'}</h2>
                {data.experience.map((item) => (
                    <div
                        key={`${item.role}-${item.period[0]}`}
                        className={styles.role}
                    >
                        <div className={styles.roleHeader}>
                            <h3>
                                {item.role}
                                {' · '}
                                {item.org}
                                {'badge' in item && item.badge ? ` (${item.badge})` : ''}
                            </h3>
                            <span>
                                {formatRange(item.period, 'MMM YYYY', 'Present')}
                                {' · '}
                                {formatPeriod(item.period)}
                            </span>
                        </div>
                        <ul>
                            {item.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                            ))}
                        </ul>
                        {!!item.stack.length && <p className={styles.stack}>{item.stack.join(', ')}</p>}
                    </div>
                ))}
                {data.earlierRoles && (
                    <div className={styles.role}>
                        <div className={styles.roleHeader}>
                            <h3>{data.earlierRoles.label}</h3>
                            <span>{formatRange(data.earlierRoles.period)}</span>
                        </div>
                    </div>
                )}
            </section>

            <section>
                <h2>{'Projects'}</h2>
                {data.projects.featured.map((project) => (
                    <div
                        key={project.title}
                        className={styles.project}
                    >
                        <h3>{project.title}</h3>
                        <p>
                            {project.description}
                            {' — '}
                            {project.link}
                        </p>
                    </div>
                ))}
            </section>

            <section>
                <h2>{'Stack'}</h2>
                {data.stack.map((row) => (
                    <p
                        key={row.group}
                        className={styles.stackRow}
                    >
                        <strong>{row.group}</strong>
                        {': '}
                        {row.items}
                    </p>
                ))}
            </section>
        </div>
    )
}
