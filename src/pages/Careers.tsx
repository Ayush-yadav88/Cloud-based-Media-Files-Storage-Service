import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Cloud, MapPin, Clock, ArrowRight, Briefcase, Heart, Coffee, Plane, BookOpen, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";

const perks = [
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive medical, dental, and vision coverage" },
  { icon: Coffee, title: "Flexible Work", description: "Work from anywhere, anytime that suits you" },
  { icon: Plane, title: "Unlimited PTO", description: "Take the time you need to recharge" },
  { icon: BookOpen, title: "Learning Budget", description: "$3,000 annual budget for courses and books" },
  { icon: Dumbbell, title: "Fitness Allowance", description: "Monthly gym or wellness reimbursement" },
  { icon: Briefcase, title: "Equipment", description: "Top-tier MacBook Pro and accessories" },
];

const jobs = [
  {
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Build beautiful, performant interfaces that millions of users love.",
  },
  {
    title: "Backend Engineer",
    department: "Engineering",
    location: "San Francisco",
    type: "Full-time",
    description: "Scale our infrastructure to handle billions of files securely.",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    description: "Shape the future of how people interact with their files.",
  },
  {
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Keep our systems running smoothly at massive scale.",
  },
  {
    title: "Product Manager",
    department: "Product",
    location: "New York",
    type: "Full-time",
    description: "Drive product strategy and work with world-class teams.",
  },
  {
    title: "Customer Success Manager",
    department: "Support",
    location: "Remote",
    type: "Full-time",
    description: "Help our enterprise customers succeed with CloudVault.",
  },
];

const Careers = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-gradient-start/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/3 w-[600px] h-[600px] bg-gradient-end/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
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
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
            <Link to="/careers" className="text-foreground font-medium">Careers</Link>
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
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-glass-border/20 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-muted-foreground">We're hiring!</span>
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Build the <span className="gradient-text">future</span> with us
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join a team of passionate individuals working to make cloud storage 
              beautiful, secure, and accessible to everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass rounded-3xl border border-glass-border/20 p-8 md:p-12">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { value: "200+", label: "Team members" },
                { value: "15", label: "Countries" },
                { value: "4.9", label: "Glassdoor rating" },
                { value: "95%", label: "Would refer a friend" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <p className="text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Perks & Benefits</h2>
            <p className="text-muted-foreground text-lg">We take care of our team so they can take care of our users</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass rounded-2xl p-6 border border-glass-border/20 hover:border-primary/30 transition-all group"
              >
                <motion.div
                  whileHover={{ rotate: 10 }}
                  className="w-12 h-12 rounded-xl bg-gradient-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                >
                  <perk.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2">{perk.title}</h3>
                <p className="text-sm text-muted-foreground">{perk.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-muted-foreground text-lg">Find your next adventure</p>
          </motion.div>

          <div className="space-y-4">
            {jobs.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 5 }}
                className="glass rounded-2xl p-6 border border-glass-border/20 hover:border-primary/30 transition-all group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <span className="px-2 py-0.5 text-xs rounded-full bg-primary/20 text-primary">
                        {job.department}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{job.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button className="bg-gradient-primary text-background hover:opacity-90 group-hover:glow transition-all">
                      Apply Now
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Our Culture</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  At CloudVault, we believe that the best work happens when people 
                  are given autonomy, trust, and the tools they need to succeed.
                </p>
                <p>
                  We're a remote-first company, which means you can work from anywhere 
                  in the world. We have team members across 15 countries and growing.
                </p>
                <p>
                  We value diversity, inclusion, and creating an environment where 
                  everyone can bring their authentic selves to work.
                </p>
              </div>
              <Link to="/about">
                <Button variant="outline" className="mt-6 border-glass-border/30">
                  Learn more about us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop",
              ].map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="overflow-hidden rounded-2xl"
                >
                  <img
                    src={img}
                    alt="Team culture"
                    className="w-full h-40 object-cover"
                  />
                </motion.div>
              ))}
            </motion.div>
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
              <h2 className="text-4xl font-bold mb-4">Don't see your role?</h2>
              <p className="text-muted-foreground text-lg mb-8">
                We're always looking for talented people. Send us your resume and we'll keep you in mind.
              </p>
              <Button size="lg" className="bg-gradient-primary text-background hover:opacity-90 text-lg px-8 py-6 glow">
                Send Resume
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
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

export default Careers;
