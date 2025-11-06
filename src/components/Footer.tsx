import { Linkedin, Mail, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer
      className="py-12 px-6"
      style={{ background: "hsl(var(--foreground))" }}
    >
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div style={{ color: "white" }}>
            <h3 className="text-2xl font-bold mb-2">Chourfi Abderrahim</h3>
            <p style={{ color: "rgba(255, 255, 255, 0.7)" }}>
              Big Data & Data Science | IA & DevOps
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/in/abderrahim-chourfi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: "rgba(255, 255, 255, 0.1)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--gradient-primary)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <Linkedin size={24} style={{ color: "white" }} />
            </a>
            <a
              href="mailto:Abderrahimchourfi100@gmail.com"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: "rgba(255, 255, 255, 0.1)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--gradient-primary)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <Mail size={24} style={{ color: "white" }} />
            </a>
            <a
              href="https://github.com/Abdohllmm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: "rgba(255, 255, 255, 0.1)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--gradient-primary)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <Github size={24} style={{ color: "white" }} />
            </a>
          </div>
        </div>

        <div
          className="mt-8 pt-8 text-center"
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            color: "rgba(255, 255, 255, 0.6)",
          }}
        >
          <p>© 2025 Chourfi Abderrahim. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
