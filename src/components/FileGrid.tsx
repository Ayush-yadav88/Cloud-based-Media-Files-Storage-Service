import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  File,
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  Folder,
  MoreHorizontal,
} from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Download,
  Pencil,
  FolderInput,
  Share2,
  Star,
  Trash2,
  ExternalLink,
} from "lucide-react";

export interface FileItem {
  id: string;
  name: string;
  type: "folder" | "document" | "image" | "video" | "audio" | "file";
  size?: string;
  modified?: string;
  starred?: boolean;
  thumbnail?: string;
}

interface FileGridProps {
  files: FileItem[];
  viewMode: "grid" | "list";
  selectedFiles: string[];
  onSelect: (id: string, multi?: boolean) => void;
  onOpen: (file: FileItem) => void;
  onContextAction: (action: string, file: FileItem) => void;
}

const getFileIcon = (type: FileItem["type"]) => {
  switch (type) {
    case "folder":
      return Folder;
    case "document":
      return FileText;
    case "image":
      return FileImage;
    case "video":
      return FileVideo;
    case "audio":
      return FileAudio;
    default:
      return File;
  }
};

const getFileColor = (type: FileItem["type"]) => {
  switch (type) {
    case "folder":
      return "from-amber-400 to-orange-500";
    case "document":
      return "from-blue-400 to-indigo-500";
    case "image":
      return "from-pink-400 to-rose-500";
    case "video":
      return "from-purple-400 to-violet-500";
    case "audio":
      return "from-green-400 to-emerald-500";
    default:
      return "from-gray-400 to-slate-500";
  }
};

export const FileGrid = ({
  files,
  viewMode,
  selectedFiles,
  onSelect,
  onOpen,
  onContextAction,
}: FileGridProps) => {
  const [hoveredFile, setHoveredFile] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.3, ease: "easeOut" as const },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={
        viewMode === "grid"
          ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          : "flex flex-col gap-1"
      }
    >
      {files.map((file) => {
        const Icon = getFileIcon(file.type);
        const colorClass = getFileColor(file.type);
        const isSelected = selectedFiles.includes(file.id);
        const isHovered = hoveredFile === file.id;

        return (
          <ContextMenu key={file.id}>
            <ContextMenuTrigger>
              <motion.div
                variants={itemVariants}
                onHoverStart={() => setHoveredFile(file.id)}
                onHoverEnd={() => setHoveredFile(null)}
                onClick={(e) => onSelect(file.id, e.metaKey || e.ctrlKey)}
                onDoubleClick={() => onOpen(file)}
                className={`
                  ${viewMode === "grid" ? "file-tile" : "file-tile flex items-center gap-4 py-3"}
                  ${isSelected ? "file-tile-selected" : ""}
                `}
              >
                {/* Grid View */}
                {viewMode === "grid" ? (
                  <>
                    {/* File Icon/Thumbnail */}
                    <motion.div
                      animate={{
                        scale: isHovered ? 1.05 : 1,
                        y: isHovered ? -4 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                      className="relative mb-3"
                    >
                      {file.thumbnail ? (
                        <div className="aspect-square rounded-xl overflow-hidden bg-secondary/50">
                          <img
                            src={file.thumbnail}
                            alt={file.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className={`aspect-square rounded-xl bg-gradient-to-br ${colorClass} p-4 flex items-center justify-center`}
                        >
                          <Icon className="w-8 h-8 text-background/90" />
                        </div>
                      )}

                      {/* Star indicator */}
                      {file.starred && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                          <Star className="w-3 h-3 text-background fill-current" />
                        </div>
                      )}

                      {/* Hover glow */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className={`absolute inset-0 rounded-xl bg-gradient-to-br ${colorClass} blur-xl opacity-30 -z-10`}
                          />
                        )}
                      </AnimatePresence>
                    </motion.div>

                    {/* File name */}
                    <p className="text-sm font-medium truncate text-center">
                      {file.name}
                    </p>

                    {/* Meta on hover */}
                    <AnimatePresence>
                      {isHovered && file.size && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-xs text-muted-foreground text-center mt-1"
                        >
                          {file.size}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  /* List View */
                  <>
                    <div
                      className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-5 h-5 text-background/90" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {file.modified}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      {file.starred && (
                        <Star className="w-4 h-4 text-amber-500 fill-current" />
                      )}
                      <span className="w-20 text-right">{file.size}</span>
                    </div>
                  </>
                )}
              </motion.div>
            </ContextMenuTrigger>

            {/* Context Menu */}
            <ContextMenuContent className="w-56 glass border-glass-border/10">
              <ContextMenuItem
                onClick={() => onContextAction("open", file)}
                className="gap-2 cursor-pointer hover:bg-secondary/50"
              >
                <ExternalLink className="w-4 h-4" />
                Open
              </ContextMenuItem>
              <ContextMenuItem
                onClick={() => onContextAction("download", file)}
                className="gap-2 cursor-pointer hover:bg-secondary/50"
              >
                <Download className="w-4 h-4" />
                Download
              </ContextMenuItem>
              <ContextMenuSeparator className="bg-glass-border/10" />
              <ContextMenuItem
                onClick={() => onContextAction("rename", file)}
                className="gap-2 cursor-pointer hover:bg-secondary/50"
              >
                <Pencil className="w-4 h-4" />
                Rename
              </ContextMenuItem>
              <ContextMenuItem
                onClick={() => onContextAction("move", file)}
                className="gap-2 cursor-pointer hover:bg-secondary/50"
              >
                <FolderInput className="w-4 h-4" />
                Move to...
              </ContextMenuItem>
              <ContextMenuItem
                onClick={() => onContextAction("share", file)}
                className="gap-2 cursor-pointer hover:bg-secondary/50"
              >
                <Share2 className="w-4 h-4" />
                Share
              </ContextMenuItem>
              <ContextMenuSeparator className="bg-glass-border/10" />
              <ContextMenuItem
                onClick={() => onContextAction("star", file)}
                className="gap-2 cursor-pointer hover:bg-secondary/50"
              >
                <Star className={`w-4 h-4 ${file.starred ? "fill-current text-amber-500" : ""}`} />
                {file.starred ? "Remove star" : "Add star"}
              </ContextMenuItem>
              <ContextMenuSeparator className="bg-glass-border/10" />
              <ContextMenuItem
                onClick={() => onContextAction("delete", file)}
                className="gap-2 cursor-pointer text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        );
      })}
    </motion.div>
  );
};
