import React from "react";
import { toast } from "sonner";
import { AlertCircle, Bell, X, Info } from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "../context/AppContext";

interface NotificationAction {
  label: string;
  onClick: () => void;
}

export const useNotification = () => {
  const { theme } = useAppContext();
  
  const showNotification = (
    title: string, 
    options?: {
      description?: string;
      type?: "reminder" | "urgent" | "info" | "success";
      duration?: number;
      action?: NotificationAction;
    }
  ) => {
    const { type = "reminder", duration = 5000, description, action } = options || {};

    let Icon = Bell;
    let colorClass = "text-green-500";
    let bgClass = theme === "dark" ? "bg-gray-800/95 border-gray-700 text-white" : "bg-white/95 border-gray-200 text-gray-900";
    let buttonClass = theme === "dark" ? "bg-gray-700 hover:bg-gray-600 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-900";

    if (type === "urgent") {
      Icon = AlertCircle;
      colorClass = "text-red-500";
      bgClass = theme === "dark" ? "bg-red-950/95 border-red-900/50 text-white" : "bg-red-50/95 border-red-200 text-red-900";
      buttonClass = theme === "dark" ? "bg-red-900 hover:bg-red-800 text-white" : "bg-red-100 hover:bg-red-200 text-red-900";
    } else if (type === "info") {
      Icon = Info;
      colorClass = "text-blue-500";
    } else if (type === "success") {
      Icon = Bell;
      colorClass = "text-green-500";
    }

    toast.custom((t) => (
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
        className={`w-[340px] rounded-2xl shadow-2xl p-4 flex items-start gap-3 border backdrop-blur-xl ${bgClass}`}
      >
        <div className={`mt-0.5 flex-shrink-0 ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold truncate pr-4">
            {title}
          </div>
          {description && (
            <div className={`text-xs mt-1 leading-relaxed ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
              {description}
            </div>
          )}
          {action && (
            <button
              onClick={() => {
                action.onClick();
                toast.dismiss(t);
              }}
              className={`mt-3 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${buttonClass}`}
            >
              {action.label}
            </button>
          )}
        </div>
        <button
          onClick={() => toast.dismiss(t)}
          className={`flex-shrink-0 p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors absolute top-2 right-2`}
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    ), { duration, id: title }); // Use title as ID to avoid duplicate rapid fires
  };

  return { showNotification };
};
