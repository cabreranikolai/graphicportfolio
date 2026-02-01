

interface UnderConstructionProps {
    onEnter: () => void
}

export default function UnderConstruction({ onEnter }: UnderConstructionProps) {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-primary-600 font-sans">
            {/* Background Decorative Elements */}
            <div className="absolute top-20 left-20 w-32 h-32 bg-yellow-400 rounded-full mix-blend-multiply opacity-70 animate-blob filter blur-xl"></div>
            <div className="absolute top-40 right-40 w-48 h-48 bg-pink-500 rounded-full mix-blend-multiply opacity-70 animate-blob animation-delay-2000 filter blur-xl"></div>
            <div className="absolute -bottom-20 left-40 w-64 h-64 bg-cyan-400 rounded-full mix-blend-multiply opacity-70 animate-blob animation-delay-4000 filter blur-xl"></div>

            {/* Playful Floating Shapes */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[15%] left-[10%] animate-floating animation-delay-500">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-white/30 rotate-12">
                        <rect width="40" height="40" rx="8" fill="currentColor" />
                    </svg>
                </div>
                <div className="absolute bottom-[20%] right-[15%] animate-floating-slow">
                    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="text-white/20 -rotate-12">
                        <circle cx="30" cy="30" r="30" fill="currentColor" />
                    </svg>
                </div>
                <div className="absolute top-[60%] left-[20%] animate-floating animation-delay-1500">
                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className="text-white/40 rotate-45">
                        <path d="M15 0L30 30H0L15 0Z" fill="currentColor" />
                    </svg>
                </div>
            </div>

            <div className="relative z-10 text-center px-6">
                <div className="mb-8 inline-block">
                    <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-bold tracking-widest uppercase mb-6 inline-block">
                        Coming Soon
                    </span>
                </div>

                <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-6 tracking-tight">
                    Cooking up <br /> something <span className="text-yellow-400">fresh.</span>
                </h1>

                <p className="text-xl md:text-2xl text-primary-50 max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
                    I'm currently busy polishing the portfolio and adding some color to my projects. Sit tight, it's going to be awesome!
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
                    <a
                        href="https://linkedin.com/in/nikolaicabrera"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-white text-primary-600 font-bold rounded-full hover:bg-yellow-400 hover:text-gray-900 transition-all transform hover:scale-105 shadow-xl"
                    >
                        Connect on LinkedIn
                    </a>
                    <a
                        href="mailto:hello@nikolaicabrera.com"
                        className="px-8 py-4 bg-primary-700 text-white font-bold rounded-full border-2 border-white/30 hover:bg-primary-800 transition-all transform hover:scale-105 shadow-lg"
                    >
                        Send an Email
                    </a>
                </div>

                <button
                    onClick={onEnter}
                    className="text-primary-200/40 hover:text-white text-sm font-medium transition-colors hover:underline"
                >
                    Want to peek at the progress? Enter anyway.
                </button>
            </div>

            {/* Footer Hint */}
            <div className="absolute bottom-8 left-0 right-0 text-center">
                <p className="text-primary-200/60 text-sm font-medium">
                    © 2026 Nikolai Cabrera • Graphic Design & Web Development
                </p>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes floating {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-floating {
          animation: floating 4s ease-in-out infinite;
        }
        .animate-floating-slow {
          animation: floating 6s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}} />
        </div>
    )
}
