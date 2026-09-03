'use client'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import type * as React from 'react'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { getQueryClient } from '@/queries/client'

export default function Providers({ children }: { children: React.ReactNode }) {

    return (
        <QueryClientProvider client={getQueryClient()}>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                <Toaster />
                {children}

            </ThemeProvider>
            <ReactQueryDevtools />
        </QueryClientProvider>
    )
}