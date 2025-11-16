"use client";

import React from "react";
import Link from "next/link";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiLinkedin,
  FiTwitter,
} from "react-icons/fi";

interface FooterProps {
  variant?: "dashboard" | "marketing";
}

export const Footer: React.FC<FooterProps> = ({ variant = "dashboard" }) => {
  // Marketing footer (for public pages)
  if (variant === "marketing") {
    return (
      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 dark:text-gray-400">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="font-bold text-white text-2xl">GulfHire AI</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                AI-driven hiring automation platform for the Middle East region.
                Connecting top talent with leading companies.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-primary hover:text-white flex items-center justify-center transition-colors text-gray-400"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-primary hover:text-white flex items-center justify-center transition-colors text-gray-400"
                  aria-label="Twitter"
                >
                  <FiTwitter />
                </a>
              </div>
            </div>

            {/* Solutions */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Solutions</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/solutions/hiring-speed"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Hiring with Speed
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/candidate-experience"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Candidate Experience
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/high-volume"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    High Volume Hiring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/diversity"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Diversity Hiring
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/internal-mobility"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Internal Mobility
                  </Link>
                </li>
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Products</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/products/interview"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    AI Interview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/scheduling"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Interview Scheduling
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/insights"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Candidate Insights
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/analytics"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Talent Analytics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/integrations"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Integrations
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/about"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/case-studies"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} GulfHire AI. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  href="/privacy"
                  className="text-xs text-gray-500 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-xs text-gray-500 hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/cookies"
                  className="text-xs text-gray-500 hover:text-white transition-colors"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Dashboard footer (minimal, for logged-in users)
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} GulfHire AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-gray-500 hover:text-primary transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-gray-500 hover:text-primary transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/support"
              className="text-xs text-gray-500 hover:text-primary transition-colors"
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
