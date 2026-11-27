const ptButton = document.getElementById("pt-br-button");
const enButton = document.getElementById("en-button");
const projectinfoDialog = document.getElementById("project-info-dialog");
const closeDialogButton = document.getElementById("close-dialog-button");

const projectsSection = document.getElementById("projects-section");

var selectedLanguage = "pt-br";
const projectTags = {
  ALL: 0,
  ACADEMIC: 1,
  PERSONAL: 2,
}
var selectedProjectTag = projectTags.ALL;

var projects = [
  {
    name: "Greener",
    img: "images/greener-home.png",
    description:
      "Aplicação web para analisar métricas serviços de empresas localizados em datacenters. Projeto em equipe do 2° semestre da Fatec.",
    tags: ["Acadêmico", "ABP", "Faculdade"],
    addScreenshots: ["images/greener-dashboard.png", "images/greener-comparison.png"],
    mainTag: projectTags.ACADEMIC,
    longDescription: `Greener é uma aplicação web que recebe, processa e mostra métricas de consumo e emissões de serviços de empresas localizados em datacenters. Foi um projeto de ABP (Aprendizado Baseado em Projetos) em equipe do 2° semestre da Fatec.
      <h3 class="project-dialog-subtitle">Stack</h3>
      React, Node.js, Docker, TypeScript e PostgreSQL.
      <h3 class="project-dialog-subtitle">Contribuição pessoal</h3>
      Participei como Scrum Master, DevOps (Docker e testes automatizados) e desenvolvedora backend.
    `,
    links: {github: "https://github.com/atmosabp/greener"},
    date: "nov/2026",
  },
  {
    name: "Sprint Master",
    img: "images/abp-1sem.png",
    description:
      "Aplicação web para certificação de conhecimento na metodologia Scrum como Projeto de ABP (Aprendizado Baseado em Projetos) do 1° semestre da Fatec.",
    tags: ["Acadêmico", "ABP", "Faculdade"],
    mainTag: projectTags.ACADEMIC,
    longDescription: `Sprint Master foi um projeto do primeiro semestre da faculdade.
      <h3 class="project-dialog-subtitle">Stack</h3>
      Node.js, HTML, CSS, JavaScript e PostgreSQL.
      <h3 class="project-dialog-subtitle">Contribuição pessoal</h3>
      Participei como Product Owner e desenvolvedora front e backend.
    `,
    links: {github: "https://github.com/TechFellasAbp/sprint-master", deploy: "https://sprint-master.onrender.com/index.html"},
    date: "jun/2026",
  },
  {
    name: "Narvana",
    img: "images/narvana.png",
    description: "Projeto de jogo 3D como TCC.",
    longDescription: `Projeto de jogo para TCC do curso técnico em Desenvolvimento de Sistemas. <br>
      <h3 class="project-dialog-subtitle">Stack</h3>    
      Godot, GDScript, BeepBox, Clip Studio Paint e Obsidian.
      <h3 class="project-dialog-subtitle">Contribuição pessoal</h3>
      Participei como Product Owner, Scrum Master, game designer, desenvolvedora de mecânicas, programadora, música, artista 2D e 3D.<br>
    `,
    addScreenshots: ["images/narvana-screenshot.png", "images/narvana-screenshot2.png"],
    links: {github: "https://github.com/HeyLavenderBee/Narvana", deploy: "https://pirarucu-games.itch.io/narvana"},
    tags: ["Acadêmico", "TCC", "Jogo"],
    mainTag: projectTags.ACADEMIC,
    date: "dez/2025",
  },
  {
    name: "PikPik Likes TV!",
    img: "images/pikpik-cover.png",
    description: "Jogo para competição global desenvolvido em 4 dias.",
    longDescription: `Jogo desenvolvido para competição global, desenvolvido em apenas 4 dias. Possui diversos minigames para se desafiar.<br>
    <h3 class="project-dialog-subtitle">Stack</h3>
    Godot, GDScript, BeepBox e Clip Studio Paint.
    <h3 class="project-dialog-subtitle">Contribuição pessoal</h3>
    Desenvolvi a arte, sistemas de comerciais, UI e UX, músicas e efeitos sonoros para o jogo.
    `,
    links: {deploy: "https://sharkhivestudios.itch.io/pikpik-likes-tv"},
    addScreenshots: ["images/pikpik-screenshot1.png","images/pikpik-screenshot2.png"],
    tags: ["Pessoal", "Competição", "Jogo"],
    mainTag: projectTags.PERSONAL,
    date: "ago/2026",
  },
  {
    name: "Crud Mundo",
    img: "images/crud-mundo.png",
    description: "Sistema web e mobile com CRUD de países e cidades pelo mundo.",
    longDescription: `Crud Mundo é um projeto do curso técnico de desenvolver a mesma aplicação de duas formas: web e mobile<br>
        <h3 class="project-dialog-subtitle">Stack</h3>
        <strong>Web</strong>: HTML, CSS, PHP e MySQL.<br>
        <strong>Mobile</strong>: React Native dentro do Expo GO e Supabase.
        <h3 class="project-dialog-subtitle">Contribuição pessoal</h3>
        Em ambas as aplicações é possível adicionar, editar, deletar e visualizar países e cidades.<br>
        Desenvolvi todos os aspectos de ambas as aplicações, como era um projeto individual.<br>
    `,
    addScreenshots: ["images/crud-mundo-screenshot1.png"],
    links: {github: "https://github.com/HeyLavenderBee/crud-mundo"},
    tags: ["Acadêmico", "Web", "Mobile"],
    mainTag: projectTags.ACADEMIC,
    date: "nov/2025",
  },
  {
    name: "Santa Duck",
    img: "images/santa-duck.png",
    description: "Projeto de jogo para competição global.",
    longDescription: `Jogo desenvolvido para competição global, em 16 dias, com o tema "Gifts".<br>
    <h3 class="project-dialog-subtitle">Stack</h3>
    Godot, GDScript, BeepBox, Aseprite, Obsidian.
    <h3 class="project-dialog-subtitle">Contribuição pessoal</h3>
    Como participei individualmente, desenvolvi todas as partes e aspectos do jogo e planejamento.<br>
    `,
    links: {deploy: "https://heylavenderbee.itch.io/santa-duck"},
    addScreenshots: ["images/santa-duck-screenshot1.png","images/santa-duck-screenshot2.png"],
    tags: ["Pessoal", "Competição", "Jogo"],
    mainTag: projectTags.PERSONAL,
    date: "dez/2024",
  },
];

