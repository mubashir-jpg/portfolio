
export const Home = () => {
    return (
        <section
            id="Home"
            className="relative min-h-screen w-full flex items-center justify-center px-5 pt-24 pb-10"
        >
            <div className="relative z-10 w-full max-w-4xl mx-auto text-center">

                {/* Introduction */}
                <p className="text-blue-400 font-medium text-sm md:text-base tracking-widest uppercase mb-4">
                    Welcome to my portfolio
                </p>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
                    <span className="text-white">
                        Hi, I'm a
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                        React Developer
                    </span>
                </h1>

                {/* Description */}
                <p className="max-w-2xl mx-auto text-gray-400 text-base md:text-lg leading-relaxed mb-9">
                    I build modern, responsive, and user-friendly web
                    applications using React and modern web technologies.
                    I focus on clean code, performance, and creating
                    engaging digital experiences. I am passionate about
                    learning new technologies and solving real-world problems.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

                    {/* Projects Button */}
                    <a
                        href="/Project"
                        className="group w-full sm:w-auto min-w-[170px] inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(59,130,246,0.3)]"
                    >
                        View Projects
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                    </a>

                    {/* Contact Button */}
                    <a
                        href="#Contact"
                        className="w-full sm:w-auto min-w-[170px] inline-flex items-center justify-center border border-blue-500/60 text-blue-400 hover:text-white hover:bg-blue-500/10 font-semibold px-7 py-3.5 rounded-lg transition-all duration-300 hover:-translate-y-1"
                    >
                        Contact Me
                    </a>

                </div>

                {/* Bottom Text */}
                <p className="text-gray-500 text-sm mt-8">
                    Let's build something amazing together.
                </p>

            </div>
        </section>
    );
};
