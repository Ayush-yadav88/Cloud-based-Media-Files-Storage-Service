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
import { Users } from "lucide-react";
import { databases, storage, DATABASE_ID, SHARED_COLLECTION_ID } from "@/lib/appwrite";
import { Query } from "appwrite";

const Shared = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("shared");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  // Fetch shared files for current user
  const fetchSharedFiles = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const response = await databases.listDocuments(
        DATABASE_ID,
        SHARED_COLLECTION_ID,
        [Query.equal("sharedWithEmail", user.email)]
      );

      const sharedFiles: FileItem[] = response.documents.map((doc: any) => ({
        id: doc.fileId,
        name: doc.fileName,
        type: doc.fileType as FileItem["type"],
        size: doc.fileSize,
        modified: new Date(doc.sharedAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        starred: false,
        sharedBy: doc.ownerEmail,
      }));

      setFiles(sharedFiles);
    } catch (error) {
      console.error("Error fetching shared files:", error);
      toast({
        title: "Error loading shared files",
        description: "Failed to fetch shared files.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/login");
    } else if (user) {
      fetchSharedFiles();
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
    if (file.type === "folder") {
      toast({
        title: `Opening ${file.name}`,
        description: "Navigating to folder...",
      });
    } else {
      const fileUrl = storage.getFileView(
        import.meta.env.VITE_APPWRITE_BUCKET_ID,
        file.id
      );
      window.open(fileUrl, "_blank");
    }
  };

  const handleContextAction = async (action: string, file: FileItem) => {
    switch (action) {
      case "download":
        const downloadUrl = storage.getFileDownload(
          import.meta.env.VITE_APPWRITE_BUCKET_ID,
          file.id
        );
        window.open(downloadUrl, "_blank");
        toast({
          title: "Downloading",
          description: file.name,
        });
        break;
      case "remove":
        // Remove from shared (delete from shared collection)
        try {
          const response = await databases.listDocuments(
            DATABASE_ID,
            SHARED_COLLECTION_ID,
            [
              Query.equal("fileId", file.id),
              Query.equal("sharedWithEmail", user!.email)
            ]
          );

          if (response.documents.length > 0) {
            await databases.deleteDocument(
              DATABASE_ID,
              SHARED_COLLECTION_ID,
              response.documents[0].$id
            );

            setFiles((prev) => prev.filter((f) => f.id !== file.id));
            toast({
              title: "Removed from shared",
              description: file.name,
            });
          }
        } catch (error) {
          console.error("Remove error:", error);
          toast({
            title: "Remove failed",
            description: "Could not remove the file.",
            variant: "destructive",
          });
        }
        break;
      default:
        toast({
          title: action.charAt(0).toUpperCase() + action.slice(1),
          description: file.name,
        });
    }
  };

  const handleCancelUpload = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  };

  const handleDismissUpload = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading shared files...</p>
        </div>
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
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onUploadSuccess={fetchSharedFiles}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Shared with Me</h1>
              <p className="text-muted-foreground">
                {filteredFiles.length} items shared by others
              </p>
            </div>
          </div>
        </motion.div>

        <ScrollArea className="h-[calc(100vh-220px)]">
          {filteredFiles.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-[400px] text-center"
            >
              <div className="w-32 h-32 bg-secondary/30 rounded-full flex items-center justify-center mb-6">
                <Users className="w-16 h-16 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No shared files</h3>
              <p className="text-muted-foreground mb-6">
                Files shared with you will appear here
              </p>
            </motion.div>
          ) : (
            <FileGrid
              files={filteredFiles}
              viewMode={viewMode}
              selectedFiles={selectedFiles}
              onSelect={handleSelect}
              onOpen={handleOpen}
              onContextAction={handleContextAction}
            />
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

export default Shared;