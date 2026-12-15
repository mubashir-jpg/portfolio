
export const About = () => {

    const frontendSkills = [
        "HTML",
        "CSS",
        "TAILWIND CSS",
        "BOOTSTRAP",
        "JAVASCRIPT",
        "REACT",
    ];

    const backendSkills = [
        "PHP",
        "DATABASE",
        "XAMPP",
    ];

    return (
        <section
            id="about"
            className="w-full pt-28 pb-8 scroll-mt-20"
        >
            <div className="max-w-2xl mx-auto px-4">

                {/* About Heading */}
                <h2 className="text-2xl font-bold mb-5 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                    About
                </h2>

                {/* About Card */}
                <div className="glass rounded-xl p-4 md:p-5 border border-white/10 hover:-translate-y-1 transition-all">

                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        I am a passionate and eager-to-learn Web Developer
                        with experience in building clean, responsive, and
                        user-friendly websites. I have experience with React,
                        JavaScript, Tailwind CSS, and PHP. I enjoy creating
                        intuitive web experiences while continuously
                        improving my skills and exploring new technologies.
                    </p>

                    {/* Skills Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {/* Frontend Skills */}
                        <div className="p-2">
                            <h3 className="text-lg font-bold mb-3">
                                Frontend
                            </h3>

                            <div className="flex flex-wrap gap-2">
                                {frontendSkills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-2.5 rounded-full text-xs hover:bg-blue-500/20 transition"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Backend Skills */}
                        <div className="p-2">
                            <h3 className="text-lg font-bold mb-3">
                                Backend
                            </h3>

                            <div className="flex flex-wrap gap-2">
                                {backendSkills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-2.5 rounded-full text-xs hover:bg-blue-500/20 transition"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                {/* Education Card */}
                <div className="mt-5 p-4 rounded-xl border border-white/10 hover:-translate-y-1 transition-all">

                    <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        Education
                    </h2>

                    <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">

                        <li>
                            <strong>
                                Bachelor of Science in Computer Science
                            </strong>

                            <p className="ml-5 text-gray-400">
                                Abdul Wali Khan University Mardan (AWKUM)
                                — Graduated in 2025.
                            </p>
                        </li>

                        <li>
                            <strong>Relevant Coursework:</strong>
                            {" "}
                            C++, OOP, DSA, Database Systems,
                            Web Development.
                        </li>

                    </ul>
                </div>

            </div>
        </section>
    );
};
