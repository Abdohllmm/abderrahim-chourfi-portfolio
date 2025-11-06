import { Mail, Phone, Linkedin } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import { FaGithub } from "react-icons/fa";
const Hero = () => {
  return (
    <section className="section min-h-screen flex items-center bg-gradient-to-br from-white via-blue-50/30 to-white">
      <div className="container-custom w-full">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="fade-in">
            <img
              src={profilePhoto}
              alt="Chourfi Abderrahim"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover"
              style={{ boxShadow: "var(--shadow-large)" }}
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="fade-in-delay-1 mb-4">
              Chourfi <span className="text-gradient">Abderrahim</span>
            </h1>
            <p
              className="fade-in-delay-2 text-xl md:text-2xl mb-6"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Étudiant Master Big Data & Data Science
            </p>
            <p
              className="fade-in-delay-2 text-lg mb-8 max-w-2xl"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Passionné par l'IA, le Machine Learning, le Deep Learning, le NLP,
              le DevOps et le Développement. Je crée des solutions intelligentes
              et déployables à grande échelle.
            </p>

            <div className="fade-in-delay-3 flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href="https://github.com/Abdohllmm"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <FaGithub size={20} />
                Mon GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/abderrahim-chourfi"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-lg font-medium transition-all duration-300 border-2 inline-flex items-center gap-2"
                style={{
                  borderColor: "hsl(var(--primary))",
                  color: "hsl(var(--primary))",
                }}
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>

            <div
              className="fade-in-delay-3 mt-8 flex flex-wrap gap-6 justify-center md:justify-start text-sm"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+212 698-577531</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>Abderrahimchourfi100@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