function loadProjects(tag) {
  let projectsHtml = ``;
  let index = 0;
  for (let project of projects) {
    if(tag != projectTags.ALL && project.mainTag != tag){
      continue;
    }
    let htmlTags = ``;
    for (let tag of project.tags) {
      htmlTags += `<button class="tag">${tag}</button>`;
    }
    let htmlContent = `
            <div class="project-card" id="${"project"+index}" onclick="openProjectDialog(${index})">
                <img class="project-img" src="${project.img}" />
                <div class="project-text">
                    <h4>${project.name}</h4>
                    <p>${project.description}</p>
                    <div class="project-links-row">
                        <span class="project-tags">
                            ${htmlTags}
                        </span>
                        <button id="${"project"+index}" onclick="openProjectDialog(${index})" class="see-more-button">Ver mais</button>
                    </div>
                </div>
            </div>
        `;
    index++;
    projectsHtml += htmlContent;
  }

  projectsSection.innerHTML = projectsHtml;
}

function loadProjectTags(id){
  switch(id){
    case projectTags.ALL:
      selectedProjectTag = projectTags.ALL;
      document.getElementById("project-tag-all").className = "left selected";
      document.getElementById("project-tag-academic").className = "";
      document.getElementById("project-tag-personal").className = "right";
      loadProjects(projectTags.ALL);
      break;
    case projectTags.ACADEMIC:
      selectedProjectTag = projectTags.ACADEMIC;
      document.getElementById("project-tag-all").className = "left";
      document.getElementById("project-tag-academic").className = "selected";
      document.getElementById("project-tag-personal").className = "right";
      loadProjects(projectTags.ACADEMIC);
      break;
    case projectTags.PERSONAL:
      selectedProjectTag = projectTags.PERSONAL;
      document.getElementById("project-tag-all").className = "left";
      document.getElementById("project-tag-academic").className = "";
      document.getElementById("project-tag-personal").className = "right selected";
      loadProjects(projectTags.PERSONAL);
      break;
    default:
      console.log("Este id de project tag não existe.");
  }
}

function openProjectDialog(index) {
  projectinfoDialog.showModal();

  let screenshots = ``;
  if(projects[index].addScreenshots){
    screenshots += `<h3 class="project-dialog-subtitle">Fotos adicionais</h3>`;
    screenshots += `<div class="project-screenshots">`;
    let i = 0;
    for (let img of projects[index].addScreenshots){
      screenshots += `<a id="screenshot${index}" onClick="openScreenshotViewDialog(${index}, ${i})"><img class="project-screenshot" src="${img}"></a>`;
      i++;
    }
    screenshots += `</div>`;
  }

  let links = ``;
  if(projects[index].links){
    for(let link in projects[index].links){
      links += `<div class="project-dialog-links">`;
      if(link == "github"){
        links += `<br><div>Link do GitHub: <a class="project-link" href="${projects[index].links.github}">${projects[index].links.github}</a></div>`;
      }
      if(link == "deploy"){
        links += `<br><div>Link de deploy: <a class="project-link" href="${projects[index].links.deploy}">${projects[index].links.deploy}</a></div>`;
      }
      links += `</div>`;
    }
  }

  projectinfoDialog.innerHTML = `
    <button id="close-dialog-button" onclick="closeProjectDialog()">x</button>
    <div class="project-dialog-cover">
      <img class="cover-image" src="${projects[index].img}" />
      <div>
        <h2>${projects[index].name}</h2>
        Desenvolvido em: ${projects[index].date}<br>
        ${links}
      </div>
    </div>
    ${projects[index].longDescription}
    ${screenshots}
    <dialog id="screenshot-view" class="screenshot-view"></dialog>
  `;
}

function closeProjectDialog() {
  projectinfoDialog.close();
}

function openScreenshotViewDialog(projectIndex, imgIndex) {
  console.log(imgIndex);
  document.getElementById("screenshot-view").innerHTML = `
    <button id="close-dialog-button" onclick="closeScreenshotViewDialog()">x</button>
    <img src="${projects[projectIndex].addScreenshots[imgIndex]}">
  `;
  document.getElementById("screenshot-view").showModal();
}

function closeScreenshotViewDialog() {
  document.getElementById("screenshot-view").close();
}

function changeSelectedLanguage() {
  if (selectedLanguage == "pt-br") {
    ptButton.className = "link";
    enButton.className = "link pressed";
    selectedLanguage = "en";
  } else {
    ptButton.className = "link pressed";
    enButton.className = "link";
    selectedLanguage = "pt-br";
  }
}

loadProjects(projectTags.ALL);

// languages.addEventListener("click", changeSelectedLanguage);

// document.getElementById("screenshot-view").showModal();

closeDialogButton.addEventListener("click", () => {
  projectinfoDialog.close();
});

document.addEventListener('click', () => {
  projectinfoDialog.close();
});
