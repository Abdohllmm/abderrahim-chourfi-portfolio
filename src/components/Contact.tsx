import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "Abderrahimchourfi100@gmail.com",
      link: "mailto:Abderrahimchourfi100@gmail.com"
    },
    {
      icon: Phone,
      label: "Téléphone",
      value: "+212 698-577531",
      link: "tel:+212698577531"
    },
    {
      icon: MapPin,
      label: "Localisation",
      value: "Casablanca, Maroc",
      link: null
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Abderrahim Chourfi",
      link: "https://www.linkedin.com/in/abderrahim-chourfi"
    }
  ];

  return (
    <section id="contact" className="section" style={{ background: 'var(--gradient-subtle)' }}>
      <div className="container-custom">
        <h2 className="fade-in text-center mb-4">
          <span className="text-gradient">Contact</span>
        </h2>
        <p className="fade-in-delay-1 text-center text-lg mb-12" style={{ color: 'hsl(var(--muted-foreground))' }}>
          N'hésitez pas à me contacter pour toute opportunité ou collaboration
        </p>
        
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactInfo.map((info, index) => (
            <div 
              key={index}
              className="card-professional fade-in-delay-2"
            >
              <div className="flex items-start gap-4">
                <div 
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'var(--gradient-primary)' }}
                >
                  <info.icon size={24} style={{ color: 'white' }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium mb-1">{info.label}</h3>
                  {info.link ? (
                    <a 
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : undefined}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="transition-colors"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {info.value}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 fade-in-delay-3">
          <a 
            href="mailto:Abderrahimchourfi10@gmail.com"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Mail size={20} />
            Envoyer un Email
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
