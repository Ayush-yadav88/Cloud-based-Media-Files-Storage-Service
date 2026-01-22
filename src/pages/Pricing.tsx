import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Cloud, Check, ArrowRight, Zap, Shield, Users, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    storage: "15 GB",
    description: "Perfect for personal use",
    features: [
      "15 GB secure storage",
      "Access from any device",
      "Basic file sharing",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "per month",
    storage: "2 TB",
    description: "Best for professionals",
    features: [
      "2 TB secure storage",
      "Priority upload speeds",
      "Advanced sharing controls",
      "Version history (30 days)",
      "Priority support",
      "Offline access",
    ],
    popular: true,
  },
  {
    name: "Business",
    price: "$24.99",
    period: "per user/month",
    storage: "Unlimited",
    description: "For teams that need more",
    features: [
      "Unlimited storage",
      "Admin console",
      "Team collaboration tools",
      "Version history (unlimited)",
      "24/7 phone support",
      "Advanced security",
      "SSO & 2FA",
      "API access",
    ],
    popular: false,
  },
];

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Upload speeds up to 10x faster than competitors",
  },
  {
    icon: Shield,
    title: "Military-Grade Security",
    description: "256-bit AES encryption for all your files",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together seamlessly with shared folders",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our team is always here to help you",
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-start/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-end/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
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
            <Link to="/pricing" className="text-foreground font-medium">Pricing</Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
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
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Simple, <span className="gradient-text">transparent</span> pricing
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your needs. All plans include core features.
              No hidden fees, no surprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className={`relative glass rounded-3xl p-8 border ${
                  plan.popular
                    ? "border-primary/50 scale-105 z-10"
                    : "border-glass-border/20"
                }`}
              >
                {plan.popular && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-primary text-background text-sm font-semibold rounded-full"
                  >
                    Most Popular
                  </motion.div>
                )}

                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-primary mt-2 font-medium">{plan.storage} storage</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                <Link to="/login?signup=true">
                  <Button
                    className={`w-full py-6 ${
                      plan.popular
                        ? "bg-gradient-primary text-background glow"
                        : "bg-secondary/50 hover:bg-secondary"
                    }`}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">All plans include</h2>
            <p className="text-muted-foreground text-lg">Everything you need for secure cloud storage</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-primary/20 flex items-center justify-center mx-auto mb-4"
                >
                  <feature.icon className="w-8 h-8 text-primary" />
                </motion.div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Frequently asked questions</h2>
          </motion.div>

          <div className="space-y-6">
            {[
              { q: "Can I upgrade or downgrade anytime?", a: "Yes! You can change your plan at any time. Changes take effect immediately." },
              { q: "Is there a free trial for paid plans?", a: "Yes, all paid plans come with a 14-day free trial. No credit card required." },
              { q: "What payment methods do you accept?", a: "We accept all major credit cards, PayPal, and bank transfers for annual plans." },
              { q: "Can I cancel anytime?", a: "Absolutely. Cancel anytime with no penalties. Your data remains accessible until the billing period ends." },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 border border-glass-border/20"
              >
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm">{faq.a}</p>
              </motion.div>
            ))}
          </div>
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

export default Pricing;
