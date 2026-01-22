import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { CommandBar } from "@/components/CommandBar";
import { FileGrid, FileItem } from "@/components/FileGrid";
import { UploadProgress, UploadItem } from "@/components/UploadProgress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Trash2, RotateCcw } from "lucide-react";

const trashFiles: FileItem[] = [
  { id: "t1", name: "Old Presentation.pptx", type: "document", size: "15.2 MB", modified: "Deleted 2 days ago" },
  { id: "t2", name: "Draft Document.docx", type: "document", size: "1.8 MB", modified: "Deleted 3 days ago" },
  { id: "t3", name: "Unused Images", type: "folder", size: "24 items", modified: "Deleted 5 days ago" },
  { id: "t4", name: "Backup_old.zip", type: "file", size: "245 MB", modified: "Deleted 1 week ago" },
];

const Trash = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("trash");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [files, setFiles] = useState<FileItem[]>(trashFiles);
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
      title: "Preview",
      description: `Previewing ${file.name}`,
    });
  };

  const handleContextAction = (action: string, file: FileItem) => {
    switch (action) {
      case "restore":
        setFiles((prev) => prev.filter((f) => f.id !== file.id));
        toast({
          title: "Restored",
          description: `${file.name} has been restored to My Drive`,
        });
        break;
      case "delete":
        setFiles((prev) => prev.filter((f) => f.id !== file.id));
        toast({
          title: "Permanently deleted",
          description: file.name,
          variant: "destructive",
        });
        break;
      default:
        toast({
          title: action.charAt(0).toUpperCase() + action.slice(1),
          description: file.name,
        });
    }
  };

  const handleEmptyTrash = () => {
    setFiles([]);
    toast({
      title: "Trash emptied",
      description: "All items have been permanently deleted",
      variant: "destructive",
    });
  };

  const handleRestoreAll = () => {
    toast({
      title: "All items restored",
      description: `${files.length} items have been restored to My Drive`,
    });
    setFiles([]);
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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">Trash</h1>
                <p className="text-muted-foreground">
                  {filteredFiles.length} items • Items in trash are deleted after 30 days
                </p>
              </div>
            </div>
            {files.length > 0 && (
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleRestoreAll} className="gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Restore All
                </Button>
                <Button variant="destructive" onClick={handleEmptyTrash} className="gap-2">
                  <Trash2 className="w-4 h-4" />
                  Empty Trash
                </Button>
              </div>
            )}
          </div>
        </motion.div>

        <ScrollArea className="h-[calc(100vh-220px)]">
          {filteredFiles.length > 0 ? (
            <FileGrid
              files={filteredFiles}
              viewMode={viewMode}
              selectedFiles={selectedFiles}
              onSelect={handleSelect}
              onOpen={handleOpen}
              onContextAction={handleContextAction}
            />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="w-20 h-20 rounded-2xl bg-secondary/50 flex items-center justify-center mb-4">
                <Trash2 className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trash is empty</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Deleted files will appear here. Items in trash are automatically deleted after 30 days.
              </p>
            </motion.div>
          )}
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

export default Trash;
