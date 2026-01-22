import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { CommandBar } from "@/components/CommandBar";
import { FileGrid, FileItem } from "@/components/FileGrid";
import { UploadProgress, UploadItem } from "@/components/UploadProgress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Clock } from "lucide-react";

const recentFiles: FileItem[] = [
  { id: "r1", name: "Product Roadmap.pdf", type: "document", size: "2.4 MB", modified: "2 hours ago" },
  { id: "r2", name: "Hero Banner.png", type: "image", size: "4.2 MB", modified: "5 hours ago" },
  { id: "r3", name: "Q4 Reports", type: "folder", size: "8 items", modified: "Yesterday" },
  { id: "r4", name: "Meeting Notes.docx", type: "document", size: "856 KB", modified: "Yesterday" },
  { id: "r5", name: "Product Demo.mp4", type: "video", size: "156 MB", modified: "2 days ago" },
  { id: "r6", name: "Design Assets", type: "folder", size: "48 items", modified: "2 days ago" },
  { id: "r7", name: "Invoice_Dec2024.pdf", type: "document", size: "1.1 MB", modified: "3 days ago" },
  { id: "r8", name: "Team Photo.jpg", type: "image", size: "3.8 MB", modified: "3 days ago" },
];

const Recent = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("recent");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [files, setFiles] = useState<FileItem[]>(recentFiles);
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const { toast } = useToast();
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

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

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (id: string, multi?: boolean) => {
    if (multi) {
      setSelectedFiles((prev) =>
        prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
      );
    } else {
      setSelectedFiles([id]);
    }
  };

  const handleOpen = (file: FileItem) => {
    toast({
      title: `Opening ${file.name}`,
      description: file.type === "folder" ? "Navigating to folder..." : "Opening file...",
    });
  };

  const handleContextAction = (action: string, file: FileItem) => {
    switch (action) {
      case "star":
        setFiles((prev) =>
          prev.map((f) =>
            f.id === file.id ? { ...f, starred: !f.starred } : f
          )
        );
        toast({
          title: file.starred ? "Removed from starred" : "Added to starred",
          description: file.name,
        });
        break;
      case "delete":
        setFiles((prev) => prev.filter((f) => f.id !== file.id));
        toast({
          title: "Moved to trash",
          description: file.name,
        });
        break;
      default:
        toast({
          title: action.charAt(0).toUpperCase() + action.slice(1),
          description: file.name,
        });
    }
  };

  const handleUpload = () => {
    toast({
      title: "Upload",
      description: "Files will appear in My Drive after upload",
    });
  };

  const handleNewFolder = () => {
    toast({
      title: "New folder",
      description: "Create folders from My Drive",
    });
  };

  const handleCancelUpload = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  };

  const handleDismissUpload = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  };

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
        <CommandBar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onUpload={handleUpload}
          onNewFolder={handleNewFolder}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Recent</h1>
              <p className="text-muted-foreground">
                {filteredFiles.length} recently accessed items
              </p>
            </div>
          </div>
        </motion.div>

        <ScrollArea className="h-[calc(100vh-220px)]">
          <FileGrid
            files={filteredFiles}
            viewMode={viewMode}
            selectedFiles={selectedFiles}
            onSelect={handleSelect}
            onOpen={handleOpen}
            onContextAction={handleContextAction}
          />
        </ScrollArea>
      </motion.main>

      <AnimatePresence>
        {uploads.length > 0 && (
          <UploadProgress
            uploads={uploads}
            onCancel={handleCancelUpload}
            onDismiss={handleDismissUpload}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Recent;
