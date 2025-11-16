"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiBell,
  FiMail,
  FiMenu,
  FiMic,
  FiX,
} from "react-icons/fi";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { useLocale } from "@/contexts/LocaleContext";

interface HeaderProps {
  onMenuClick?: () => void;
  userName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  userName = "Ahmed Al-Mansouri",
}) => {
  const { t } = useLocale();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const notifications = [
    {
      id: 1,
      title: "New candidate match",
      message: "Marine Engineer position - 3 new applicants",
      time: "2 hours ago",
      unread: true,
    },
    {
      id: 2,
      title: "Interview scheduled",
      message: "Safety Officer interview tomorrow at 10:00 AM",
      time: "5 hours ago",
      unread: true,
    },
  ];

  const messages = [
    {
      id: 1,
      sender: "Sarah Johnson",
      preview: "Thank you for your application...",
      time: "1 hour ago",
      unread: true,
    },
  ];

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-40 shadow-sm">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Menu */}
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors text-gray-600 lg:hidden"
          aria-label="Toggle menu"
        >
          <FiMenu className="text-xl" />
        </button>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-2xl mx-6 lg:mx-12">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-base" />
            <input
              type="text"
              placeholder={t("header.searchPlaceholder")}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className={cn(
                "w-full pl-11 pr-12 py-2.5 rounded-xl border transition-all duration-200 text-sm",
                searchFocused
                  ? "border-primary bg-white shadow-sm ring-2 ring-primary/20"
                  : "border-gray-200 bg-gray-50 hover:bg-white hover:border-gray-300"
              )}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
              <button
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
                aria-label="Voice search"
              >
                <FiMic className="text-sm" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
          
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowMessages(false);
              }}
              className="relative p-2.5 hover:bg-gray-50 rounded-lg transition-colors text-gray-600"
              aria-label="Notifications"
            >
              <FiBell className="text-xl" />
              {notifications.filter((n) => n.unread).length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              )}
            </button>
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {t("header.notifications")}
                    </h4>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <FiX className="text-sm" />
                    </button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                      <div className="divide-y divide-gray-50">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={cn(
                              "p-4 hover:bg-gray-50 cursor-pointer transition-colors",
                              notification.unread && "bg-primary/5"
                            )}
                          >
                            <div className="flex items-start gap-3">
                              {notification.unread && (
                                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              )}
                              <div className="flex-1 min-w-0">
                                <h5 className="font-semibold text-sm text-gray-900">
                                  {notification.title}
                                </h5>
                                <p className="text-sm text-gray-600 mt-1">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-400 mt-2">
                                  {notification.time}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 text-center text-gray-500">
                        <p className="text-sm">{t("header.noNotifications")}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Messages */}
          <div className="relative">
            <button
              onClick={() => {
                setShowMessages(!showMessages);
                setShowNotifications(false);
              }}
              className="relative p-2.5 hover:bg-gray-50 rounded-lg transition-colors text-gray-600"
              aria-label="Messages"
            >
              <FiMail className="text-xl" />
              {messages.filter((m) => m.unread).length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              )}
            </button>
            <AnimatePresence>
              {showMessages && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {t("header.messages")}
                    </h4>
                    <button
                      onClick={() => setShowMessages(false)}
                      className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <FiX className="text-sm" />
                    </button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {messages.length > 0 ? (
                      <div className="divide-y divide-gray-50">
                        {messages.map((message) => (
                          <div
                            key={message.id}
                            className={cn(
                              "p-4 hover:bg-gray-50 cursor-pointer transition-colors",
                              message.unread && "bg-primary/5"
                            )}
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">
                                {message.sender.charAt(0)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <h5 className="font-semibold text-sm text-gray-900">
                                    {message.sender}
                                  </h5>
                                  {message.unread && (
                                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 mt-1 truncate">
                                  {message.preview}
                                </p>
                                <p className="text-xs text-gray-400 mt-2">
                                  {message.time}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 text-center text-gray-500">
                        <p className="text-sm">{t("header.noMessages")}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-pink-300/50 hover:ring-offset-2 transition-all shadow-sm">
            <span className="text-white font-semibold text-sm">
              {userName.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
