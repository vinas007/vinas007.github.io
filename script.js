
const projects = [
    {
        name: "Fripet Fashion",
        category: "PERSONAL PROJECT",
        role: "Full-Stack Developer",
        status: "Completed · Deployment Pending",
        description:
            "A fashion and tailoring business platform with a customer storefront and admin dashboard. Features include product management, appointments, body measurements, shopping cart, orders, and customer communication.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
        github: "https://github.com/vinas007/Fripet-Fashion",
        linkLabel: "View Project"
    },
    {
        name: "SkillPass Africa",
        category: "COLLABORATIVE PROJECT",
        role: "Backend Developer",
        status: "In Development",
        description:
            "A digital skills passport platform helping young Africans showcase practical skills through evidence submissions and mentor verification. Contributed to verification features, database types, and backend functionality.",
        technologies: ["TypeScript", "Supabase", "PostgreSQL", "Next.js"],
        github: "https://github.com/vinas007/skillpass-africa",
        linkLabel: "View Project"
    },
    {
        name: "Sports Booking Code Converter",
        category: "PERSONAL PROJECT",
        role: "Developer",
        status: "In Development",
        description:
            "A web application in development that aims to convert sports booking codes between supported bookmakers through event and market matching.",
        technologies: ["TypeScript", "React", "Node.js"],
        github: "https://github.com/vinas007/booking-code-converter",
        linkLabel: "View Project"
    },
{
    name: "AIJE Community Shield",
    category: "COLLABORATIVE PROJECT",
    role: "Frontend Developer",
    status: "Collaborative Contribution",
    description:
        "A community emergency coordination platform for reporting, verifying, and responding to incidents. Contributed to the Citizen Incident Reporting interface, including incident title, emergency category, date and time fields, and manual location entry.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    github: "https://github.com/Stonez-Digital/AIJE-Development-Roadmap",
    linkLabel: "View Project"
}
];

const projectGrid = document.getElementById("project-grid");

if (projectGrid) {
    projectGrid.innerHTML = "";

    projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "project-card";

        card.innerHTML = `
            <div class="project-top">
                <span class="project-category">${project.category}</span>
                <span class="project-status">${project.status}</span>
            </div>

            <h3>${project.name}</h3>
            <p class="project-role">${project.role}</p>
            <p class="project-description">${project.description}</p>

            <div class="project-technologies">
                ${project.technologies
                    .map((technology) => `<span>${technology}</span>`)
                    .join("")}
            </div>

            <a href="${project.github}"
               target="_blank"
               rel="noopener noreferrer"
               class="project-link">
                ${project.linkLabel} <span>↗</span>
            </a>
        `;

        projectGrid.appendChild(card);
    });
}

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
