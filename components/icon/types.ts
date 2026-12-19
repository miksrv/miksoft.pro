export const iconNames = {
    telegram: 'telegram',
    github: 'github',
    linkedin: 'linkedin',
    sun: 'sun',
    moon: 'moon'
} as const

export type IconTypes = keyof typeof iconNames

export interface IconProps {
    name: IconTypes
}
