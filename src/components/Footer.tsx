import { Link } from "react-router-dom";
import { Instagram, Linkedin, Twitter, Facebook } from "lucide-react";
import logo from "@/assets/paul-foh-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/paulfoh/", label: "Instagram" },
    { icon: Linkedin, href: "https://uk.linkedin.com/in/paul-foh-60a09720", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/paulfoh", label: "Twitter" },
    { icon: Facebook, href: "https://www.facebook.com/paulfohinspires/", label: "Facebook" },
  ];

  const quickLinks = [
    { name: "About", path: "/about" },
    { name: "Podcast", path: "/podcast" },
    { name: "Store", path: "/store" },
    { name: "Work With Me", path: "/work-with-me" },
    { name: "Contact", path: "/contact" },
  ];

  const resourceLinks = [
    { name: "The FOH Letters", href: "https://paulfoh.substack.com/" },
    { name: "Sales Factory Community", href: "https://selar.com/salesfactorytelegram" },
    { name: "Book Bundle", href: "https://selar.com/paulfohbookpromo" },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/">
              <img src={logo} alt="Paul Foh" className="h-12 w-auto" />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Africa's #1 Sales Coach. Helping entrepreneurs and businesses
              increase sales through proven strategies.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-foreground mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-foreground mb-6">
              Resources
            </h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter CTA */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-foreground mb-6">
              The FOH Letters
            </h4>
            <p className="text-muted-foreground text-sm mb-4">
              Join 12,000+ subscribers for weekly sales and growth strategies.
            </p>
            <a
              href="https://paulfoh.substack.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-gold text-primary-foreground px-6 py-3 rounded-md font-medium text-sm hover:opacity-90 transition-opacity shadow-gold"
            >
              Subscribe Free
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} PaulFoh.com. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
