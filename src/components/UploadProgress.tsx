import { motion, AnimatePresence } from "framer-motion";
import { X, Check, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export interface UploadItem {
  id: string;
  name: string;
  progress: number;
  status: "uploading" | "complete" | "error";
  size: string;
}

interface UploadProgressProps {
  uploads: UploadItem[];
  onCancel: (id: string) => void;
  onDismiss: (id: string) => void;
}

export const UploadProgress = ({
  uploads,
  onCancel,
  onDismiss,
}: UploadProgressProps) => {
  if (uploads.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="fixed bottom-6 right-6 w-80 z-50"
    >
      <div className="upload-bar space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">
            Uploading {uploads.filter((u) => u.status === "uploading").length}{" "}
            file(s)
          </span>
        </div>

        {/* Upload Items */}
        <div className="space-y-3 max-h-60 overflow-y-auto">
          <AnimatePresence mode="popLayout">
            {uploads.map((upload) => (
              <motion.div
                key={upload.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0 mr-3">
                    <p className="text-sm font-medium truncate">{upload.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {upload.size} •{" "}
                      {upload.status === "uploading"
                        ? `${upload.progress}%`
                        : upload.status === "complete"
                        ? "Complete"
                        : "Failed"}
                    </p>
                  </div>

                  {upload.status === "uploading" && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onCancel(upload.id)}
                      className="h-6 w-6 hover:bg-destructive/20 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  )}

                  {upload.status === "complete" && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 text-green-500" />
                    </motion.div>
                  )}

                  {upload.status === "error" && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center"
                    >
                      <AlertCircle className="w-3 h-3 text-destructive" />
                    </motion.div>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="relative h-1.5 rounded-full overflow-hidden bg-secondary/50">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${upload.progress}%` }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={`absolute inset-y-0 left-0 rounded-full ${
                      upload.status === "error"
                        ? "bg-destructive"
                        : upload.status === "complete"
                        ? "bg-green-500"
                        : "bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end animate-gradient"
                    }`}
                    style={{ backgroundSize: "200% 100%" }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
