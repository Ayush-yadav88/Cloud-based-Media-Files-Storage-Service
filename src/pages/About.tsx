import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Cloud, Heart, Globe, Users, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "50M+", label: "Active Users" },
  { value: "10B+", label: "Files Stored" },
  { value: "150+", label: "Countries" },
  { value: "99.99%", label: "Uptime" },
];

const values = [
  {
    icon: Heart,
    title: "User First",
    description: "Every decision we make starts with asking: how does this benefit our users?",
  },
  {
    icon: Globe,
    title: "Global Access",
    description: "Your files should be accessible anywhere, anytime, on any device.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe in the power of working together, both internally and with our users.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in everything we do, from code to customer support.",
  },
];

const team = [
  { name: "Alex Chen", role: "CEO & Co-founder", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" },
  { name: "Sarah Miller", role: "CTO & Co-founder", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face" },
  { name: "James Wilson", role: "Head of Design", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face" },
  { name: "Emily Zhang", role: "Head of Engineering", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-start/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-gradient-end/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass sticky top-0 z-50 border-b border-glass-border/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Cloud className="w-5 h-5 text-background" />
            </div>
            <span className="text-xl font-bold gradient-text">CloudVault</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link to="/about" className="text-foreground font-medium">About</Link>
            <Link to="/careers" className="text-muted-foreground hover:text-foreground transition-colors">Careers</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost" className="hover:bg-secondary/50">Sign In</Button>
            </Link>
            <Link to="/login?signup=true">
              <Button className="bg-gradient-primary text-background hover:opacity-90">Get Started</Button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 rounded-3xl bg-gradient-primary flex items-center justify-center mx-auto mb-8 glow"
            >
              <Cloud className="w-10 h-10 text-background" />
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              We're building the <span className="gradient-text">future</span> of cloud storage
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Founded in 2020, CloudVault is on a mission to make file storage beautiful, 
              secure, and accessible to everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <motion.p
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 + 0.2, type: "spring" }}
                  className="text-5xl font-bold gradient-text mb-2"
                >
                  {stat.value}
                </motion.p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  CloudVault started with a simple observation: existing cloud storage 
                  solutions were either ugly, insecure, or complicated. We knew there 
                  had to be a better way.
                </p>
                <p>
                  Our founders, Alex and Sarah, met at a hackathon in San Francisco 
                  where they built the first prototype of CloudVault in just 48 hours. 
                  The response was overwhelming.
                </p>
                <p>
                  Today, we're a team of 200+ passionate individuals across 15 countries, 
                  united by our mission to make cloud storage beautiful and accessible 
                  to everyone.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 border border-glass-border/20"
            >
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center"
                  >
                    <Cloud className="w-8 h-8 text-primary/50" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass rounded-2xl p-6 border border-glass-border/20 hover:border-primary/30 transition-colors"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-14 h-14 rounded-xl bg-gradient-primary/20 flex items-center justify-center mb-4"
                >
                  <value.icon className="w-7 h-7 text-primary" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Meet the Team</h2>
            <p className="text-muted-foreground text-lg">The people behind CloudVault</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative mb-4 mx-auto w-32 h-32"
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity blur-xl" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover border-2 border-glass-border/20 group-hover:border-primary/50 transition-colors"
                  />
                </motion.div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center border border-glass-border/20 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gradient-start/10 via-gradient-mid/10 to-gradient-end/10" />
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4">Join our journey</h2>
              <p className="text-muted-foreground text-lg mb-8">
                We're always looking for talented people to join our team
              </p>
              <Link to="/careers">
                <Button size="lg" className="bg-gradient-primary text-background hover:opacity-90 text-lg px-8 py-6 glow">
                  View Open Positions
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-glass-border/10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <Cloud className="w-4 h-4 text-background" />
                </div>
                <span className="font-semibold">CloudVault</span>
              </Link>
              <p className="text-sm text-muted-foreground">
                The most beautiful cloud storage experience.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link to="/pricing" className="block hover:text-foreground transition-colors">Pricing</Link>
                <Link to="/" className="block hover:text-foreground transition-colors">Features</Link>
                <Link to="/" className="block hover:text-foreground transition-colors">Security</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link to="/about" className="block hover:text-foreground transition-colors">About</Link>
                <Link to="/careers" className="block hover:text-foreground transition-colors">Careers</Link>
                <Link to="/" className="block hover:text-foreground transition-colors">Blog</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link to="/" className="block hover:text-foreground transition-colors">Help Center</Link>
                <Link to="/" className="block hover:text-foreground transition-colors">Contact</Link>
                <Link to="/" className="block hover:text-foreground transition-colors">Status</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-glass-border/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2024 CloudVault. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link to="/" className="hover:text-foreground transition-colors">Terms</Link>
              <Link to="/" className="hover:text-foreground transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
