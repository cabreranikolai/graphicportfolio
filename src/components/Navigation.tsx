import { useState, useEffect } from 'react'

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex items-center justify-between h-20">
                    <a
                        href="#hero"
                        className="text-2xl font-display font-bold text-gray-900 hover:text-primary-600 transition-colors"
                    >
                        NC
                    </a>

                    <ul className="hidden md:flex items-center gap-8">
                        <li>
                            <a
                                href="#work"
                                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                Work
                            </a>
                        </li>
                        <li>
                            <a
                                href="#about"
                                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                href="#contact"
                                className="px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all hover:shadow-lg"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
