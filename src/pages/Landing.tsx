import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Cloud, Shield, Zap, Globe, ArrowRight, Check, Play, Star, Twitter, Github, Linkedin, Sparkles, Lock, Users, BarChart3, Layers, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useEffect, useState } from "react";

const features = [
  {
    icon: Cloud,
    title: "Unlimited Storage",
    description: "Store all your files securely in the cloud with no limits",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "End-to-end encryption keeps your data safe and private",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Upload and access your files at blazing speeds",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Globe,
    title: "Access Anywhere",
    description: "Your files, available on any device, anywhere",
    color: "from-cyan-500 to-blue-600",
  },
];

const plans = [
  { storage: "15 GB", price: "Free", features: ["Basic sharing", "Web access", "Email support"], popular: false },
  { storage: "100 GB", price: "$2.99", period: "/mo", features: ["Advanced sharing", "Priority upload", "Chat support"], popular: true },
  { storage: "2 TB", price: "$9.99", period: "/mo", features: ["Unlimited sharing", "API access", "24/7 support"], popular: false },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Designer at Figma",
    content: "CloudVault has completely transformed how I manage my design files. It's incredibly fast and the UI is gorgeous.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Michael Chen",
    role: "CTO at TechStart",
    content: "We migrated our entire team to CloudVault. The security features and collaboration tools are unmatched.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Emily Davis",
    role: "Freelance Photographer",
    content: "As a photographer, I need reliable storage for thousands of high-res images. CloudVault delivers every time.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
];

const stats = [
  { value: "50M+", label: "Active Users", icon: Users },
  { value: "10B+", label: "Files Stored", icon: Layers },
  { value: "99.99%", label: "Uptime", icon: BarChart3 },
  { value: "150+", label: "Countries", icon: Globe },
];

// Floating particles component
const FloatingParticles = () => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Animated gradient orbs
const GradientOrbs = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden">
    <motion.div
      animate={{
        x: [0, 150, 0],
        y: [0, -100, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-violet-600/30 via-purple-500/20 to-transparent rounded-full blur-3xl"
    />
    <motion.div
      animate={{
        x: [0, -150, 0],
        y: [0, 100, 0],
        scale: [1.2, 1, 1.2],
      }}
      transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-1/3 -right-40 w-[700px] h-[700px] bg-gradient-to-bl from-cyan-500/25 via-blue-500/15 to-transparent rounded-full blur-3xl"
    />
    <motion.div
      animate={{
        x: [0, 100, 0],
        y: [0, -50, 0],
        rotate: [0, 180, 360],
      }}
      transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      className="absolute -bottom-40 left-1/3 w-[800px] h-[800px] bg-gradient-to-tr from-pink-500/20 via-rose-500/10 to-transparent rounded-full blur-3xl"
    />
    <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px]" />
  </div>
);

// Mouse follower glow
const MouseGlow = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const springConfig = { stiffness: 150, damping: 15 };
  const x = useSpring(mousePosition.x, springConfig);
  const y = useSpring(mousePosition.y, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed w-[400px] h-[400px] rounded-full pointer-events-none z-0"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        background: "radial-gradient(circle, hsl(var(--primary) / 0.08) 0%, transparent 70%)",
      }}
    />
  );
};

// Animated counter
const AnimatedCounter = ({ value, label, icon: Icon }: { value: string; label: string; icon: any }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      whileHover={{ scale: 1.05, y: -5 }}
      className="relative group cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative p-6 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
        >
          <Icon className="w-6 h-6 text-primary" />
        </motion.div>
        <motion.p
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: 0.3, type: "spring" }}
          className="text-4xl md:text-5xl font-bold gradient-text mb-2"
        >
          {value}
        </motion.p>
        <p className="text-muted-foreground text-sm">{label}</p>
      </div>
    </motion.div>
  );
};

// Feature card with 3D tilt
const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX((y - centerY) / 10);
    setRotateY((centerX - x) / 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="relative group cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
      <div className="relative glass rounded-3xl p-8 border border-glass-border/10 hover:border-primary/30 transition-all duration-500 h-full">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-2xl group-hover:from-primary/10 transition-all duration-500" />
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
          style={{ transform: "translateZ(20px)" }}
        >
          <feature.icon className="w-8 h-8 text-white" />
        </motion.div>
        <h3 className="text-xl font-bold mb-3" style={{ transform: "translateZ(10px)" }}>{feature.title}</h3>
        <p className="text-muted-foreground leading-relaxed" style={{ transform: "translateZ(5px)" }}>{feature.description}</p>
      </div>
    </motion.div>
  );
};

