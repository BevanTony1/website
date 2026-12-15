import { flushSync } from 'react-dom'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { MoonIcon, SunIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Navbar = () => {
    const { resolvedTheme, setTheme } = useTheme()

    // Cross-fade between themes where the browser supports View Transitions;
    // otherwise (or with reduced motion) it switches instantly as before.
    const toggleTheme = () => {
        const next = resolvedTheme === 'dark' ? 'light' : 'dark'
        const apply = () => {
            flushSync(() => setTheme(next))
            document.documentElement.classList.toggle('dark', next === 'dark')
        }
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!document.startViewTransition || reduceMotion) {
            apply()
            return
        }
        document.startViewTransition(apply)
    }

    return (
        <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
            <nav className="mx-auto flex h-16 w-full max-w-3xl items-center gap-2 px-4">
                <Link href="/" className="mr-4 flex items-center gap-2 font-semibold tracking-tight">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-sm font-bold text-background">
                        BT
                    </span>
                    <span className="hidden sm:inline">Bevan Tony</span>
                </Link>

                <div className="flex-1" />

                <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Toggle Theme"
                    onClick={toggleTheme}
                >
                    <SunIcon className="dark:hidden" />
                    <MoonIcon className="hidden dark:block" />
                </Button>
            </nav>
        </header>
    )
}

export default Navbar
