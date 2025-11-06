import { Code2, Calendar } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Recommandation de vêtements intelligents basée sur l'analyse vidéo",
      date: "09/2025",
      description: "Détection et analyse de chaussures à partir de vidéos avec extraction de caractéristiques visuelles et génération de recommandations personnalisées.",
      technologies: ["Python", "PyTorch", "OpenCV", "GroundingDINO", "YOLO-World"],
      type: "Vision LLM"
    },
    {
      title: "Application de Gestion de Résidences Étudiantes",
      date: "03/2025",
      description: "Application web complète de gestion de résidences avec paiements, maintenance, et système de notifications.",
      technologies: ["Spring Boot", "HTML", "CSS", "JavaScript"],
      type: "Web Application"
    },
    {
      title: "Infrastructure DevOps avec CI/CD",
      date: "01/2025",
      description: "Mise en place d'une infrastructure complète avec déploiement sur Kubernetes et automatisation via GitLab CI/Jenkins.",
      technologies: ["Kubernetes", "GitLab CI", "Jenkins", "Terraform", "Ansible"],
      type: "DevOps"
    },
    {
      title: "SakaneEtudiant",
      date: "02/2024 – 06/2024",
      description: "Plateforme web pour la location d'appartements étudiants avec recherche avancée et gestion des annonces.",
      technologies: ["Java EE", "MySQL", "HTML", "CSS", "JavaScript"],
      type: "Web Application"
    }
  ];

  return (
    <section id="projects" className="section" style={{ background: 'var(--gradient-subtle)' }}>
      <div className="container-custom">
        <h2 className="fade-in text-center mb-4">
          <span className="text-gradient">Projets</span>
        </h2>
        <p className="fade-in-delay-1 text-center text-lg mb-12" style={{ color: 'hsl(var(--muted-foreground))' }}>
          Projets personnels et académiques
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="card-professional fade-in-delay-2"
            >
              <div className="flex items-start gap-4 mb-4">
                <div 
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'var(--gradient-primary)' }}
                >
                  <Code2 size={24} style={{ color: 'white' }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-2">{project.title}</h3>
                  <div className="flex items-center gap-2 mb-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    <Calendar size={16} />
                    <span className="text-sm">{project.date}</span>
                    <span 
                      className="px-3 py-1 rounded-full text-sm ml-auto"
                      style={{ 
                        background: 'hsl(var(--primary-light))',
                        color: 'hsl(var(--primary-dark))'
                      }}
                    >
                      {project.type}
                    </span>
                  </div>
                </div>
              </div>
              
              <p className="mb-4" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="px-3 py-1 rounded-lg text-sm"
                    style={{ 
                      background: 'hsl(var(--secondary))',
                      color: 'hsl(var(--foreground))'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
