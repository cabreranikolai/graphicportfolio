import { useState } from 'react'

export default function About() {
    const extensions = ['jpg', 'png', 'webp', 'jpeg', 'gif', 'JPG', 'PNG', 'WEBP', 'JPEG', 'GIF']
    const [extIndex, setExtIndex] = useState(0)
    const [hasError, setHasError] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const currentSrc = `/images/designer-photo.${extensions[extIndex]}`

    const handleLoad = () => {
        setIsLoading(false)
    }

    const handleError = () => {
        if (extIndex < extensions.length - 1) {
            setExtIndex(prev => prev + 1)
        } else {
            setHasError(true)
            setIsLoading(false)
        }
    }

    return (
        <section id="about" className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Designer Photo */}
                    <div className="order-2 lg:order-1">
                        <div className="relative aspect-[3/4] bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl overflow-hidden shadow-lg group">
                            {/* Fallback Graphic */}
                            {hasError || isLoading ? (
                                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 border border-gray-100 rounded-2xl">
                                    <div className="text-center p-8">
                                        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:text-primary-500 transition-colors">
                                            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <p className="text-sm font-semibold text-gray-800 mb-1">Nikolai Cabrera</p>
                                        <p className="text-xs text-gray-400 font-mono">/images/designer-photo.[jpg/png/webp]</p>
                                    </div>
                                </div>
                            ) : null}

                            {/* Actual Designer Image */}
                            {!hasError && (
                                <img
                                    src={currentSrc}
                                    alt="Nikolai Cabrera"
                                    className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                                    onLoad={handleLoad}
                                    onError={handleError}
                                />
                            )}
                        </div>
                    </div>

                    {/* About Content */}
                    <div className="order-1 lg:order-2 space-y-8">
                        <h2 className="font-display font-bold text-5xl md:text-6xl text-gray-900">
                            About the Designer
                        </h2>

                        <p>
                            I'm a graphic designer and web developer who believes that effective design is at the intersection of creativity and strategy. I focus on helping brands tell their stories through impactful social media and marketing assets.
                        </p>
                        <p>
                            My work centers on Social Media Design, Branding, and Marketing Materials. I thrive on the challenge of creating visual content that not only looks great but also achieves specific goals, whether it's increasing engagement on Instagram or building a cohesive brand identity from the ground up.
                        </p>
                        <p>
                            With a background in web development (view my <a href="https://cabreranikolai-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">web dev portfolio here</a>), I bring a unique technical perspective to my design work, ensuring that assets are optimized for digital platforms and modern workflows.
                        </p>
                        <p>
                            Using Photoshop and Canva, I bridge the gap between high-end professional editing and agile, modern design workflows. I approach every project with a goal-oriented mindset, ensuring every pixel serves a purpose.
                        </p>

                        {/* Skills */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                            <div className="space-y-3">
                                <h4 className="font-display font-bold text-xl text-gray-900">Design Tools</h4>
                                <p className="text-gray-600">
                                    Adobe Photoshop, Canva
                                </p>
                            </div>
                            <div className="space-y-3">
                                <h4 className="font-display font-bold text-xl text-gray-900">Focus Areas</h4>
                                <p className="text-gray-600">
                                    Social Media Design, Branding, Marketing Materials
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
