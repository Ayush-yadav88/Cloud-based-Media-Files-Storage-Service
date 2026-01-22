import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Upload,
  FolderPlus,
  Grid3X3,
  List,
  ChevronDown,
  User,
  LogOut,
  Bell,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ID } from "appwrite";
import { storage } from "@/lib/appwrite";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

/* ---------------- TYPES ---------------- */

interface CommandBarProps {
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onUploadSuccess: () => void; // ✅ ADD THIS
}

/* ---------------- COMPONENT ---------------- */

export const CommandBar = ({
  viewMode,
  onViewModeChange,
  searchQuery,
  onSearchChange,
  onUploadSuccess,
}: CommandBarProps) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [searchFocused, setSearchFocused] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadSuccessOpen, setUploadSuccessOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file first");
      return;
    }

    try {
     await storage.createFile(
  import.meta.env.VITE_APPWRITE_BUCKET_ID,
  ID.unique(),
  selectedFile
);

onUploadSuccess();

      setSelectedFile(null);
      setUploadSuccessOpen(true); // ✅ SUCCESS MODAL
    } catch (err) {
      console.error("UPLOAD ERROR:", err);
      alert("Upload failed ❌");
    }
  };

  return (
    <>
      {/* 🌟 SUCCESS MODAL */}
      <Dialog open={uploadSuccessOpen} onOpenChange={setUploadSuccessOpen}>
        <DialogContent className="sm:max-w-md text-center">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="w-14 h-14 text-green-500" />
            </div>
            <DialogTitle className="text-2xl font-bold">
              File Uploaded Successfully 🎉
            </DialogTitle>
            <DialogDescription className="text-muted-foreground mt-2">
              Your file has been securely uploaded and is now available in your
              storage.
            </DialogDescription>
          </DialogHeader>

          <Button
            className="mt-6 bg-gradient-primary text-background"
            onClick={() => setUploadSuccessOpen(false)}
          >
            Done
          </Button>
        </DialogContent>
      </Dialog>

      {/* 🔽 COMMAND BAR */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-40 command-bar flex items-center justify-between gap-4"
      >
        {/* SEARCH */}
        <div className="relative flex-1 max-w-xl">
          <motion.div
            animate={{
              boxShadow: searchFocused
                ? "0 0 0 2px hsl(var(--primary) / 0.3)"
                : "none",
            }}
            className="relative rounded-lg overflow-hidden"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="pl-10 pr-16 bg-secondary/50"
            />
          </motion.div>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-2">
          <Button
            onClick={handleUpload}
            className="bg-gradient-primary text-background"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload
          </Button>

          <Button variant="ghost" size="icon" onClick={openFilePicker}>
            <FolderPlus className="w-4 h-4" />
          </Button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            className="hidden"
          />

          {/* VIEW TOGGLE */}
          <div className="flex items-center bg-secondary/30 rounded-lg p-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onViewModeChange("grid")}
              className={viewMode === "grid" ? "bg-primary/20" : ""}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => onViewModeChange("list")}
              className={viewMode === "list" ? "bg-primary/20" : ""}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>

          <ThemeToggle />

          <Button variant="ghost" size="icon">
            <Bell className="w-4 h-4" />
          </Button>

          {/* PROFILE */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-primary flex items-center justify-center">
                  <User className="w-4 h-4 text-background" />
                </div>
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56">
              <div className="px-3 py-2">
                <p className="font-medium">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                className="text-destructive gap-2"
                onClick={async () => {
                  await logout();
                  navigate("/");
                }}
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </motion.header>
    </>
  );
};
