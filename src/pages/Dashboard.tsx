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
import { storage, databases, DATABASE_ID, STARRED_COLLECTION_ID, SHARED_COLLECTION_ID } from "@/lib/appwrite";
import { ID, Query } from "appwrite";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// Helper functions
const getFileType = (mimeType: string): FileItem["type"] => {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  if (mimeType.startsWith("audio/")) return "audio";
  if (mimeType.includes("pdf") || mimeType.includes("document")) return "document";
  return "file";
};

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const calculateTotalStorage = (files: FileItem[]): string => {
  let totalBytes = 0;
  files.forEach(file => {
    const sizeStr = file.size;
    const match = sizeStr.match(/(\d+\.?\d*)\s*(Bytes|KB|MB|GB)/);
    if (match) {
      const value = parseFloat(match[1]);
      const unit = match[2];
      const multipliers: Record<string, number> = {
        'Bytes': 1,
        'KB': 1024,
        'MB': 1024 * 1024,
        'GB': 1024 * 1024 * 1024
      };
      totalBytes += value * (multipliers[unit] || 0);
    }
  });
  return formatFileSize(totalBytes);
};

// ✅ Helper to get user ID safely
const getUserId = (user: any): string => {
  return user?.$id || user?.userId || user?.id || "";
};

const Dashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("drive");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [starredFileIds, setStarredFileIds] = useState<Set<string>>(new Set());
  
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [shareEmail, setShareEmail] = useState("");
  const [fileToShare, setFileToShare] = useState<FileItem | null>(null);
  
  const { toast } = useToast();
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  // ✅ FIXED: Fetch starred files
  const fetchStarredFiles = async () => {
    if (!user) return;
    try {
      const userId = getUserId(user);
      if (!userId) {
        console.error("User ID not found");
        return;
      }

      const response = await databases.listDocuments(
        DATABASE_ID,
        STARRED_COLLECTION_ID,
        [Query.equal("userId", userId)]
      );
      
      const starredIds = new Set(response.documents.map(doc => doc.fileId));
      setStarredFileIds(starredIds);
    } catch (error) {
      console.error("Error fetching starred files:", error);
    }
  };

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const response = await storage.listFiles(
        import.meta.env.VITE_APPWRITE_BUCKET_ID
      );

      await fetchStarredFiles();

      const fetchedFiles: FileItem[] = response.files.map((file) => ({
        id: file.$id,
        name: file.name,
        type: getFileType(file.mimeType),
        size: formatFileSize(file.sizeOriginal),
        modified: formatDate(file.$createdAt),
        starred: starredFileIds.has(file.$id),
      }));

      setFiles(fetchedFiles);
    } catch (error) {
      console.error("Error fetching files:", error);
      toast({
        title: "Error loading files",
        description: "Failed to fetch your files. Please try again.",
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
      fetchFiles();
    }
  }, [user, isLoading, navigate]);

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  // ✅ FIXED: Handle star/unstar
  const handleStar = async (file: FileItem) => {
    if (!user) return;
    const userId = getUserId(user);

    try {
      if (file.starred) {
        const response = await databases.listDocuments(
          DATABASE_ID,
          STARRED_COLLECTION_ID,
          [
            Query.equal("userId", userId),
            Query.equal("fileId", file.id)
          ]
        );

        if (response.documents.length > 0) {
          await databases.deleteDocument(
            DATABASE_ID,
            STARRED_COLLECTION_ID,
            response.documents[0].$id
          );
        }

        setFiles((prev) =>
          prev.map((f) => (f.id === file.id ? { ...f, starred: false } : f))
        );
        setStarredFileIds((prev) => {
          const newSet = new Set(prev);
          newSet.delete(file.id);
          return newSet;
        });

        toast({
          title: "Removed from starred",
          description: file.name,
        });
      } else {
        await databases.createDocument(
          DATABASE_ID,
          STARRED_COLLECTION_ID,
          ID.unique(),
          {
            userId: userId,
            fileId: file.id,
            fileName: file.name,
            fileType: file.type,
            fileSize: file.size,
            createdAt: new Date().toISOString(),
          }
        );

        setFiles((prev) =>
          prev.map((f) => (f.id === file.id ? { ...f, starred: true } : f))
        );
        setStarredFileIds((prev) => new Set(prev).add(file.id));

        toast({
          title: "Added to starred",
          description: file.name,
        });
      }
    } catch (error) {
      console.error("Star error:", error);
      toast({
        title: "Error",
        description: "Failed to update starred status",
        variant: "destructive",
      });
    }
  };

  const handleShareClick = (file: FileItem) => {
    setFileToShare(file);
    setShareDialogOpen(true);
    setShareEmail("");
  };

  // ✅ FIXED: Handle share
  const handleShareSubmit = async () => {
    if (!user || !fileToShare || !shareEmail) {
      toast({
        title: "Error",
        description: "Please enter an email address",
        variant: "destructive",
      });
      return;
    }

    const userId = getUserId(user);

    try {
      await databases.createDocument(
        DATABASE_ID,
        SHARED_COLLECTION_ID,
        ID.unique(),
        {
          fileId: fileToShare.id,
          fileName: fileToShare.name,
          fileType: fileToShare.type,
          fileSize: fileToShare.size,
          ownerId: userId,
          ownerEmail: user.email,
          sharedWithEmail: shareEmail,
          sharedAt: new Date().toISOString(),
        }
      );

      toast({
        title: "File shared successfully! 🎉",
        description: `${fileToShare.name} shared with ${shareEmail}`,
      });

      setShareDialogOpen(false);
      setShareEmail("");
      setFileToShare(null);
    } catch (error) {
      console.error("Share error:", error);
      toast({
        title: "Share failed",
        description: "Could not share the file",
        variant: "destructive",
      });
    }
  };

  const handleContextAction = async (action: string, file: FileItem) => {
    switch (action) {
      case "star":
        await handleStar(file);
        break;
      case "share":
        handleShareClick(file);
        break;
      case "delete":
        try {
          await storage.deleteFile(
            import.meta.env.VITE_APPWRITE_BUCKET_ID,
            file.id
          );
          setFiles((prev) => prev.filter((f) => f.id !== file.id));
          toast({
            title: "File deleted",
            description: file.name,
          });
        } catch (error) {
          console.error("Delete error:", error);
          toast({
            title: "Delete failed",
            description: "Could not delete the file.",
            variant: "destructive",
          });
        }
        break;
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
          <p className="text-muted-foreground">Loading your files...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const totalStorage = calculateTotalStorage(files);

  return (
    <>
      <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Share "{fileToShare?.name}"</DialogTitle>
            <DialogDescription>
              Enter the email address of the person you want to share this file with.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Input
              type="email"
              placeholder="Enter email address"
              value={shareEmail}
              onChange={(e) => setShareEmail(e.target.value)}
            />
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setShareDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="bg-gradient-primary text-background"
                onClick={handleShareSubmit}
              >
                Share
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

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
          animate={{
            marginLeft: sidebarCollapsed ? 72 : 240,
          }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="min-h-screen p-6"
        >
          <CommandBar
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onUploadSuccess={fetchFiles}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 mb-6"
          >
            <h1 className="text-3xl font-bold gradient-text">My Drive</h1>
            <p className="text-muted-foreground mt-1">
              {filteredFiles.length} items • {totalStorage} used
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-8"
          >
            <div className="h-1.5 rounded-full bg-secondary/50 overflow-hidden max-w-md">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "24.6%" }}
                transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end rounded-full"
              />
            </div>
          </motion.div>

          <ScrollArea className="h-[calc(100vh-280px)]">
            {filteredFiles.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-[400px] text-center"
              >
                <div className="w-32 h-32 bg-secondary/30 rounded-full flex items-center justify-center mb-6">
                  <svg
                    className="w-16 h-16 text-muted-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">No files yet</h3>
                <p className="text-muted-foreground mb-6">
                  Upload your first file to get started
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
    </>
  );
};

export default Dashboard;