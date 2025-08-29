import { ServiceCard } from "./ServiceCard";
import { Monitor, Server, Globe, Zap } from "lucide-react";

export const ServicesPoster = () => {
  const services = [
    {
      icon: <Monitor size={32} />,
      title: "PC Building",
      description: "Custom PC builds tailored to your needs - from gaming to workstations. Premium components with warranty.",
      priceRange: "₹15,000 - All Range",
      features: [
        "Custom component selection",
        "Professional assembly & testing", 
        "1-year warranty support",
        "Performance optimization",
        "Cable management & aesthetics"
      ],
      isPrimary: true
    },
    {
      icon: <Server size={32} />,
      title: "Network Server Build",
      description: "Enterprise-grade Network-server & storage-server  solutions for businesses. Scalable infrastructure with 24/7 monitoring support.",
      priceRange: "₹25,000 - ₹2,50,000",
      features: [
        "Enterprise hardware selection",
        "Storage configuration", 
        "Network security setup",
        "Remote monitoring",
        "Backup solutions"
      ],
      isPrimary: true
    },
    {
      icon: <Globe size={32} />,
      title: "Web Development", 
      description: "Modern, responsive websites and web applications. From simple landing pages to complex e-commerce platforms.",
      priceRange: "₹10,000 - ₹1,00,000",
      features: [
        "Responsive design",
        "SEO optimization",
        "Content management system",
        "E-commerce integration",
        "Maintenance & support"
      ],
      isPrimary: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-netspark-light-gray to-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-netspark-navy to-netspark-orange bg-clip-text text-transparent">
            <h1 className="text-5xl font-bold mb-4">
              Premium Tech Solutions
            </h1>
          </div>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your trusted partner for PC builds, network infrastructure, and web development. 
            Quality service with competitive pricing in India.
          </p>
          
          <div className="flex items-center justify-center gap-2 mt-6">
            <Zap className="text-netspark-orange" size={24} />
            <span className="text-lg font-semibold text-netspark-navy">
              Your Network. Our Mission.
            </span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        {/* Contact Section */}
        <div className="text-center bg-gradient-to-r from-netspark-navy to-netspark-navy/90 text-white rounded-2xl p-12 shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Contact NetSpark Solutions today for a personalized quote. 
            We're committed to delivering excellence in every project.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="text-netspark-orange font-semibold text-lg">
              📧 Contact us about details in the profile
            </div>
            <div className="text-white/80">•</div>
            <div className="text-netspark-orange font-semibold text-lg">
              🏆 Quality guaranteed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};