import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Users, TrendingUp, Award, Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663486882399/SxdXruwwxBfHZiVt6ZHNLm/directpro-hero-bg-XHqoXbJpcMixCwNF5JsrGU.webp";

export default function Home() {
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", contactForm);
    setContactForm({ name: "", email: "", message: "" });
    alert("Thank you for your inquiry! We will contact you soon.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <span className="font-bold text-xl text-primary">DirectPro</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#services" className="text-foreground hover:text-primary transition">Services</a>
            <a href="#team" className="text-foreground hover:text-primary transition">Team</a>
            <a href="#contact" className="text-foreground hover:text-primary transition">Contact</a>
          </div>
          <Button className="bg-accent hover:bg-amber-600 text-primary">Get Started</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The Future of <span className="text-accent">Direct Sales</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Empower your sales team with cutting-edge tools and proven strategies to maximize revenue and build lasting customer relationships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-accent hover:bg-amber-600 text-primary px-8 py-6 text-lg">
              Start Your Journey <ArrowRight className="ml-2" />
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-primary mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions designed for modern door-to-door sales organizations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="w-12 h-12 text-accent" />,
                title: "Sales Training",
                description: "Industry-leading training programs to enhance your team's selling skills and close rates."
              },
              {
                icon: <Users className="w-12 h-12 text-accent" />,
                title: "Team Management",
                description: "Advanced tools for recruiting, managing, and motivating your sales force."
              },
              {
                icon: <Award className="w-12 h-12 text-accent" />,
                title: "Performance Analytics",
                description: "Real-time insights into team performance, KPIs, and revenue optimization."
              }
            ].map((service, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow border-0 bg-gray-50">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-primary text-white">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Active Companies" },
              { number: "50K+", label: "Sales Professionals" },
              { number: "$2B+", label: "Annual Revenue Generated" },
              { number: "98%", label: "Customer Satisfaction" }
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl font-bold text-accent mb-2">{stat.number}</div>
                <p className="text-gray-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="section-padding bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-primary mb-4">Why Choose DirectPro?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Trusted by leading companies worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "Expert Leadership",
                description: "Our team brings 50+ years of combined experience in direct sales and business development."
              },
              {
                title: "Proven Methodology",
                description: "Tested strategies that consistently deliver results for companies of all sizes."
              },
              {
                title: "24/7 Support",
                description: "Dedicated support team available round-the-clock to ensure your success."
              },
              {
                title: "Continuous Innovation",
                description: "Regular updates and new features to keep you ahead of the competition."
              }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-primary mb-4">Get In Touch</h2>
              <p className="text-xl text-muted-foreground">
                Ready to transform your sales organization? Contact us today.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <textarea
                  placeholder="Your Message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <Button type="submit" className="w-full bg-primary hover:bg-blue-800 text-white py-3">
                  Send Message
                </Button>
              </form>

              {/* Contact Info */}
              <div className="space-y-8">
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-primary mb-1">Phone</h4>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-primary mb-1">Email</h4>
                    <p className="text-muted-foreground">hello@directpro.com</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-primary mb-1">Address</h4>
                    <p className="text-muted-foreground">123 Business Ave, Suite 100<br />New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
                  <span className="text-primary font-bold">D</span>
                </div>
                <span className="font-bold">DirectPro</span>
              </div>
              <p className="text-gray-300 text-sm">Empowering direct sales organizations worldwide.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Services</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-700 pt-8 text-center text-gray-300 text-sm">
            <p>&copy; 2026 DirectPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
