
export const Project = () => {
  const projects = [
    {
      title: "E-commerce",
      description:
        "Developed eCommerce functionalities including dynamic product display, search, reviews, shopping cart, and user authentication. Integrated APIs to improve interactivity and user experience.",
      tech: ["HTML", "Bootstrap", "React"],
      github: "https://github.com/mubashir-jpg/E-commerce-UI",
    },
    {
      title: "News Monkey",
      description:
        "Developed a React-based news application with reusable components, dynamic rendering, responsive design, and an interactive user interface.",
      tech: ["HTML", "CSS", "Bootstrap", "React"],
      github: "https://github.com/mubashir-jpg",
    },
    {
      title: "Fitness Tracking System",
      description:
        "A full-stack fitness tracking application that allows users to track workouts, set fitness goals, record measurements, and monitor progress through a responsive dashboard.",
      tech: ["React", "Laravel", "MySQL", "Tailwind CSS"],
      github: "https://github.com/mubashir-jpg/fitness-Tracking-system",
    },
    {
      title: "CRUD Application",
      description:
        "A full-stack CRUD application with React frontend and Laravel backend. Implemented API endpoints for creating, reading, updating, and deleting posts using Axios.",
      tech: ["React", "Laravel", "Axios", "API"],
      github: "https://github.com/mubashir-jpg/CRUD-operation-using-React-and-Laravel",
    },
    {
      title: "School Management System",
      description:
        "A school management application for managing basic school data, including student fees, teacher details, and user authentication.",
      tech: ["PHP", "HTML", "CSS", "Bootstrap"],
      github: "https://github.com/mubashir-jpg/SchoolMangmentSystem",
    },
    {
      title: "Form Authentication",
      description:
        "A React-based login form featuring state management with useState and basic authentication validation, styled using Tailwind CSS.",
      tech: ["React", "JavaScript", "Tailwind CSS"],
      github: "https://github.com/mubashir-jpg/Form-Authentication",
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center py-20">
      <div className="max-w-6xl mx-auto px-4 w-full">

        <h2 className="text-3xl mb-4 font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
          Featured Projects
        </h2>

        <p className="text-gray-400 text-center mb-12">
          Here are some projects I have built using modern web technologies.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-white/10 bg-white/5 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_4px_20px_rgba(59,130,246,0.15)] transition-all duration-300 flex flex-col"
            >

              <h3 className="text-xl text-center mb-4 font-bold text-white">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-xs border border-blue-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-300 text-sm font-medium"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.68 5.38-5.24 5.67.41.36.78 1.06.78 2.14v3.19c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                View on GitHub
              </a>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};
