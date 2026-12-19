import React from 'react'

import Image from 'next/image'

import { ExternalLink } from '@/components/external-link'
import { Icon } from '@/components/icon'
import { cn, useSiteData } from '@/utils'

import styles from './styles.module.sass'

const ProjectIcon: React.FC<{ icon?: string; size: number }> = ({ icon, size }) => {
    if (icon?.startsWith('/')) {
        return (
            <Image
                src={icon}
                width={size}
                height={size}
                alt={''}
                loading={'lazy'}
            />
        )
    }

    return <Icon name={icon === 'telegram' ? 'telegram' : 'github'} />
}

const ExternalArrow: React.FC = () => (
    <svg
        className={styles.extIcon}
        viewBox={'0 0 16 16'}
        aria-hidden={'true'}
    >
        <path d={'M5.5 4.5h6v6M11.5 4.5l-7 7'} />
    </svg>
)

export const Projects: React.FC = () => {
    const data = useSiteData()
    const projects = data.projects

    const github = data.contactLinks.find((item) => item.icon === 'github')

    return (
        <section aria-label={'Projects'}>
            <h2 className={'sectionLabel'}>{'Projects'}</h2>

            <div className={styles.grid}>
                {projects.featured.map((project) => (
                    <article
                        key={project.title}
                        className={cn(styles.card, 'wide' in project && !!project.wide && styles.wide)}
                    >
                        <div className={styles.cardHead}>
                            <ProjectIcon
                                icon={project.icon}
                                size={20}
                            />
                            <h3>
                                <ExternalLink href={project.link}>{project.title}</ExternalLink>
                            </h3>
                            <span className={styles.arrow}>
                                <ExternalArrow />
                            </span>
                        </div>
                        <p>{project.description}</p>
                        <div className={styles.meta}>{project.stack}</div>
                        {'parts' in project && !!project.parts?.length && (
                            <div className={styles.parts}>
                                {project.parts.map((part) => (
                                    <ExternalLink
                                        key={part.link}
                                        className={styles.pill}
                                        href={part.link}
                                    >
                                        {part.label} <ExternalArrow />
                                    </ExternalLink>
                                ))}
                            </div>
                        )}
                    </article>
                ))}
            </div>

            <ul className={styles.list}>
                {projects.more.map((project) => (
                    <li key={project.title}>
                        <ExternalLink href={project.link}>
                            <span className={styles.listIcon}>
                                <ProjectIcon
                                    icon={'icon' in project ? project.icon : undefined}
                                    size={18}
                                />
                            </span>
                            <span className={styles.name}>{project.title}</span>
                            <span className={styles.desc}>{project.description}</span>
                            <span className={styles.arrow}>
                                <ExternalArrow />
                            </span>
                        </ExternalLink>
                    </li>
                ))}
            </ul>

            {github && (
                <p className={styles.moreLink}>
                    <ExternalLink
                        className={'textLink'}
                        href={github.link}
                    >
                        {'More on GitHub →'}
                    </ExternalLink>
                </p>
            )}
        </section>
    )
}
