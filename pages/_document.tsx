import { Head, Html, Main, NextScript } from 'next/document'

import data from '@/public/data.json'
import { SITE_URL } from '@/utils/constants'

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: data.biography.name,
    jobTitle: data.biography.title,
    url: SITE_URL,
    image: `${SITE_URL}/avatar.webp`,
    address: {
        '@type': 'PostalAddress',
        addressLocality: data.biography.location
    },
    description: data.seo.description,
    knowsAbout: data.stack.flatMap((row) => row.items.split(', ')),
    sameAs: data.contactLinks.map((l) => l.link)
}

export default function Document() {
    return (
        <Html lang={'en'}>
            <Head>
                {/* Prevent flash of wrong theme — runs before React hydrates */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: "(function(){try{var t=localStorage.getItem('theme');var p=t||(window.matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',p);}catch(e){}})();"
                    }}
                />
                <script
                    type={'application/ld+json'}
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}
