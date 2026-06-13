import { useState } from 'react'

interface Project {
    id: number
    title: string
    description: string
    category: string
    tools: string[]
    image: string
}

const projects: Project[] = [
    {
        id: 1,
        title: 'Valentine\'s Day Campaign',
        description: 'A complete social media campaign for Valentine\'s Day, including posts, stories, and highlight covers',
        category: 'Social Media Design',
        tools: ['Photoshop'],
        image: 'Valentines'
    },
    {
        id: 2,
        title: 'Max Verstappen Sports Poster',
        description: 'Sports graphics for Max Verstappen, including posters, social media posts, and highlight covers',
        category: 'Sports Graphics',
        tools: ['Photoshop'],
        image: 'Max'
    },
    {
        id: 3,
        title: 'International Day of Families',
        description: 'A social media poster for International Day of Families',
        category: 'Poster Design',
        tools: ['Canva'],
        image: 'Family'
    },
    {
        id: 4,
        title: 'E-Sports Jersey Design',
        description: 'A Pink E-sports jersey for a gaming team',
        category: 'Jersey Design',
        tools: ['Photoshop'],
        image: 'Pink Jersey'
    },
    {
        id: 5,
        title: 'Holy Wednesday Poster',
        description: 'A poster for Holy Wednesday',
        category: 'Poster Design',
        tools: ['Canva'],
        image: 'Holy Wednesday'
    },
    {
        id: 6,
        title: 'Lionel Messi Sports Poster',
        description: 'A sports poster for Lionel Messi',
        category: 'Sports Graphics',
        tools: ['Canva'],
        image: 'Messi'
    }
]

function ProjectImage({ project, onViewImage }: { project: Project; onViewImage: (src: string) => void }) {
    const extensions = ['jpg', 'png', 'webp', 'jpeg', 'gif', 'JPG', 'PNG', 'WEBP', 'JPEG', 'GIF']
    const [extIndex, setExtIndex] = useState(0)
    const [hasError, setHasError] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const currentSrc = `/images/projects/${project.image}.${extensions[extIndex]}`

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
        <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden mb-6 group-hover:shadow-md transition-shadow duration-300">
            {/* Fallback Placeholder (shown if error or loading) */}
            {hasError || isLoading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50 border border-gray-100 rounded-2xl">
                    <div className="text-center p-6">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:text-primary-500 transition-colors">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <p className="text-sm font-semibold text-gray-800 mb-1">{project.title}</p>
                        <p className="text-xs text-gray-400 font-mono">/images/projects/{project.image}.[jpg/png/webp]</p>
                    </div>
                </div>
            ) : null}

            {/* Actual Image */}
            {!hasError && (
                <img
                    src={currentSrc}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                    onLoad={handleLoad}
                    onError={handleError}
                />
            )}

            {/* Overlay */}
            <div
                className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-gray-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6 cursor-zoom-in"
                onClick={() => !hasError && !isLoading && onViewImage(currentSrc)}
            >
                <div className="self-end bg-white/20 backdrop-blur-md p-2.5 rounded-full text-white hover:bg-white/40 transition-colors transform translate-y-2 group-hover:translate-y-0 duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                    </svg>
                </div>
                <div>
                    <span className="inline-block px-4 py-2 bg-white/95 backdrop-blur-sm text-sm font-medium text-gray-900 rounded-full shadow-sm">
                        {project.category}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default function Works() {
    const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null)

    return (
        <section id="work" className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                {/* Section Header */}
                <div className="max-w-3xl mb-20">
                    <h2 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6">
                        Selected Works
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                        A collection of sports graphics, social media campaigns, posters, and apparel designs
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="group cursor-pointer"
                        >
                            <ProjectImage
                                project={project}
                                onViewImage={(src) => setSelectedImage({ src, title: project.title })}
                            />

                            {/* Project Info */}
                            <div className="space-y-4">
                                <h3 className="font-display font-bold text-2xl text-gray-900 group-hover:text-primary-600 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tools.map((tool) => (
                                        <span
                                            key={tool}
                                            className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-mono rounded-full"
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 cursor-zoom-out transition-opacity duration-300"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-3 bg-white/10 hover:bg-white/20 rounded-full"
                        onClick={() => setSelectedImage(null)}
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div
                        className="relative max-w-5xl max-h-[85vh] flex flex-col items-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage.src}
                            alt={selectedImage.title}
                            className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl transition-transform duration-300 scale-100"
                        />
                        <p className="mt-4 text-white font-medium text-lg text-center">
                            {selectedImage.title}
                        </p>
                    </div>
                </div>
            )}
        </section>
    )
}

