"use client";

import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheck,
  FiUsers,
  FiBriefcase,
  FiTrendingUp,
  FiShield,
  FiZap,
  FiBarChart2,
  FiChevronDown,
  FiMenu,
  FiX,
  FiPlay,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLocale } from "@/contexts/LocaleContext";

export default function HomePage() {
  const { t, locale } = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const features = [
    {
      icon: <FiZap className="text-4xl" />,
      title: t("landing.features.define.title"),
      description: t("landing.features.define.description"),
    },
    {
      icon: <FiUsers className="text-4xl" />,
      title: t("landing.features.measure.title"),
      description: t("landing.features.measure.description"),
    },
    {
      icon: <FiBarChart2 className="text-4xl" />,
      title: t("landing.features.discover.title"),
      description: t("landing.features.discover.description"),
    },
  ];

  const benefits = [
    { metric: "50", label: t("landing.benefits.timeReduction"), unit: "%" },
    { metric: "20", label: t("landing.benefits.hoursSaved") },
    { metric: "89", label: t("landing.benefits.turnoverReduction"), unit: "%" },
    { metric: "90", label: t("landing.benefits.satisfaction"), unit: "%" },
  ];

  const caseStudies = [
    {
      company: "Saudi Aramco",
      result: "56% reduction in hiring time",
      description: "Streamlined recruitment for maritime operations",
      logo: "⛽",
    },
    {
      company: "ADNOC",
      result: "33% reduction in time to hire",
      description: "Enhanced candidate experience for energy sector",
      logo: "🏭",
    },
    {
      company: "Maersk Line",
      result: "89% employee turnover drop",
      description: "AI-powered hiring for maritime professionals",
      logo: "🚢",
    },
    {
      company: "Emirates",
      result: "24 hour time to hire",
      description: "Rapid talent acquisition for aviation industry",
      logo: "✈️",
    },
  ];

  const trustBadges = [
    "Leaders in AI governance",
    "Backed by scientific research",
    "Enterprise-grade security & compliance",
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900" dir={locale === "ar" ? "rtl" : "ltr"}>
      {/* Top Banner - Like Sapia */}
      <div className="bg-gradient-to-r from-primary via-primary-light to-pink-500 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-2">
          <span className="font-medium">{t("landing.banner.text")}</span>
          <Link
            href="/support"
            className="underline hover:no-underline font-semibold"
          >
            {t("landing.banner.link")}
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="text-2xl font-bold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent"
              >
                GulfHire AI
              </Link>
              <div className="hidden lg:flex items-center gap-8">
                <div className="relative group">
                  <button className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary transition-colors flex items-center gap-1">
                    {t("landing.nav.products")}
                    <FiChevronDown className="text-xs" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-4">
                    <div className="space-y-2">
                      <Link
                        href="/products/interview"
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-2"
                      >
                        {t("landing.nav.products.interview")}
                      </Link>
                      <Link
                        href="/products/scheduling"
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-2"
                      >
                        {t("landing.nav.products.scheduling")}
                      </Link>
                      <Link
                        href="/products/insights"
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-2"
                      >
                        {t("landing.nav.products.insights")}
                      </Link>
                      <Link
                        href="/products/analytics"
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-2"
                      >
                        {t("landing.nav.products.analytics")}
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="relative group">
                  <button className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary transition-colors flex items-center gap-1">
                    {t("landing.nav.solutions.label")}
                    <FiChevronDown className="text-xs" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-4">
                    <div className="space-y-2">
                      <Link
                        href="/solutions/speed"
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-2"
                      >
                        {t("landing.nav.solutions.speed")}
                      </Link>
                      <Link
                        href="/solutions/experience"
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-2"
                      >
                        {t("landing.nav.solutions.experience")}
                      </Link>
                      <Link
                        href="/solutions/volume"
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-2"
                      >
                        {t("landing.nav.solutions.volume")}
                      </Link>
                      <Link
                        href="/solutions/diversity"
                        className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-2"
                      >
                        {t("landing.nav.solutions.diversity")}
                      </Link>
                    </div>
                  </div>
                </div>
                <Link
                  href="/resources"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
                >
                  {t("landing.nav.resources")}
                </Link>
                <Link
                  href="/about"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
                >
                  {t("landing.nav.about")}
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <LanguageToggle />
                <Link
                  href="/auth/login"
                  className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
                >
                  {t("landing.nav.login")}
                </Link>
              <Link href="/auth/signup">
                <Button size="sm" className="hidden md:flex">
                  {t("landing.nav.demo")}
                </Button>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-gray-700 dark:text-gray-300"
              >
                {mobileMenuOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900"
          >
            <div className="px-6 py-4 space-y-4">
              <Link
                href="/products"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                {t("landing.nav.products")}
              </Link>
              <Link
                href="/solutions"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                {t("landing.nav.solutions.label")}
              </Link>
              <Link
                href="/resources"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                {t("landing.nav.resources")}
              </Link>
              <Link
                href="/about"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                {t("landing.nav.about")}
              </Link>
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-2">
                <Link
                  href="/auth/login"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  {t("landing.nav.login")}
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm" className="w-full">
                    {t("landing.nav.demo")}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section - Sapia Style */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-primary/5 dark:from-gray-900 dark:via-gray-800 dark:to-primary/10">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl"></div>
        </div>

        <motion.div
          style={{ opacity, scale }}
          className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl lg:text-8xl font-bold mb-6 tracking-tight"
          >
            <span className="text-gray-900 dark:text-white">{t("landing.hero.title1")}</span>{" "}
            <span className="bg-gradient-to-r from-primary via-primary-light to-pink-500 bg-clip-text text-transparent">
              {t("landing.hero.title2")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-4xl mx-auto leading-relaxed"
          >
            {t("landing.hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/auth/signup">
              <button className="px-8 py-4 text-lg font-semibold rounded-lg bg-gradient-to-r from-primary via-primary-light to-pink-500 text-white hover:from-primary-dark hover:via-primary hover:to-pink-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center">
                {t("landing.hero.cta1")}
                <FiArrowRight className="ml-2" />
              </button>
            </Link>
            <button className="flex items-center gap-2 px-8 py-4 text-lg font-semibold text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">
              <FiPlay className="text-primary" />
              {t("landing.hero.cta2")}
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section - Three Column Like Sapia */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              {t("landing.features.heading1")}{" "}
              <span className="block mt-2">
                {t("landing.features.heading2")}
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="space-y-6"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/10 to-pink-100 flex items-center justify-center text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chat Experience Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
              {t("landing.chat.heading1")}{" "}
              <span className="block mt-2">{t("landing.chat.heading2")}</span>
            </h2>
            <Link href="/demo">
              <Button variant="outline" size="lg" className="mt-8">
                {t("landing.chat.cta")}
                <FiArrowRight className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-12">
              {t("landing.trust.heading")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                t("landing.trust.badge1"),
                t("landing.trust.badge2"),
                t("landing.trust.badge3"),
              ].map((badge, index) => (
                <div key={index} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">{badge}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 via-pink-50/50 to-white dark:from-primary/10 dark:via-pink-900/10 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t("landing.benefits.heading")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent mb-3">
                  {benefit.metric}
                  {benefit.unit && (
                    <span className="text-4xl">{benefit.unit}</span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {benefit.label}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t("landing.caseStudies.heading")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="text-4xl mb-4">{study.logo}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                  {study.company}
                </h3>
                <p className="text-sm font-semibold text-primary mb-2">
                  {study.result}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{study.description}</p>
                <Link
                  href={`/case-studies/${study.company
                    .toLowerCase()
                    .replace(/\s/g, "-")}`}
                  className="text-sm font-semibold text-primary mt-4 inline-block hover:underline"
                >
                  Read More →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
              {t("landing.integrations.heading")}
            </h2>
            <div className="flex items-center justify-center gap-8 flex-wrap opacity-60">
              <div className="px-6 py-3 bg-white dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 font-semibold">
                Workday
              </div>
              <div className="px-6 py-3 bg-white dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 font-semibold">
                SAP SuccessFactors
              </div>
              <div className="px-6 py-3 bg-white dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 font-semibold">
                SmartRecruiters
              </div>
              <div className="px-6 py-3 bg-white dark:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-300 font-semibold">
                iCIMS
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary via-primary-light to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              {t("landing.cta.heading")}
            </h2>
            <p className="text-xl text-white/90 mb-10">
              {t("landing.cta.subtitle")}
            </p>
            <Link href="/auth/signup">
              <button className="px-10 py-5 text-lg font-semibold rounded-lg bg-white text-primary hover:bg-gray-50 focus:ring-2 focus:ring-white focus:ring-offset-2 shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center">
{t("landing.cta.button")}
                <FiArrowRight className="ml-2" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer variant="marketing" />
    </div>
  );
}
