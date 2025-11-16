"use client";

import React, { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiCopy,
  FiMail,
  FiDownload,
  FiVideo,
  FiFileText,
  FiCheckCircle,
  FiAlertCircle,
  FiTrendingUp,
  FiChevronDown,
  FiPlay,
  FiEye,
} from "react-icons/fi";
import { Card } from "@/components/ui/Card";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { RadialGauge } from "@/components/ui/RadialGauge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";
import { useLocale } from "@/contexts/LocaleContext";
import toast from "react-hot-toast";

interface PreScreeningQuestion {
  question: string;
  answer: string;
  source: "Interview" | "CV";
}

interface InterviewQnA {
  question: string;
  answer: string;
  timestamp: string;
}

interface AssessmentRubric {
  competency: string;
  score: number;
  explanation: string;
  source: "Interview + CV" | "Interview" | "CV";
}

interface AnalysisSection {
  recommendations: string[];
  strengths: string[];
  gaps: string[];
}

interface LinguisticScore {
  metric: string;
  score: number;
  maxScore: number;
}

interface CognitiveScore {
  metric: string;
  score: number;
  maxScore: number;
}

export default function SubmissionDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const { t } = useLocale();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["combined"])
  );
  const userName = "Ahmed Al-Mansouri";

  // Mock data
  const submission = {
    id: params.id as string,
    name: "Demo - Park Ji-Hye",
    email: "contact@flowmingo.ai",
    interviewSet: "Demo - Marketing and Operation",
    createdDate: "27 May 2025, 22:19",
    cvScore: 8.8,
    aiInterviewScore: 9.0,
    combinedScore: 8.9,
    stage: "Under Review",
  };

  const preScreeningQuestions: PreScreeningQuestion[] = [
    {
      question:
        "Do you possess a bachelor's degree in business administration, sales, business operations, or a related field?",
      answer: "Yes",
      source: "Interview",
    },
  ];

  const interviewQnA: InterviewQnA[] = [
    {
      question:
        "Could you please describe a time when you had to manage conflicting priorities between sales, marketing, and operations? How did you navigate the situation to achieve a positive outcome?",
      answer:
        "Okay, so hi, my name is Park Ji-Hye and I'm from sales marketing and operations professionals with over seven years of experience across the APAC, Middle East, and North Africa. I have extensive experience working for Samsung Electronics and LG Electronics. So to talk about the first answer to the first question, from my experience sales and marketing usually align pretty well, because we both want similar results and also similar abilities. If there is a mismatch, issues often come between how the message is delivered, like when marketing states one thing and the sales department hears something else and tries to oversell those things. We catch those issues pretty early on, and I haven't had much issue between those two departments. What conflicts is between sales and operations. I will say a case that comes to my mind was that when I was in Samsung sales, really trying to push forward deals and trying to secure that deal by offering very fast delivery times to a new client, but operations said that we didn't have much stock and we intentionally keep a really low inventory. So I stepped in to balance from both sides, I double checked with our operations to confirm that we can still deliver during the expected time and when working with the sales department, I also kind of refrained a little bit by trying to add a little bit more time, so we have more leniency and we tried to add on board support and follow-up checks to show the value of the way it is. And that way sales can still close the deals and operations wasn't overwhelmed. And also, the client can also stand for it.",
      timestamp: "02:10",
    },
    {
      question:
        "How familiar are you with A/B testing, and how have you used it to optimize marketing campaigns or sales strategies?",
      answer:
        "I would say that I've used A/B testing intensively, especially for optimizing digital marketing, and I use it especially for optimizing landing pages and creatives across multiple different channels. So from Samsung, I helped manage original campaigns with different ad formats on Facebook, Instagram, and also Google Display Network and experience with things like headlines, visuals, call-to-action buttons, and maybe testing on the email subject lines and testing that using Mailchimp and later integrated it to Salesforce Marketing Cloud for greater customization control. Because as we know that measuring results can lead to lower costs while we can optimize it better. And for one of the APAC campaigns, a combination of localizing creative and optimizing the timing of sending emails can have the best delivery rate and then they have the best winning rates and led to a 23% increase in the CTR, and also a 17% drop in the CPL, the cost per lead, and in the 20% increase in the clicks. So I saw the full cycle from hypothesis framing and other institutions to post-campaign analysis and on-the-go analytics and these insights aren't just improving the performance, but they help the sales and marketing teams to be able to have a better follow-up approach and also lead to shorter deal cycles.",
      timestamp: "05:30",
    },
    {
      question:
        "What strategies do you use to stay up-to-date with the latest trends and best practices in sales, marketing, and operations?",
      answer:
        "Okay, that's a good question. So I actually follow up on MarTech trends for business on the ad formats, the average ad changes, and also the channel specifics for different channels. And I'm certified in Google Analytics and have experience working with UTM tracking attributes and models and also cross-device insights. Beyond thought leadership, I would regularly test strategies hands-on like explicit A/B testing for four months benchmark in Vietnam and ran side-by-side comparison of reports against Instagram Reels for electronics products. And what insight I received is that for TikTok, they don't kind of reward on the recent, but they reward on how many likes, while on Instagram, they opt in to report on the reach. And I also attend seminars for HubSpot and Salesforce to stay in touch with industry education and company schools are always updating it. And from my thinking, staying current isn't just about learning, but it's also about translating the insights that we currently have into actions, and that could be beneficial to the firm's business.",
      timestamp: "08:45",
    },
    {
      question:
        "How do you measure the success of a marketing campaign, and what KPIs do you typically track?",
      answer:
        "Okay, so I approach campaign measurement holistically. So what I do is that I do from top of funnel to bottom of funnel to closure. So for digital campaigns, I track the conversion rate, the click-through rates, and also the engagement qualities such as likes and shares of products. I can track using a combination of Instagram and Instagram ad retargeting to Facebook audience, and also email sequences through ActiveCampaign. And we tested multiple storytelling on Instagram against out-of-focus Reels. So different kind of focus is that we found local language testimonials perform better in Vietnam. So I guess I can get 9 people to appreciate a testimonial and then in the feedback more and also build a trip campaign targeting or what post-event, using the HubSpot workflow and we achieved a 40% email open rate and a 22% click-through on the product demo page. And I always integrate campaign results with the CRM data. So we can follow not just on how the campaign performs but what it contributes to the pipelines and also the revenue.",
      timestamp: "12:20",
    },
    {
      question:
        "Could you please describe your experience with managing vendor relationships? What are some key factors you consider when selecting and working with vendors?",
      answer:
        "I will say that I closely work with vendors. So I closely work with media agencies and suppliers, and also fulfillment vendors across campaigns to help the product launches. So at Samsung, I helped manage vendor logistics for original launch kits, coordinating schedules for ports across 40 countries and ensuring delivery trucks and notifications. So we used to track a lot and also the email synced to my Trello status. And when delays happen, as an example of shipping backlog in Philippines, I adjust the original rollout calendar and coordinate with the team to update clients. Because when we work with a partner, what we value is that they're supposed to be like an extension of our arms, right? When we need to align what we have, not just in terms of the benefits and the timelines, but also in terms of how can we collaborate and how can we communicate, right? And I also created a vendor scorecard to evaluate each delivery receipt and cost efficiency across quarters for digital vendors. At the KPI-based billing based on the CPM and impression benchmark, would help align our incentives and improve the media value.",
      timestamp: "15:50",
    },
    {
      question:
        "Imagine a client is consistently unhappy with our service delivery. How would you approach resolving their concerns and ensuring their satisfaction?",
      answer:
        "How to say this is more or less of a customer support question, but I'll answer you anyway. When my client, enterprise client, list of the frictions often stem from not knowing so much about the issues and how we handle that right now. So either like a communication gap or misaligned expectations. And one of my working experiences, one of the key clients raised concerns about the inconsistency in line and update that the delivery asset delivery. So I initiated a one-on-one call to hear about the concerns and then work across functional with operations and sales to identify the bottlenecks, and negotiate a revised timeline that delivery to build a stronger transparency. And I also supposed to create a live project dashboard showcasing the order status, delivery times, and also the content approvals and also try to schedule weekly meetings to try to check in and address the concerns earlier and not trying to address it too late. And the follow-up structure turns their relationship around. And I guess through all of that, the relationship satisfaction ratings improved from 70% to above 90% and they renewed their annual contract. And I believe that negotiation isn't about compromising, it's about creating a shared clarity and sustained commitment.",
      timestamp: "19:30",
    },
  ];

  const assessmentRubrics: AssessmentRubric[] = [
    {
      competency: "Problem-Solving Skills",
      score: 9.0,
      explanation:
        "Both the CV and interview provided strong, consistent evidence of the candidate's problem-solving skills. The CV highlighted quantifiable achievements from process optimization, while the interview offered a detailed, real-world example of mediating a complex sales and operations conflict. The combined evidence confirms a highly capable and structured approach to challenges.",
      source: "Interview + CV",
    },
    {
      competency: "Vendor and Supplier Liaison",
      score: 8.5,
      explanation:
        "The CV demonstrated experience in streamlining vendor protocols and tracking performance, which was further elaborated upon in the interview with the concept of vendor scorecards and KPI-based billing. This consistent evidence across both evaluations confirms a strong and strategic approach to vendor and supplier liaison.",
      source: "Interview + CV",
    },
    {
      competency: "Marketing Campaign Execution",
      score: 9.5,
      explanation:
        "The candidate's CV showcased leading and executing integrated marketing campaigns with significant quantifiable results. The interview further solidified this with detailed examples of A/B testing, channel optimization, and campaign measurement, demonstrating expert-level proficiency and hands-on experience in marketing campaign execution.",
      source: "Interview + CV",
    },
    {
      competency: "Communication and Negotiation Skills",
      score: 8.5,
      explanation:
        "While the CV implied strong communication through leadership roles, it lacked explicit negotiation examples. The interview significantly strengthened this area by providing a detailed scenario of resolving client dissatisfaction through effective communication, cross-functional collaboration, and strategic negotiation, clearly defining their approach to negotiation.",
      source: "Interview + CV",
    },
    {
      competency: "CRM Software Familiarity",
      score: 9.0,
      explanation:
        "Both the CV and interview provided strong evidence of CRM familiarity. The CV mentioned implementing a new CRM and listing Salesforce/HubSpot, while the interview detailed specific uses like integrating Mailchimp with Salesforce Marketing Cloud and using HubSpot workflows for campaigns and Salesforce for client dashboards. This confirms deep practical experience.",
      source: "Interview + CV",
    },
    {
      competency: "Digital Advertising Understanding",
      score: 8.5,
      explanation:
        "The CV highlighted experience with digital campaigns and Google Analytics certification. The interview expanded on this with detailed examples of A/B testing on various digital platforms, following MarTech trends, and hands-on experimentation with new channels like TikTok. This demonstrates a strong and current understanding of digital advertising principles.",
      source: "Interview + CV",
    },
    {
      competency: "Sales Experience (B2B or B2C)",
      score: 8.5,
      explanation:
        "The CV provided strong quantifiable sales-related achievements like market share growth and conversion rate increases. The interview reinforced this with an example of navigating a sales deal with operational constraints and linking marketing efforts to pipeline and revenue, confirming solid experience in sales processes, particularly B2B.",
      source: "Interview + CV",
    },
    {
      competency: "Operational Task Management",
      score: 9.0,
      explanation:
        "The candidate demonstrated strong operational management through vendor coordination, logistics management across 40 countries, and process optimization. Both CV and interview provided consistent evidence of systematic approach to operational challenges.",
      source: "Interview + CV",
    },
  ];

  const linguisticScores: LinguisticScore[] = [
    { metric: "Grammar", score: 2.0, maxScore: 5.0 },
    { metric: "Comprehension", score: 5.0, maxScore: 5.0 },
    { metric: "Fluency", score: 2.5, maxScore: 5.0 },
    { metric: "Vocabulary Sufficiency", score: 4.5, maxScore: 5.0 },
    { metric: "Coherence", score: 4.0, maxScore: 5.0 },
  ];

  const cognitiveScores: CognitiveScore[] = [
    { metric: "Logical Reasoning", score: 4.5, maxScore: 5.0 },
    { metric: "Critical Thinking", score: 4.5, maxScore: 5.0 },
    { metric: "Problem Solving", score: 4.5, maxScore: 5.0 },
    { metric: "Insightfulness", score: 4.5, maxScore: 5.0 },
    { metric: "Decision Making", score: 4.5, maxScore: 5.0 },
  ];

  const combinedAnalysis: AnalysisSection = {
    recommendations: [
      "Highly recommend proceeding to the final hiring stage.",
      "If B2C sales is a significant component of the role, a brief discussion on their approach to B2C customers could be beneficial.",
      "Consider the candidate for roles with higher strategic responsibility given their demonstrated capabilities and potential.",
    ],
    strengths: [
      "Proven track record of driving significant, quantifiable results in marketing, sales, and operations.",
      "Expertise in digital marketing campaign execution, A/B testing, and leveraging CRM tools (Salesforce, HubSpot).",
      "Strong problem-solving and conflict resolution skills, demonstrated through real-world examples.",
      "Effective communication and negotiation abilities, crucial for client and internal stakeholder management.",
      "Proactive and continuous learner, staying updated with industry trends and translating insights into action.",
    ],
    gaps: [
      "While sales experience is strong, the interview focused more on B2B/operational aspects, with less explicit detail on B2C sales.",
      "Minor grammatical imperfections in spoken English, though not impacting comprehension, were noted in the linguistic assessment.",
      "Limited explicit evidence of deep intellectual self-awareness or exploration of personal biases.",
    ],
  };

  const interviewOnlyAnalysis: AnalysisSection = {
    recommendations: [
      "The candidate performed exceptionally well in the interview with detailed, specific examples.",
      "Strong ability to articulate complex situations and demonstrate problem-solving.",
    ],
    strengths: [
      "Detailed, specific, and quantifiable examples for nearly all requirements",
      "Impressive ability to articulate complex situations",
      "Demonstrated problem-solving with hands-on experience",
      "Strong familiarity with CRM and operational task management",
    ],
    gaps: ["Some responses could benefit from more structured presentation"],
  };

  const cvOnlyAnalysis: AnalysisSection = {
    recommendations: [
      "The candidate's CV presents a very strong profile with extensive experience.",
      "Consider verifying specific achievements through reference checks.",
    ],
    strengths: [
      "Extensive and quantifiable experience across marketing, operations, and sales",
      "Consistent significant results in market share growth and lead generation",
      "Strong operational efficiency achievements at reputable companies",
      "Demonstrated customer satisfaction improvements",
    ],
    gaps: [
      "Direct evidence of negotiation skills is less explicit",
      "Communication skills are implied rather than explicitly demonstrated",
    ],
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard!");
  };

  const handleDownloadReport = () => {
    toast.success("Downloading report...");
  };

  const handleDownloadVideo = () => {
    toast.success("Downloading video...");
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  const getColor = (score: number) => {
    if (score >= 8.5) return "#0066CC"; // primary
    if (score >= 7.0) return "#EC4899"; // pink
    return "#F59E0B"; // orange
  };

  const getScoreColor = (score: number) => {
    if (score >= 8.5) return "text-primary";
    if (score >= 7.0) return "text-pink-500";
    return "text-orange-600";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 8.5) return "bg-primary/10 dark:bg-primary/20";
    if (score >= 7.0) return "bg-pink-50 dark:bg-pink-900/20";
    return "bg-orange-50 dark:bg-orange-900/20";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <div
        className={cn(
          "fixed left-0 top-0 h-screen z-30 transition-transform duration-300 ease-in-out",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0"
        )}
      >
        <Sidebar
          userName={userName}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 transition-all duration-300",
          sidebarCollapsed ? "lg:ml-20" : "lg:ml-72"
        )}
      >
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          userName={userName}
        />

        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-8 py-8">
            {/* Header Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => router.back()}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <FiArrowLeft className="text-xl text-gray-700 dark:text-gray-300" />
                  </button>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {submission.interviewSet} / {submission.name}
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {submission.createdDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyLink}
                    className="flex items-center gap-2"
                  >
                    <FiCopy className="text-sm" />
                    Copy link
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      (window.location.href = `mailto:${submission.email}`)
                    }
                    className="flex items-center gap-2"
                  >
                    <FiMail className="text-sm" />
                    {submission.email}
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleDownloadReport}
                    className="flex items-center gap-2"
                  >
                    <FiDownload className="text-sm" />
                    Download Report
                  </Button>
                </div>
              </div>
            </div>

            {/* Overall Score Section - Horizontal Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Combined Score Card */}
              <Card
                variant="elevated"
                padding="lg"
                className="relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-pink-50 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Combined Score
                  </p>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-shrink-0">
                      <div
                        className="text-5xl font-bold mb-1 leading-none"
                        style={{ color: getColor(submission.combinedScore) }}
                      >
                        {submission.combinedScore.toFixed(1)}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        / 10.0
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <RadialGauge
                        value={submission.combinedScore}
                        maxValue={10}
                        size={100}
                        strokeWidth={10}
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Interview Score Card */}
              <Card
                variant="elevated"
                padding="lg"
                className="relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-pink-50 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Interview Score
                  </p>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-shrink-0">
                      <div
                        className="text-5xl font-bold mb-1 leading-none"
                        style={{ color: getColor(submission.aiInterviewScore) }}
                      >
                        {submission.aiInterviewScore.toFixed(1)}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        / 10.0
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <RadialGauge
                        value={submission.aiInterviewScore}
                        maxValue={10}
                        size={100}
                        strokeWidth={10}
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* CV Score Card */}
              <Card
                variant="elevated"
                padding="lg"
                className="relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-pink-50 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    CV Score
                  </p>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-shrink-0">
                      <div
                        className="text-5xl font-bold mb-1 leading-none"
                        style={{ color: getColor(submission.cvScore) }}
                      >
                        {submission.cvScore.toFixed(1)}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        / 10.0
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <RadialGauge
                        value={submission.cvScore}
                        maxValue={10}
                        size={100}
                        strokeWidth={10}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Overall Summary */}
            <Card padding="lg" className="mb-6">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                BASED ON CV + VIDEO INTERVIEW
              </p>
              <div
                className={cn(
                  "p-5 rounded-lg text-sm border-l-4",
                  getScoreBgColor(submission.combinedScore),
                  submission.combinedScore >= 8.5
                    ? "border-primary"
                    : submission.combinedScore >= 7.0
                    ? "border-pink-500"
                    : "border-orange-500"
                )}
              >
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Holistically, the candidate is an exceptionally strong fit for
                  the Marketing, Operation, and Sales Specialist role. The CV
                  established a robust foundation with extensive, quantifiable
                  achievements across all three domains, particularly in driving
                  market share, lead generation, and operational efficiency.
                </p>
              </div>
            </Card>

            {/* Assessment Rubrics Section */}
            <Card className="p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    Assessment Rubrics
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    INTERVIEW + CV
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {assessmentRubrics.map((rubric, index) => (
                  <div
                    key={index}
                    className="p-5 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-all shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-base font-semibold text-gray-900 dark:text-white flex-1 pr-4">
                        {rubric.competency}
                      </h4>
                      <div className="flex-shrink-0">
                        <RadialGauge
                          value={rubric.score}
                          maxValue={10}
                          size={70}
                          strokeWidth={8}
                        />
                      </div>
                    </div>
                    <ProgressBar
                      value={rubric.score}
                      maxValue={10}
                      height="md"
                      showValue={true}
                      showLabel={false}
                      className="mb-3"
                    />
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                      {rubric.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Pre-screening Questions and Interview Transcript - Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Pre-screening Questions */}
              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
                  Pre-screening Questions
                </h3>
                <div className="space-y-4">
                  {preScreeningQuestions.map((q, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 pr-4">
                          <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                            {q.question}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Based solely on {q.source}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <span className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full border border-primary/20">
                            {q.answer}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Interview Transcript Preview */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Interview Transcript
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadVideo}
                    className="flex items-center gap-2"
                  >
                    <FiVideo className="text-sm" />
                    Download Video
                  </Button>
                </div>
                <div className="mb-4 bg-gray-900 rounded-xl aspect-video flex items-center justify-center overflow-hidden shadow-lg">
                  <button className="p-5 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-sm">
                    <FiPlay className="text-white text-3xl" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 italic text-center">
                  For reference only; does not factor into candidate's
                  assessment
                </p>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                  {interviewQnA.slice(0, 3).map((qa, index) => (
                    <div
                      key={index}
                      className="pb-3 border-b border-gray-200 dark:border-gray-700 last:border-0"
                    >
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5">
                        Q{index + 1} • {qa.timestamp}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 leading-relaxed">
                        {qa.question}
                      </p>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => toggleSection("interview-transcript")}
                  className="mt-4 w-full text-sm text-primary hover:text-primary-dark font-semibold hover:underline transition-colors"
                >
                  View Full Transcript →
                </button>
              </Card>
            </div>

            {/* Full Interview Transcript - Expandable */}
            {expandedSections.has("interview-transcript") && (
              <Card className="p-8 mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Full Interview Transcript
                  </h3>
                  <button
                    onClick={() => toggleSection("interview-transcript")}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-6">
                  {interviewQnA.map((qa, index) => (
                    <div
                      key={index}
                      className="pb-6 border-b border-gray-200 dark:border-gray-700 last:border-0 last:pb-0"
                    >
                      <div className="flex items-start gap-4 mb-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                              Interviewer:
                            </span>
                            <span className="text-xs text-gray-400 dark:text-gray-500">
                              {qa.timestamp}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                            {qa.question}
                          </p>
                          <div className="pl-4 border-l-2 border-primary/20">
                            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                              Candidate:
                            </p>
                            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                              {qa.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Linguistic and Cognitive Assessments - Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Linguistic Assessment */}
              <Card padding="lg" className="bg-white dark:bg-gray-800">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Linguistic Assessment
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Language Proficiency Metrics
                  </p>
                </div>
                <div className="space-y-3">
                  {linguisticScores.map((score, index) => {
                    const scoreColor = getColor(score.score * 2);
                    return (
                      <div
                        key={index}
                        className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          {/* Gauge on the left */}
                          <div className="flex-shrink-0">
                            <RadialGauge
                              value={score.score}
                              maxValue={score.maxScore}
                              size={70}
                              strokeWidth={8}
                            />
                          </div>
                          {/* Content in the middle */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                                {score.metric}
                              </h4>
                              <span
                                className="text-sm font-bold"
                                style={{ color: scoreColor }}
                              >
                                {score.score.toFixed(1)}/{score.maxScore}
                              </span>
                            </div>
                            <ProgressBar
                              value={score.score}
                              maxValue={score.maxScore}
                              height="sm"
                              showValue={false}
                              showLabel={false}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* Cognitive Assessment */}
              <Card padding="lg" className="bg-white dark:bg-gray-800">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Cognitive Assessment
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Mental Capabilities Metrics
                  </p>
                </div>
                <div className="space-y-3">
                  {cognitiveScores.map((score, index) => {
                    const scoreColor = getColor(score.score * 2);
                    return (
                      <div
                        key={index}
                        className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 dark:hover:border-primary/50 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          {/* Gauge on the left */}
                          <div className="flex-shrink-0">
                            <RadialGauge
                              value={score.score}
                              maxValue={score.maxScore}
                              size={70}
                              strokeWidth={8}
                            />
                          </div>
                          {/* Content in the middle */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                                {score.metric}
                              </h4>
                              <span
                                className="text-sm font-bold"
                                style={{ color: scoreColor }}
                              >
                                {score.score.toFixed(1)}/{score.maxScore}
                              </span>
                            </div>
                            <ProgressBar
                              value={score.score}
                              maxValue={score.maxScore}
                              height="sm"
                              showValue={false}
                              showLabel={false}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Analysis Sections - Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Combined Analysis */}
              <Card className="p-6 border-2 border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => toggleSection("combined")}
                  className="w-full flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700"
                >
                  <p className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    CV + INTERVIEW
                  </p>
                  <FiChevronDown
                    className={cn(
                      "text-gray-400 transition-transform",
                      expandedSections.has("combined") && "rotate-180"
                    )}
                  />
                </button>
                {expandedSections.has("combined") && (
                  <AnalysisSectionComponent
                    analysis={combinedAnalysis}
                    compact
                  />
                )}
              </Card>

              {/* Interview Only Analysis */}
              <Card className="p-6 border-2 border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => toggleSection("interview")}
                  className="w-full flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700"
                >
                  <p className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    INTERVIEW ONLY
                  </p>
                  <FiChevronDown
                    className={cn(
                      "text-gray-400 transition-transform",
                      expandedSections.has("interview") && "rotate-180"
                    )}
                  />
                </button>
                {expandedSections.has("interview") && (
                  <AnalysisSectionComponent
                    analysis={interviewOnlyAnalysis}
                    compact
                  />
                )}
              </Card>

              {/* CV Only Analysis */}
              <Card className="p-6 border-2 border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => toggleSection("cv")}
                  className="w-full flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700"
                >
                  <p className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    CV ONLY
                  </p>
                  <FiChevronDown
                    className={cn(
                      "text-gray-400 transition-transform",
                      expandedSections.has("cv") && "rotate-180"
                    )}
                  />
                </button>
                {expandedSections.has("cv") && (
                  <AnalysisSectionComponent analysis={cvOnlyAnalysis} compact />
                )}
              </Card>
            </div>

            {/* Stage Management */}
            <Card className="p-6 border-2 border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-3">
                    Stage Management
                  </h3>
                  <select
                    value={submission.stage}
                    onChange={(e) => {}}
                    className="px-4 py-2.5 text-sm rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary font-medium"
                  >
                    <option>Unassigned</option>
                    <option>Under Review</option>
                    <option>Shortlisted</option>
                    <option>Interview Scheduled</option>
                    <option>Rejected</option>
                    <option>Hired</option>
                  </select>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="md">
                    <FiFileText className="mr-2" />
                    View CV
                  </Button>
                  <Button size="md">
                    <FiEye className="mr-2" />
                    Mark as Reviewed
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </main>

        <Footer variant="dashboard" />
      </div>
    </div>
  );
}

// Analysis Section Component
function AnalysisSectionComponent({
  analysis,
  compact = false,
}: {
  analysis: AnalysisSection;
  compact?: boolean;
}) {
  return (
    <div className={cn("space-y-4", compact && "space-y-3")}>
      {/* Recommendations */}
      <div>
        <h3
          className={cn(
            "font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2",
            compact ? "text-xs" : "text-sm"
          )}
        >
          <FiCheckCircle className="text-primary text-xs" />
          Recommendations
        </h3>
        <ul className={cn("space-y-1.5", compact && "space-y-1")}>
          {analysis.recommendations.map((rec, index) => (
            <li
              key={index}
              className={cn(
                "flex items-start gap-2 text-gray-700 dark:text-gray-300",
                compact ? "text-xs" : "text-sm"
              )}
            >
              <span className="text-primary mt-0.5">•</span>
              <span className="leading-relaxed">{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Strengths */}
      <div>
        <h3
          className={cn(
            "font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2",
            compact ? "text-xs" : "text-sm"
          )}
        >
          <FiTrendingUp className="text-primary text-xs" />
          Strengths
        </h3>
        <ul className={cn("space-y-1.5", compact && "space-y-1")}>
          {analysis.strengths.map((strength, index) => (
            <li
              key={index}
              className={cn(
                "flex items-start gap-2 text-gray-700 dark:text-gray-300",
                compact ? "text-xs" : "text-sm"
              )}
            >
              <span className="text-primary mt-0.5">•</span>
              <span className="leading-relaxed">{strength}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Gaps */}
      <div>
        <h3
          className={cn(
            "font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2",
            compact ? "text-xs" : "text-sm"
          )}
        >
          <FiAlertCircle className="text-orange-600 text-xs" />
          Gaps
        </h3>
        <ul className={cn("space-y-1.5", compact && "space-y-1")}>
          {analysis.gaps.map((gap, index) => (
            <li
              key={index}
              className={cn(
                "flex items-start gap-2 text-gray-700 dark:text-gray-300",
                compact ? "text-xs" : "text-sm"
              )}
            >
              <span className="text-orange-600 mt-0.5">•</span>
              <span className="leading-relaxed">{gap}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
