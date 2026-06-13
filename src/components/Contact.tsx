import React from 'react'

interface ContactLink {
    label: string
    value: string
    href: string
    icon: React.ReactNode
}

const contactLinks: ContactLink[] = [
    {
        label: 'Email',
        value: 'nikolai.cabrera0569@gmail.com',
        href: 'mailto:nikolai.cabrera0569@gmail.com',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        )
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/nikolaicabrera',
        href: 'https://linkedin.com/in/nikolaicabrera',
        icon: (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
        )
    },
    {
        label: 'Web Dev Portfolio',
        value: 'cabreranikolai-portfolio.vercel.app',
        href: 'https://cabreranikolai-portfolio.vercel.app/',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
        )
    }
]

export default function Contact() {
    return (
        <section id="contact" className="py-32 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
                <h2 className="font-display font-bold text-5xl md:text-6xl text-gray-900 mb-6">
                    Let's Connect
                </h2>
                <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto">
                    Interested in working together or just want to say hello?
                </p>

                {/* Contact Links */}
                <div className="space-y-6 max-w-2xl mx-auto">
                    {contactLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.href.startsWith('http') ? '_blank' : undefined}
                            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="group flex items-center justify-between p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-primary-300 hover:shadow-lg transition-all"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gray-100 group-hover:bg-primary-100 flex items-center justify-center transition-colors">
                                    <div className="text-gray-600 group-hover:text-primary-600 transition-colors">
                                        {link.icon}
                                    </div>
                                </div>
                                <div className="text-left">
                                    <div className="text-sm font-medium text-gray-500 mb-1">{link.label}</div>
                                    <div className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                                        {link.value}
                                    </div>
                                </div>
                            </div>
                            <svg
                                className="w-6 h-6 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}