// Testimonial card
const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, rotateY: -10 }}
    whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.15, type: "spring" }}
    whileHover={{ y: -10, scale: 1.02 }}
    className="relative group"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative glass rounded-3xl p-8 border border-glass-border/10 hover:border-primary/30 transition-all duration-500">
      <div className="absolute -top-3 -right-3">
        <motion.div
          animate={{ rotate: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center"
        >
          <Star className="w-5 h-5 text-white fill-white" />
        </motion.div>
      </div>
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, j) => (
          <motion.div
            key={j}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + j * 0.05 }}
          >
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
          </motion.div>
        ))}
      </div>
      <p className="text-foreground text-lg mb-8 leading-relaxed">"{testimonial.content}"</p>
      <div className="flex items-center gap-4">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-gradient-end rounded-full blur-md opacity-50" />
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="relative w-14 h-14 rounded-full object-cover ring-2 ring-primary/30"
          />
        </motion.div>
        <div>
          <p className="font-semibold text-lg">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
        </div>
      </div>
    </div>
  </motion.div>
);

// Pricing card
const PricingCard = ({ plan, index }: { plan: typeof plans[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, type: "spring" }}
    whileHover={{ y: -10, scale: 1.03 }}
    className={`relative ${plan.popular ? 'z-10' : ''}`}
  >
    {plan.popular && (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-gradient-end text-xs font-semibold text-white shadow-lg"
      >
        Most Popular
      </motion.div>
    )}
    <div className={`relative glass rounded-3xl p-8 border transition-all duration-500 h-full ${
      plan.popular 
        ? 'border-primary/50 shadow-[0_0_50px_rgba(139,92,246,0.3)]' 
        : 'border-glass-border/10 hover:border-primary/30'
    }`}>
      {plan.popular && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-gradient-end/10 rounded-3xl" />
      )}
      <div className="relative">
        <h3 className="text-2xl font-bold mb-2">{plan.storage}</h3>
        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-4xl font-bold gradient-text">{plan.price}</span>
          {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
        </div>
        <ul className="space-y-4 mb-8">
          {plan.features.map((feature, i) => (
            <motion.li
              key={feature}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + i * 0.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-muted-foreground">{feature}</span>
            </motion.li>
          ))}
        </ul>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            className={`w-full py-6 text-lg font-semibold ${
              plan.popular
                ? 'bg-gradient-to-r from-primary via-gradient-mid to-gradient-end text-white hover:opacity-90 shadow-lg'
                : 'bg-secondary/50 hover:bg-secondary text-foreground'
            }`}
          >
            Get Started
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </div>
  </motion.div>
);

