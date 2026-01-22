import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Palette,
  HardDrive,
  LogOut,
  Trash2,
  Mail,
  Key,
} from "lucide-react";

const Settings = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("settings");
  const [activeSection, setActiveSection] = useState("profile");
  const { toast } = useToast();
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();

  // Settings state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/login");
    }
  }, [user, isLoading, navigate]);

  const handleItemClick = (item: string) => {
    setActiveItem(item);
    const routes: Record<string, string> = {
      drive: "/dashboard",
      shared: "/shared",
      starred: "/starred",
      recent: "/recent",
      trash: "/trash",
      settings: "/settings",
    };
    if (routes[item]) navigate(routes[item]);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
  };

  const handleSaveProfile = () => {
    toast({
      title: "Profile updated",
      description: "Your profile has been saved successfully",
    });
  };

  const sections = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "storage", label: "Storage", icon: HardDrive },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-start/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-end/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-mid/3 rounded-full blur-3xl" />
      </div>

      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        activeItem={activeItem}
        onItemClick={handleItemClick}
      />

      <motion.main
        animate={{ marginLeft: sidebarCollapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="min-h-screen p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-500 to-slate-600 flex items-center justify-center">
              <SettingsIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Settings</h1>
              <p className="text-muted-foreground">
                Manage your account and preferences
              </p>
            </div>
          </div>
        </motion.div>

        <div className="flex gap-6">
          {/* Settings Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="w-64 flex-shrink-0"
          >
            <div className="glass rounded-xl p-2 space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{section.label}</span>
                  </button>
                );
              })}
              <Separator className="my-2" />
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-red-500 hover:bg-red-500/10 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Log out</span>
              </button>
            </div>
          </motion.div>

          {/* Settings Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-1"
          >
            <ScrollArea className="h-[calc(100vh-200px)]">
              <div className="glass rounded-xl p-6 space-y-6">
                {activeSection === "profile" && (
                  <>
                    <div>
                      <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center text-2xl font-bold text-background">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <Button variant="outline">Change Photo</Button>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" defaultValue={user.name} />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" defaultValue={user.email} />
                          </div>
                        </div>
                        <Button onClick={handleSaveProfile}>Save Changes</Button>
                      </div>
                    </div>
                  </>
                )}

                {activeSection === "notifications" && (
                  <>
                    <div>
                      <h2 className="text-xl font-semibold mb-4">Notification Preferences</h2>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                          <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Email Notifications</p>
                              <p className="text-sm text-muted-foreground">
                                Receive email updates about your files
                              </p>
                            </div>
                          </div>
                          <Switch
                            checked={emailNotifications}
                            onCheckedChange={setEmailNotifications}
                          />
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                          <div className="flex items-center gap-3">
                            <Bell className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Push Notifications</p>
                              <p className="text-sm text-muted-foreground">
                                Receive push notifications in browser
                              </p>
                            </div>
                          </div>
                          <Switch
                            checked={pushNotifications}
                            onCheckedChange={setPushNotifications}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeSection === "security" && (
                  <>
                    <div>
                      <h2 className="text-xl font-semibold mb-4">Security Settings</h2>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                          <div className="flex items-center gap-3">
                            <Shield className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Two-Factor Authentication</p>
                              <p className="text-sm text-muted-foreground">
                                Add an extra layer of security
                              </p>
                            </div>
                          </div>
                          <Switch
                            checked={twoFactorAuth}
                            onCheckedChange={setTwoFactorAuth}
                          />
                        </div>
                        <div className="p-4 rounded-lg bg-secondary/30">
                          <div className="flex items-center gap-3 mb-4">
                            <Key className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Change Password</p>
                              <p className="text-sm text-muted-foreground">
                                Update your password regularly
                              </p>
                            </div>
                          </div>
                          <Button variant="outline">Change Password</Button>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeSection === "appearance" && (
                  <>
                    <div>
                      <h2 className="text-xl font-semibold mb-4">Appearance</h2>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                          <div className="flex items-center gap-3">
                            <Palette className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Dark Mode</p>
                              <p className="text-sm text-muted-foreground">
                                Use dark theme across the app
                              </p>
                            </div>
                          </div>
                          <Switch
                            checked={darkMode}
                            onCheckedChange={setDarkMode}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeSection === "storage" && (
                  <>
                    <div>
                      <h2 className="text-xl font-semibold mb-4">Storage Management</h2>
                      <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-secondary/30">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="font-medium">Storage Used</p>
                              <p className="text-2xl font-bold">24.6 GB <span className="text-sm font-normal text-muted-foreground">of 100 GB</span></p>
                            </div>
                            <HardDrive className="w-10 h-10 text-muted-foreground" />
                          </div>
                          <div className="h-2 rounded-full bg-secondary overflow-hidden">
                            <div className="h-full w-1/4 bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end rounded-full" />
                          </div>
                        </div>
                        <div className="p-4 rounded-lg bg-secondary/30">
                          <div className="flex items-center gap-3 mb-4">
                            <Trash2 className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">Clear Storage</p>
                              <p className="text-sm text-muted-foreground">
                                Empty trash and remove cached files
                              </p>
                            </div>
                          </div>
                          <Button variant="outline">Clear Cache</Button>
                        </div>
                        <Button className="w-full">Upgrade Storage Plan</Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </ScrollArea>
          </motion.div>
        </div>
      </motion.main>
    </div>
  );
};

export default Settings;
