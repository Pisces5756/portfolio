import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Space_Grotesk, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import TileFX from '@/components/TileFX'
const sans=Space_Grotesk({subsets:['latin'],variable:'--font-sans'})
const mono=IBM_Plex_Mono({subsets:['latin'],weight:['400','500','600'],variable:'--font-mono'})
export const metadata:Metadata={title:'Grishma Mukadam | Cybersecurity',description:'Portfolio of Grishma Mukadam, cybersecurity and data science undergraduate.'}
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body className={`${sans.variable} ${mono.variable}`}><TileFX />{children}</body></html>}
