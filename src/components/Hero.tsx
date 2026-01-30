export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-32">
                <div className="max-w-4xl">
                    <h1 className="font-display font-bold text-6xl md:text-7xl lg:text-8xl leading-[1.1] mb-8 text-balance">
                        <span className="block text-gray-900">Designing with</span>
                        <span className="block text-primary-600 mt-2">Clarity & Purpose</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl leading-relaxed">
                        Graphic designer specializing in Social Media Design, Branding, and Marketing Materials using Photoshop and Canva.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#work"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-all hover:shadow-xl hover:scale-105 group"
                        >
                            View Selected Works
                            <svg
                                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                        <a
                            href="https://cabreranikolai-portfolio.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 font-medium rounded-full hover:border-primary-300 transition-all hover:shadow-lg hover:scale-105"
                        >
                            Web Dev Portfolio
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Scroll</span>
                <div className="w-px h-16 bg-gradient-to-b from-gray-400 to-transparent"></div>
            </div>
        </section>
    )
}
