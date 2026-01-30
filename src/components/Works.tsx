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
        title: 'Instagram Brand Campaign',
        description: 'Complete social media kit for a lifestyle brand, including posts, stories, and highlight covers',
        category: 'Social Media Design',
        tools: ['Photoshop', 'Canva'],
        image: 'social-media-campaign'
    },
    {
        id: 2,
        title: 'Tech Startup Branding',
        description: 'Cohesive visual identity system including logo design, color palette, and brand guidelines',
        category: 'Branding',
        tools: ['Photoshop', 'Canva'],
        image: 'brand-identity'
    },
    {
        id: 3,
        title: 'Summer Sale Marketing Kit',
        description: 'High-impact marketing materials including flyers, digital banners, and email headers',
        category: 'Marketing Materials',
        tools: ['Photoshop', 'Canva'],
        image: 'marketing-materials'
    },
    {
        id: 4,
        title: 'Fitness Influencer Package',
        description: 'Personal branding and social media assets for a professional athlete',
        category: 'Social Media Design',
        tools: ['Photoshop', 'Canva'],
        image: 'influencer-branding'
    },
    {
        id: 5,
        title: 'Artisanal Bakery Identity',
        description: 'Warm, approachable branding and menu design for a boutique bakery',
        category: 'Branding',
        tools: ['Photoshop', 'Canva'],
        image: 'bakery-identity'
    },
    {
        id: 6,
        title: 'Music Event Promotion',
        description: 'Digital and print assets for a large-scale outdoor music festival',
        category: 'Marketing Materials',
        tools: ['Photoshop', 'Canva'],
        image: 'event-marketing'
    }
]

export default function Works() {
    return (
        <section id="work" className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                {/* Section Header */}
                <div className="max-w-3xl mb-20">
                    <h2 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6">
                        Selected Works
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                        A collection of social media campaigns, brand identities, and marketing materials
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="group cursor-pointer"
                        >
                            {/* Project Image */}
                            <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden mb-6">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center p-8">
                                        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/80 flex items-center justify-center">
                                            <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <p className="text-sm font-medium text-gray-500">{project.image}</p>
                                    </div>
                                </div>

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-gray-900/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute bottom-6 left-6">
                                        <span className="inline-block px-4 py-2 bg-white/95 backdrop-blur-sm text-sm font-medium text-gray-900 rounded-full">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>
                            </div>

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
        </section>
    )
}
