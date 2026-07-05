const projects = [

    {
        title: "Personal Portfolio Website",
        description: "A responsive personal portfolio website built using HTML, CSS, and JavaScript to showcase my skills and projects.",
        image: "images/project1.png",
        tags: ["HTML", "CSS", "JavaScript"]
    },

     {
        title: "Simple Calculator",
        description: "A simple calculator developed using HTML, CSS, and JavaScript that performs basic arithmetic operations through an interactive user interface.",
        image: "images/project2.png",
        tags: ["HTML", "CSS", "JavaScript"]
    },

    {
        title: "To-Do List",
        description: "A simple to-do list developed using HTML, CSS, and JavaScript. It allows users to add, delete, and mark tasks as completed.",
        image: "images/project3.png",
        tags: ["HTML", "CSS", "JavaScript"]
    },
    
    {
        title: "Website Deployment using InfinityFree",
        description: "Successfully deployed my website online using InfinityFree as part of our IPT activity.",
        image: "images/project4.png",
        tags: ["InfinityFree", "Web Hosting", "Deployment"]
    }

];

const projectsContainer = document.getElementById("projects-container");

projects.forEach(project => {

    const card = document.createElement("div");

    card.classList.add("project-card");

    card.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}">
        </div>

        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>

            <p class="project-description">
                ${project.description}
            </p>

            <div class="project-tags">
                ${project.tags
                    .map(tag => `<span class="tag">${tag}</span>`)
                    .join("")}
            </div>
        </div>
    `;

    projectsContainer.appendChild(card);

});