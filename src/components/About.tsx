import { Code, Brain, Cloud, Database } from "lucide-react";

const About = () => {
  const interests = [
    { icon: Brain, title: "Intelligence Artificielle", desc: "ML, DL, NLP" },
    { icon: Code, title: "Développement", desc: "Python, Java, C++" },
    { icon: Cloud, title: "DevOps", desc: "Docker, Kubernetes, CI/CD" },
    { icon: Database, title: "Big Data", desc: "Analytics, Data Science" }
  ];

  return (
    <section
      id="about"
      className="section"
      style={{ background: "var(--gradient-subtle)" }}
    >
      <div className="container-custom">
        <h2 className="fade-in text-center mb-4">
          À <span className="text-gradient">Propos</span>
        </h2>
        <p
          className="fade-in-delay-1 text-center text-lg mb-12 max-w-3xl mx-auto"
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          Curieux et passionné par les nouvelles technologies, je combine Data
          Science, Intelligence Artificielle, DevOps et Développement pour
          concevoir des solutions qui apprennent, s’adaptent et facilitent le
          quotidien. Mon ambition : transformer la complexité des données en
          intelligence exploitable.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {interests.map((interest, index) => (
            <div
              key={index}
              className="card-professional text-center fade-in-delay-2"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                style={{ background: "var(--gradient-primary)" }}
              >
                <interest.icon size={32} style={{ color: "white" }} />
              </div>
              <h3 className="text-xl mb-2">{interest.title}</h3>
              <p style={{ color: "hsl(var(--muted-foreground))" }}>
                {interest.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 fade-in-delay-3">
          <h3 className="text-2xl mb-6 text-center">Compétences Générales</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Écoute Active",
              "Curiosité Intellectuelle",
              "Ponctualité",
              "Travail d'Équipe",
            ].map((skill, index) => (
              <div
                key={index}
                className="px-6 py-3 rounded-full"
                style={{
                  background: "hsl(var(--primary-light))",
                  color: "hsl(var(--primary-dark))",
                }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
