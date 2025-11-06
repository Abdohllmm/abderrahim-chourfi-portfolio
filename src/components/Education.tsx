import { GraduationCap, Calendar } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Master Big Data & Data Science",
      period: "2024 – en cours",
      school: "FSBM Casablanca",
      description:
        "Spécialisation en Data Science, Machine Learning et Big Data",
    },
    {
      degree: "Licence en Sciences Mathématiques et Informatique",
      period: "2023 – 2024",
      school: "FSBM Casablanca",
      description: "Formation en informatique et mathématiques appliquées",
    },
    {
      degree: "DEUG en Sciences Mathématiques et Informatique",
      period: "2021 – 2023",
      school: "FSBM Casablanca",
      description: "Fondamentaux en informatique et mathématiques",
    },
    {
      degree: "Baccalauréat Scientifique – Sciences Physiques",
      period: "2020 – 2021",
      school: "Lycée EL KINDI Casablanca",
      description: "Option Française",
    },
  ];

  return (
    <section id="education" className="section">
      <div className="container-custom">
        <h2 className="fade-in text-center mb-4">
          <span className="text-gradient">Formation</span>
        </h2>
        <p className="fade-in-delay-1 text-center text-lg mb-12" style={{ color: 'hsl(var(--muted-foreground))' }}>
          Parcours académique et diplômes
        </p>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div 
              key={index}
              className="card-professional fade-in-delay-2"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div 
                  className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ background: 'var(--gradient-primary)' }}
                >
                  <GraduationCap size={32} style={{ color: 'white' }} />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl mb-2">{edu.degree}</h3>
                  <div className="flex items-center gap-2 mb-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    <Calendar size={16} />
                    <span className="font-medium">{edu.period}</span>
                  </div>
                  <p className="font-medium mb-2" style={{ color: 'hsl(var(--primary))' }}>
                    {edu.school}
                  </p>
                  <p style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {edu.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
