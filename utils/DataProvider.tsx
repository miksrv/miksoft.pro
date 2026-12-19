import React, { createContext, useContext } from 'react'

import data from '@/public/data.json'

export type SiteData = typeof data

// data.json is bundled at build time, so the context always has a value:
// the provider exists to let tests (or a future page) supply other data.
const DataContext = createContext<SiteData>(data)

export const DataProvider: React.FC<{ children: React.ReactNode; value?: SiteData }> = ({ children, value = data }) => (
    <DataContext.Provider value={value}>{children}</DataContext.Provider>
)

export const useSiteData = (): SiteData => useContext(DataContext)