const Landing = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <GradientOrbs />
      <MouseGlow />
      <FloatingParticles />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl px-6 py-3 flex items-center justify-between border border-glass-border/20"
          >
            <Link to="/" className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 180, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary via-gradient-mid to-gradient-end flex items-center justify-center shadow-lg"
              >
                <Cloud className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-xl font-bold gradient-text">CloudVault</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {['Pricing', 'About', 'Careers'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-foreground transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-gradient-end group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <Link to="/login">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="ghost" className="hover:bg-secondary/50">
                    Sign In
                  </Button>
                </motion.div>
              </Link>
              <Link to="/login?signup=true">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button className="bg-gradient-to-r from-primary via-gradient-mid to-gradient-end text-white hover:opacity-90 shadow-lg shadow-primary/25">
                    Get Started
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </motion.span>
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center pt-24 pb-32 relative">
        <motion.div style={{ y, opacity, scale }} className="text-center max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass border border-glass-border/20 mb-10 cursor-pointer group"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
              </motion.div>
              <span className="text-sm bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent font-medium">
                New: AI-powered file organization
              </span>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-6xl md:text-8xl font-bold mb-8 leading-[1.1] tracking-tight"
            >
              Your files,{" "}
              <span className="relative inline-block">
                <motion.span
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="gradient-text bg-[length:200%_200%]"
                >
                  everywhere
                </motion.span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-gradient-mid to-gradient-end rounded-full origin-left"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              The most beautiful cloud storage experience. Store, share, and collaborate 
              on files from anywhere in the world.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Link to="/login?signup=true">
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary via-gradient-mid to-gradient-end text-white hover:opacity-90 text-lg px-10 py-7 rounded-2xl shadow-2xl shadow-primary/30 relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center">
                      Start for Free
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-gradient-end via-gradient-mid to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  </Button>
                </motion.div>
              </Link>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-glass-border/30 hover:bg-secondary/50 text-lg px-10 py-7 rounded-2xl group backdrop-blur-xl"
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
            >
              {[
                { text: "No credit card required", icon: Check },
                { text: "15 GB free storage", icon: Cloud },
                { text: "Cancel anytime", icon: Lock },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-glass-border/10"
                >
                  <item.icon className="w-4 h-4 text-primary" />
                  {item.text}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <MousePointer2 className="w-5 h-5" />
            <span className="text-xs">Scroll to explore</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Interactive 3D File Orbit */}
      <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              All your files, <span className="gradient-text">one place</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Documents, images, videos — everything organized and accessible from anywhere
            </p>
          </motion.div>

          {/* 3D Orbit Container */}
          <div className="relative h-[500px] flex items-center justify-center">
            {/* Central Hub */}
            <motion.div
              animate={{ 
                boxShadow: [
                  "0 0 60px 20px rgba(139, 92, 246, 0.3)",
                  "0 0 100px 40px rgba(139, 92, 246, 0.5)",
                  "0 0 60px 20px rgba(139, 92, 246, 0.3)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-28 h-28 rounded-full bg-gradient-to-br from-primary via-gradient-mid to-gradient-end flex items-center justify-center z-20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Cloud className="w-14 h-14 text-white" />
              </motion.div>
            </motion.div>

            {/* Orbit Ring 1 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-[300px] h-[300px] border border-primary/20 rounded-full"
              style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg)" }}
            >
              {[
                { icon: "📄", label: "Docs", angle: 0 },
                { icon: "🖼️", label: "Images", angle: 120 },
                { icon: "🎬", label: "Videos", angle: 240 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: `rotate(${item.angle}deg) translateY(-150px) rotate(-${item.angle}deg) rotateX(-60deg)`,
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    className="glass w-16 h-16 rounded-2xl flex items-center justify-center text-2xl border border-glass-border/30 cursor-pointer shadow-xl"
                  >
                    {item.icon}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* Orbit Ring 2 */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-[450px] h-[450px] border border-gradient-end/15 rounded-full"
              style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg)" }}
            >
              {[
                { icon: "📊", label: "Sheets", angle: 45 },
                { icon: "🎵", label: "Audio", angle: 135 },
                { icon: "📁", label: "Folders", angle: 225 },
                { icon: "💾", label: "Backups", angle: 315 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: `rotate(${item.angle}deg) translateY(-225px) rotate(-${item.angle}deg) rotateX(-60deg)`,
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
                    className="glass w-14 h-14 rounded-xl flex items-center justify-center text-xl border border-glass-border/20 cursor-pointer shadow-lg"
                  >
                    {item.icon}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* Floating Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              animate={{ y: [0, -10, 0] }}
              transition={{ y: { duration: 4, repeat: Infinity } }}
              className="absolute left-0 top-1/4 glass rounded-2xl p-5 border border-glass-border/20 hidden md:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="font-semibold">99.99% Uptime</p>
                  <p className="text-xs text-muted-foreground">Always available</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              animate={{ y: [0, 10, 0] }}
              transition={{ y: { duration: 3.5, repeat: Infinity } }}
              className="absolute right-0 bottom-1/4 glass rounded-2xl p-5 border border-glass-border/20 hidden md:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">256-bit Encryption</p>
                  <p className="text-xs text-muted-foreground">Bank-level security</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              animate={{ x: [-5, 5, -5] }}
              transition={{ x: { duration: 5, repeat: Infinity } }}
              className="absolute left-1/4 bottom-10 glass rounded-2xl p-4 border border-glass-border/20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="font-semibold">10 Gbps Speed</p>
                  <p className="text-xs text-muted-foreground">Lightning fast</p>
                </div>
              </div>
            </motion.div>

            {/* Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                  <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.circle
                cx="50%"
                cy="50%"
                r="80"
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="1"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "center" }}
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Trusted By - Enhanced */}
      <section className="py-24 relative overflow-hidden bg-background">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.03),transparent_70%)]" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-glass-border/20 mb-4">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-emerald-500"
              />
              <span className="text-sm text-muted-foreground">Powering 50M+ users worldwide</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold">
              Trusted by <span className="gradient-text">industry leaders</span>
            </h3>
          </motion.div>

          {/* Infinite Marquee */}
          <div className="relative">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
            
            {/* First row - left to right */}
            <div className="flex overflow-hidden mb-6">
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="flex gap-8 shrink-0"
              >
                {[...Array(2)].map((_, setIndex) => (
                  <div key={setIndex} className="flex gap-8">
                    {[
                      { name: "Google", color: "from-blue-500 to-green-500" },
                      { name: "Meta", color: "from-blue-600 to-indigo-600" },
                      { name: "Apple", color: "from-gray-400 to-gray-600" },
                      { name: "Netflix", color: "from-red-600 to-red-500" },
                      { name: "Spotify", color: "from-green-500 to-green-600" },
                      { name: "Adobe", color: "from-red-500 to-red-600" },
                    ].map((company, i) => (
                      <motion.div
                        key={`${setIndex}-${i}`}
                        whileHover={{ scale: 1.1, y: -5 }}
                        className="group relative"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-r ${company.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
                        <div className="relative glass rounded-2xl px-8 py-5 border border-glass-border/10 group-hover:border-primary/30 transition-all duration-300 cursor-pointer">
                          <span className="text-2xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent group-hover:from-primary group-hover:to-gradient-end transition-all duration-300">
                            {company.name}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Second row - right to left */}
            <div className="flex overflow-hidden">
              <motion.div
                animate={{ x: ["-50%", "0%"] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="flex gap-8 shrink-0"
              >
                {[...Array(2)].map((_, setIndex) => (
                  <div key={setIndex} className="flex gap-8">
                    {[
                      { name: "Microsoft", color: "from-blue-500 to-cyan-500" },
                      { name: "Amazon", color: "from-orange-500 to-yellow-500" },
                      { name: "Slack", color: "from-purple-500 to-pink-500" },
                      { name: "Dropbox", color: "from-blue-500 to-blue-600" },
                      { name: "Figma", color: "from-pink-500 to-purple-500" },
                      { name: "Notion", color: "from-gray-600 to-gray-800" },
                    ].map((company, i) => (
                      <motion.div
                        key={`${setIndex}-${i}`}
                        whileHover={{ scale: 1.1, y: -5 }}
                        className="group relative"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-r ${company.color} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
                        <div className="relative glass rounded-2xl px-8 py-5 border border-glass-border/10 group-hover:border-primary/30 transition-all duration-300 cursor-pointer">
                          <span className="text-2xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent group-hover:from-primary group-hover:to-gradient-end transition-all duration-300">
                            {company.name}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Stats below */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16 max-w-4xl mx-auto px-6"
          >
            {[
              { value: "500K+", label: "Companies" },
              { value: "99.9%", label: "Satisfaction" },
              { value: "24/7", label: "Support" },
              { value: "150+", label: "Countries" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 rounded-full glass border border-glass-border/20 text-sm text-muted-foreground mb-6"
            >
              Features
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Everything you need</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Powerful features to manage your digital life with ease and style
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative glass rounded-[2rem] border border-glass-border/20 p-4 md:p-8 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-gradient-end/5" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <AnimatedCounter key={stat.label} {...stat} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 rounded-full glass border border-glass-border/20 text-sm text-muted-foreground mb-6"
            >
              Testimonials
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Loved by creators</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              See what our amazing community has to say about their experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 rounded-full glass border border-glass-border/20 text-sm text-muted-foreground mb-6"
            >
              Pricing
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Simple, transparent pricing</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Start free, upgrade when you need more space
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <PricingCard key={plan.storage} plan={plan} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Interactive Steps */}
      <section className="py-32 relative bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_50%)]" />
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-glass-border/20 text-sm text-muted-foreground mb-6"
            >
              <Zap className="w-4 h-4 text-primary" />
              Simple & Fast
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              How it <span className="gradient-text">works</span>
            </h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Get started in seconds — no complicated setup required
            </p>
          </motion.div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                step: "01",
                icon: Users,
                title: "Create Account",
                description: "Sign up in seconds with your email or social accounts",
                color: "from-violet-500 to-purple-600",
              },
              {
                step: "02",
                icon: Cloud,
                title: "Upload Files",
                description: "Drag and drop your files — we'll handle the rest",
                color: "from-cyan-500 to-blue-600",
              },
              {
                step: "03",
                icon: Globe,
                title: "Access Anywhere",
                description: "Your files sync instantly across all your devices",
                color: "from-emerald-500 to-teal-600",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                {/* Connection line */}
                {i < 2 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.2, duration: 0.5 }}
                    className="hidden md:block absolute top-20 left-[60%] right-[-40%] h-px bg-gradient-to-r from-primary/50 to-transparent origin-left"
                  />
                )}
                
                <div className="relative glass rounded-3xl p-8 border border-glass-border/10 hover:border-primary/30 transition-all duration-500 h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                  
                  {/* Step number */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="absolute -top-4 -right-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-gradient-end/20 border border-primary/30 flex items-center justify-center text-sm font-bold text-primary"
                  >
                    {item.step}
                  </motion.div>

                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Demo Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-3xl border border-glass-border/20 overflow-hidden">
              <div className="grid md:grid-cols-2">
                {/* Left - Interactive Upload Demo */}
                <div className="p-8 md:p-12 flex items-center justify-center bg-gradient-to-br from-primary/5 to-transparent">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative w-full max-w-sm"
                  >
                    {/* Upload zone simulation */}
                    <motion.div
                      animate={{ 
                        borderColor: ["hsl(var(--primary) / 0.3)", "hsl(var(--primary) / 0.6)", "hsl(var(--primary) / 0.3)"],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="border-2 border-dashed rounded-2xl p-8 text-center bg-background/50 backdrop-blur-sm"
                    >
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4"
                      >
                        <Cloud className="w-8 h-8 text-primary" />
                      </motion.div>
                      <p className="font-semibold mb-2">Drop your files here</p>
                      <p className="text-sm text-muted-foreground">or click to browse</p>
                      
                      {/* Simulated files */}
                      <div className="mt-6 space-y-2">
                        {[
                          { name: "project.pdf", progress: 100 },
                          { name: "photos.zip", progress: 75 },
                          { name: "video.mp4", progress: 45 },
                        ].map((file, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 + i * 0.15 }}
                            className="flex items-center gap-3 p-3 rounded-xl bg-background/80 border border-glass-border/20"
                          >
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <Layers className="w-4 h-4 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">{file.name}</p>
                              <div className="w-full h-1.5 rounded-full bg-primary/20 mt-1 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${file.progress}%` }}
                                  viewport={{ once: true }}
                                  transition={{ delay: 0.8 + i * 0.15, duration: 1 }}
                                  className="h-full bg-gradient-to-r from-primary to-gradient-end rounded-full"
                                />
                              </div>
                            </div>
                            <span className="text-xs text-muted-foreground">{file.progress}%</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Right - CTA */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">
                      Start uploading <span className="gradient-text">today</span>
                    </h3>
                    <p className="text-muted-foreground text-lg mb-8">
                      Get 15GB free storage instantly. No credit card required.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                      <Link to="/login?signup=true">
                        <motion.div
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            size="lg"
                            className="bg-gradient-to-r from-primary via-gradient-mid to-gradient-end text-white hover:opacity-90 text-lg px-8 py-6 rounded-xl shadow-lg w-full sm:w-auto"
                          >
                            Get Started Free
                            <ArrowRight className="w-5 h-5 ml-2" />
                          </Button>
                        </motion.div>
                      </Link>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      {[
                        { icon: Check, text: "Free 15GB storage" },
                        { icon: Shield, text: "Encrypted" },
                        { icon: Zap, text: "Instant sync" },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                            <item.icon className="w-3 h-3 text-primary" />
                          </div>
                          {item.text}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-glass-border/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-6">
                <motion.div
                  whileHover={{ rotate: 180 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-gradient-mid to-gradient-end flex items-center justify-center shadow-lg"
                >
                  <Cloud className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-2xl font-bold gradient-text">CloudVault</span>
              </Link>
              <p className="text-muted-foreground mb-6 max-w-xs leading-relaxed">
                The most beautiful cloud storage experience. Store, share, and collaborate with ease.
              </p>
              <div className="flex gap-4">
                {[Twitter, Github, Linkedin].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-xl glass border border-glass-border/20 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Security", "Updates"] },
              { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
              { title: "Legal", links: ["Privacy", "Terms", "Cookies", "License"] },
            ].map((column) => (
              <div key={column.title}>
                <h4 className="font-semibold mb-6">{column.title}</h4>
                <ul className="space-y-4">
                  {column.links.map((link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        whileHover={{ x: 4 }}
                        className="text-muted-foreground hover:text-foreground transition-colors inline-block"
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-10 border-t border-glass-border/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 CloudVault. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Made with</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-red-500"
              >
                ❤️
              </motion.span>
              <span className="text-sm text-muted-foreground">by the CloudVault team</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
