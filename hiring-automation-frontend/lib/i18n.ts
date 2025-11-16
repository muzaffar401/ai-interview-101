// Internationalization configuration
export type Locale = 'en' | 'ar';

export const defaultLocale: Locale = 'en';
export const locales: Locale[] = ['en', 'ar'];

// Translation keys
export const translations = {
  en: {
    // Common
    common: {
      welcome: "Welcome",
      dashboard: "Dashboard",
      candidates: "Candidates",
      jobs: "Jobs",
      schedule: "Schedule",
      reports: "Reports",
      analytics: "Analytics",
      settings: "Settings",
      logout: "Logout",
      search: "Search",
      filter: "Filter",
      export: "Export",
      save: "Save",
      cancel: "Cancel",
      back: "Back",
      next: "Next",
      create: "Create",
      edit: "Edit",
      delete: "Delete",
      view: "View",
      active: "Active",
      inactive: "Inactive",
      archived: "Archived",
      draft: "Draft",
    },
    // Dashboard
    dashboard: {
      title: "Dashboard",
      subtitle: "Welcome back! Here's what's happening with your hiring pipeline.",
      activeJobs: "Active Jobs",
      totalCandidates: "Total Candidates",
      interviews: "Interviews",
      applications: "Applications",
      shortlisted: "Shortlisted",
      hiredThisMonth: "Hired This Month",
      topCandidates: "Top Candidates",
      topCandidatesSubtitle: "Best matches for your active positions",
      activeJobPostings: "Active Job Postings",
      activeJobPostingsSubtitle: "Manage your open positions",
      viewAll: "View All",
    },
    // Interview Sets
    interviewSets: {
      title: "Interview Sets",
      subtitle: "Create and manage AI-powered interview assessments",
      newInterviewSet: "New Interview Set",
      createNew: "Create New Interview Set",
      createNewSubtitle: "Set up AI-powered interviews in minutes and start evaluating candidates automatically.",
      searchPlaceholder: "Search interview sets...",
      status: "Status",
      updated: "Updated",
      candidates: "Candidates",
      addInvite: "Add / Invite",
      viewSet: "View Set",
      createTitle: "Create New Interview Set",
      createSubtitle: "Select a method to quickly generate new interview set",
      jobDescription: "Job Description",
      jobDescriptionDesc: "Upload your JD or paste your JD to create interview set",
      positionName: "Position Name",
      positionNameDesc: "Enter your position name you are hiring for",
      duplicate: "Duplicate Interview Set",
      duplicateDesc: "Duplicate from an existing interview set",
      uploadFile: "Upload Job Description File",
      pasteJD: "Paste Job Description",
      pastePlaceholder: "Paste your job description here...",
      selectSet: "Select Interview Set to Duplicate",
      duration: "Duration",
      minutes: "mins",
    },
    // Submissions
    submissions: {
      title: "All Submissions",
      subtitle: "Review and manage all candidate submissions",
      searchPlaceholder: "Search candidates...",
      createdDate: "Created Date",
      candidateInfo: "Candidate Information",
      interviewSet: "Interview Set",
      score: "Score",
      cv: "CV",
      aiInterview: "AI Interview",
      combined: "Combined",
      stage: "Stage",
      actions: "Actions",
      cannotEvaluate: "Cannot evaluate",
      unassigned: "Unassigned",
      underReview: "Under Review",
      shortlisted: "Shortlisted",
      interviewScheduled: "Interview Scheduled",
      rejected: "Rejected",
      hired: "Hired",
      showing: "Showing",
      of: "of",
      submissions: "submissions",
    },
    // Header
    header: {
      searchPlaceholder: "Search candidates, jobs, or skills...",
      notifications: "Notifications",
      messages: "Messages",
      noNotifications: "No new notifications",
      noMessages: "No new messages",
      goodMorning: "Good Morning",
    },
    // Jobs
    jobs: {
      title: "Create New Job Vacancy",
      progress: {
        step: "Step",
      },
      steps: {
        jobDetails: "Job Details",
        screening: "Screening Pipeline",
        distribution: "Distribution",
        publish: "Publish",
      },
      basics: {
        title: "Tell us about the role",
        jobTitle: "Job Title",
        jobTitlePlaceholder: "e.g., Senior Maritime Captain",
        department: "Department",
        location: "Location",
        employmentType: "Employment Type",
        salaryRange: "Salary Range (AED)",
        companyLogo: "Company Logo",
        logoUpload: "Drag & Drop or Browse",
        jobDescription: "Job Description",
        generateDescription: "Generate Description",
        required: "Required",
        optional: "Optional",
      },
      screening: {
        title: "How should we screen candidates?",
        resumeAnalysis: "Resume Analysis",
        matchThreshold: "Match Threshold",
        mustHaveSkills: "Must-Have Skills",
        suggestSkills: "AI Suggest Skills",
        voiceInterview: "Voice Interview",
        voiceQuestions: "Questions",
        addQuestion: "Add Question",
        generateQuestions: "Generate with AI",
        videoInterview: "Video Interview",
        videoPrompt: "Prompt",
        generatePrompt: "AI Generate Prompt",
        autoAdvance: "Auto-Advance Logic",
        resumeToVoice: "Top 50% from Resume → Voice",
        voiceToVideo: "Top 20% from Voice → Video",
      },
      distribution: {
        title: "Where should candidates apply?",
        applyLink: "Apply Link",
        copyLink: "Copy Link",
        copyQR: "Copy QR Code",
        previewForm: "Preview Form",
        distributionOptions: "Distribution Options",
        linkedInPost: "Post to LinkedIn (Native Job)",
        otherPlatforms: "Post to Bayt.com, GulfTalent",
        emailRecruiters: "Email to Internal Recruiters",
        addChannel: "Add Custom Channel",
        linkedInPreview: "LinkedIn Post Preview",
      },
      publish: {
        title: "Your Job is Now Live!",
        liveLink: "Live Link",
        shareLinkedIn: "Share on LinkedIn",
        copyLink: "Copy Link",
        nextSteps: "Next Steps",
        autoScreen: "Applications will auto-screen with AI",
        voiceInterview: "Top candidates → Voice Interview (in 24h)",
        viewAnalytics: "View analytics in Dashboard",
        createAnother: "Create Another Job",
        goToDashboard: "Go to Dashboard",
      },
    },
    // Landing Page
    landing: {
      banner: {
        text: "Candidates, need help or support?",
        link: "Candidate Support",
      },
      nav: {
        products: "Products",
        "products.interview": "AI Interview",
        "products.scheduling": "Interview Scheduling",
        "products.insights": "Candidate Insights",
        "products.analytics": "Talent Analytics",
        solutions: {
          label: "Solutions",
          speed: "Hiring with Speed",
          experience: "Candidate Experience",
          volume: "High Volume Hiring",
          diversity: "Diversity Hiring",
        },
        resources: "Resources",
        about: "About",
        login: "Login",
        demo: "Request Demo",
      },
      hero: {
        title1: "Hire",
        title2: "brilliant.",
        subtitle:
          "Elevate your hiring with AI that finds brilliant candidates through science and humanity. A talent intelligence platform with smart interview planning, automated screening & scheduling and actionable talent insights.",
        cta1: "See A Demo",
        cta2: "Watch Video",
      },
      features: {
        heading1: "Intelligent agents",
        heading2: "that power the smartest talent teams.",
        define: {
          title: "Define brilliant",
          description:
            "Define the DNA of your best hires for every role using validated people + data science. Work with our agent to optimise your job description and transform it into a weighted competency model that describes the secret sauce of a brilliant candidate.",
        },
        measure: {
          title: "Measure brilliant",
          description:
            "Build a 360-degree view of every individual. Measure skills, competencies, and experience through a chat-based structured interview that's fast, inclusive, and universally loved. Our powerful scoring engine explains its reasoning.",
        },
        discover: {
          title: "Discover brilliant",
          description:
            "Empower your teams with intelligence that enables brilliant hiring and mobility decisions. Work with our co-pilot to automatically shortlist the best, discover untapped talent, and build personalised onboarding & mobility plans.",
        },
      },
      chat: {
        heading1: "The chat experience",
        heading2: "loved by 8,000,000+ people",
        cta: "See it in action",
      },
      trust: {
        heading: "The original ethical AI platform for hiring",
        badge1: "Leaders in AI governance",
        badge2: "Backed by scientific research",
        badge3: "Enterprise-grade security & compliance",
      },
      benefits: {
        heading: "Brilliant hiring outcomes",
        timeReduction: "Time to Hire Reduction",
        hoursSaved: "Weekly Hours Saved per Recruiter",
        turnoverReduction: "Early Turnover Reduction",
        satisfaction: "Candidate Satisfaction",
      },
      caseStudies: {
        heading: "Trusted by global enterprises to hire brilliant",
      },
      integrations: {
        heading: "GulfHire AI integrates seamlessly with your existing tech stack.",
      },
      cta: {
        heading: "Get started with GulfHire AI today",
        subtitle: "Hire brilliant with the talent intelligence platform powered by ethical AI",
        button: "Speak To Our Sales Team",
      },
    },
  },
  ar: {
    // Common
    common: {
      welcome: "مرحباً",
      dashboard: "لوحة التحكم",
      candidates: "المرشحون",
      jobs: "الوظائف",
      schedule: "الجدولة",
      reports: "التقارير",
      analytics: "التحليلات",
      settings: "الإعدادات",
      logout: "تسجيل الخروج",
      search: "بحث",
      filter: "تصفية",
      export: "تصدير",
      save: "حفظ",
      cancel: "إلغاء",
      back: "رجوع",
      next: "التالي",
      create: "إنشاء",
      edit: "تعديل",
      delete: "حذف",
      view: "عرض",
      active: "نشط",
      inactive: "غير نشط",
      archived: "مؤرشف",
      draft: "مسودة",
    },
    // Dashboard
    dashboard: {
      title: "لوحة التحكم",
      subtitle: "مرحباً بعودتك! إليك ما يحدث في خط أنابيب التوظيف الخاص بك.",
      activeJobs: "الوظائف النشطة",
      totalCandidates: "إجمالي المرشحين",
      interviews: "المقابلات",
      applications: "الطلبات",
      shortlisted: "القائمة المختصرة",
      hiredThisMonth: "تم التوظيف هذا الشهر",
      topCandidates: "أفضل المرشحين",
      topCandidatesSubtitle: "أفضل المطابقات للوظائف النشطة",
      activeJobPostings: "إعلانات الوظائف النشطة",
      activeJobPostingsSubtitle: "إدارة الوظائف المفتوحة",
      viewAll: "عرض الكل",
    },
    // Interview Sets
    interviewSets: {
      title: "مجموعات المقابلات",
      subtitle: "إنشاء وإدارة تقييمات المقابلات المدعومة بالذكاء الاصطناعي",
      newInterviewSet: "مجموعة مقابلة جديدة",
      createNew: "إنشاء مجموعة مقابلة جديدة",
      createNewSubtitle: "قم بإعداد المقابلات المدعومة بالذكاء الاصطناعي في دقائق وابدأ في تقييم المرشحين تلقائياً.",
      searchPlaceholder: "البحث في مجموعات المقابلات...",
      status: "الحالة",
      updated: "تم التحديث",
      candidates: "المرشحون",
      addInvite: "إضافة / دعوة",
      viewSet: "عرض المجموعة",
      createTitle: "إنشاء مجموعة مقابلة جديدة",
      createSubtitle: "اختر طريقة لإنشاء مجموعة مقابلة جديدة بسرعة",
      jobDescription: "وصف الوظيفة",
      jobDescriptionDesc: "قم بتحميل وصف الوظيفة أو الصقه لإنشاء مجموعة مقابلة",
      positionName: "اسم المنصب",
      positionNameDesc: "أدخل اسم المنصب الذي تبحث عنه",
      duplicate: "نسخ مجموعة مقابلة",
      duplicateDesc: "نسخ من مجموعة مقابلة موجودة",
      uploadFile: "تحميل ملف وصف الوظيفة",
      pasteJD: "الصق وصف الوظيفة",
      pastePlaceholder: "الصق وصف الوظيفة هنا...",
      selectSet: "اختر مجموعة مقابلة للنسخ",
      duration: "المدة",
      minutes: "دقيقة",
    },
    // Submissions
    submissions: {
      title: "جميع الطلبات",
      subtitle: "مراجعة وإدارة جميع طلبات المرشحين",
      searchPlaceholder: "البحث عن المرشحين...",
      createdDate: "تاريخ الإنشاء",
      candidateInfo: "معلومات المرشح",
      interviewSet: "مجموعة المقابلة",
      score: "النتيجة",
      cv: "السيرة الذاتية",
      aiInterview: "مقابلة الذكاء الاصطناعي",
      combined: "المجموع",
      stage: "المرحلة",
      actions: "الإجراءات",
      cannotEvaluate: "لا يمكن التقييم",
      unassigned: "غير مخصص",
      underReview: "قيد المراجعة",
      shortlisted: "القائمة المختصرة",
      interviewScheduled: "تم جدولة المقابلة",
      rejected: "مرفوض",
      hired: "تم التوظيف",
      showing: "عرض",
      of: "من",
      submissions: "طلبات",
    },
    // Header
    header: {
      searchPlaceholder: "البحث عن المرشحين أو الوظائف أو المهارات...",
      notifications: "الإشعارات",
      messages: "الرسائل",
      noNotifications: "لا توجد إشعارات جديدة",
      noMessages: "لا توجد رسائل جديدة",
      goodMorning: "صباح الخير",
    },
    // Jobs
    jobs: {
      title: "إنشاء وظيفة شاغرة جديدة",
      progress: {
        step: "الخطوة",
      },
      steps: {
        jobDetails: "تفاصيل الوظيفة",
        screening: "خط أنابيب الفرز",
        distribution: "التوزيع",
        publish: "النشر",
      },
      basics: {
        title: "أخبرنا عن الدور",
        jobTitle: "عنوان الوظيفة",
        jobTitlePlaceholder: "مثال: قبطان بحري كبير",
        department: "القسم",
        location: "الموقع",
        employmentType: "نوع التوظيف",
        salaryRange: "نطاق الراتب (درهم)",
        companyLogo: "شعار الشركة",
        logoUpload: "اسحب وأفلت أو تصفح",
        jobDescription: "وصف الوظيفة",
        generateDescription: "إنشاء الوصف",
        required: "مطلوب",
        optional: "اختياري",
      },
      screening: {
        title: "كيف يجب أن نفحص المرشحين؟",
        resumeAnalysis: "تحليل السيرة الذاتية",
        matchThreshold: "عتبة المطابقة",
        mustHaveSkills: "المهارات الأساسية",
        suggestSkills: "اقتراح المهارات بالذكاء الاصطناعي",
        voiceInterview: "مقابلة صوتية",
        voiceQuestions: "الأسئلة",
        addQuestion: "إضافة سؤال",
        generateQuestions: "إنشاء بالذكاء الاصطناعي",
        videoInterview: "مقابلة فيديو",
        videoPrompt: "المطالبة",
        generatePrompt: "إنشاء المطالبة بالذكاء الاصطناعي",
        autoAdvance: "منطق التقدم التلقائي",
        resumeToVoice: "أفضل 50% من السيرة الذاتية → صوتي",
        voiceToVideo: "أفضل 20% من الصوتي → فيديو",
      },
      distribution: {
        title: "أين يجب أن يتقدم المرشحون؟",
        applyLink: "رابط التقديم",
        copyLink: "نسخ الرابط",
        copyQR: "نسخ رمز QR",
        previewForm: "معاينة النموذج",
        distributionOptions: "خيارات التوزيع",
        linkedInPost: "نشر على LinkedIn (وظيفة أصلية)",
        otherPlatforms: "نشر على Bayt.com، GulfTalent",
        emailRecruiters: "إرسال بريد إلكتروني للموظفين الداخليين",
        addChannel: "إضافة قناة مخصصة",
        linkedInPreview: "معاينة منشور LinkedIn",
      },
      publish: {
        title: "وظيفتك الآن مباشرة!",
        liveLink: "الرابط المباشر",
        shareLinkedIn: "مشاركة على LinkedIn",
        copyLink: "نسخ الرابط",
        nextSteps: "الخطوات التالية",
        autoScreen: "سيتم فحص الطلبات تلقائياً بالذكاء الاصطناعي",
        voiceInterview: "أفضل المرشحين → مقابلة صوتية (خلال 24 ساعة)",
        viewAnalytics: "عرض التحليلات في لوحة التحكم",
        createAnother: "إنشاء وظيفة أخرى",
        goToDashboard: "الذهاب إلى لوحة التحكم",
      },
    },
    // Landing Page
    landing: {
      banner: {
        text: "المرشحون، تحتاجون مساعدة أو دعم؟",
        link: "دعم المرشحين",
      },
      nav: {
        products: "المنتجات",
        "products.interview": "مقابلة الذكاء الاصطناعي",
        "products.scheduling": "جدولة المقابلات",
        "products.insights": "رؤى المرشحين",
        "products.analytics": "تحليلات المواهب",
        solutions: {
          label: "الحلول",
          speed: "التوظيف بسرعة",
          experience: "تجربة المرشح",
          volume: "التوظيف عالي الحجم",
          diversity: "التوظيف المتنوع",
        },
        resources: "الموارد",
        about: "من نحن",
        login: "تسجيل الدخول",
        demo: "طلب عرض توضيحي",
      },
      hero: {
        title1: "وظف",
        title2: "المتميزين.",
        subtitle:
          "ارتق بتوظيفك باستخدام الذكاء الاصطناعي الذي يجد المرشحين المتميزين من خلال العلم والإنسانية. منصة ذكاء المواهب مع تخطيط المقابلات الذكي والفرز الآلي والجدولة ورؤى المواهب القابلة للتنفيذ.",
        cta1: "شاهد عرض توضيحي",
        cta2: "شاهد الفيديو",
      },
      features: {
        heading1: "وكلاء ذكيون",
        heading2: "يدعمون أذكى فرق المواهب.",
        define: {
          title: "حدد المتميزين",
          description:
            "حدد الحمض النووي لأفضل موظفيك لكل دور باستخدام الأشخاص المعتمدين + علم البيانات. اعمل مع وكيلنا لتحسين وصف وظيفتك وتحويله إلى نموذج كفاءة مرجح يصف الوصفة السرية لمرشح متميز.",
        },
        measure: {
          title: "قياس المتميزين",
          description:
            "قم ببناء رؤية 360 درجة لكل فرد. قم بقياس المهارات والكفاءات والخبرة من خلال مقابلة منظمة قائمة على الدردشة سريعة وشاملة ومحبوبة عالمياً. محرك التسجيل القوي لدينا يشرح منطقه.",
        },
        discover: {
          title: "اكتشف المتميزين",
          description:
            "مكن فرقك بالذكاء الذي يمكّن من اتخاذ قرارات التوظيف والتنقل المتميزة. اعمل مع مساعدنا لتحديد أفضل المرشحين تلقائياً واكتشاف المواهب غير المستغلة وبناء خطط الإدماج والتنقل المخصصة.",
        },
      },
      chat: {
        heading1: "تجربة الدردشة",
        heading2: "المحبوبة من قبل أكثر من 8,000,000 شخص",
        cta: "شاهدها في العمل",
      },
      trust: {
        heading: "منصة الذكاء الاصطناعي الأخلاقية الأصلية للتوظيف",
        badge1: "رواد في حوكمة الذكاء الاصطناعي",
        badge2: "مدعومة بالبحث العلمي",
        badge3: "الأمان والامتثال على مستوى المؤسسات",
      },
      benefits: {
        heading: "نتائج توظيف متميزة",
        timeReduction: "تقليل وقت التوظيف",
        hoursSaved: "ساعات أسبوعية محفوظة لكل مسؤول توظيف",
        turnoverReduction: "تقليل دوران الموظفين المبكر",
        satisfaction: "رضا المرشحين",
      },
      caseStudies: {
        heading: "موثوق به من قبل المؤسسات العالمية لتوظيف المتميزين",
      },
      integrations: {
        heading: "يتكامل GulfHire AI بسلاسة مع مجموعة التكنولوجيا الحالية الخاصة بك.",
      },
      cta: {
        heading: "ابدأ مع GulfHire AI اليوم",
        subtitle: "وظف المتميزين مع منصة ذكاء المواهب المدعومة بالذكاء الاصطناعي الأخلاقي",
        button: "تحدث إلى فريق المبيعات لدينا",
      },
    },
  },
} as const;

export function getTranslations(locale: Locale) {
  return translations[locale] || translations[defaultLocale];
}

export function t(locale: Locale, key: string): string {
  const keys = key.split('.');
  let value: any = translations[locale] || translations[defaultLocale];
  
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) {
      // Fallback to English if translation missing
      value = translations[defaultLocale];
      for (const k2 of keys) {
        value = value?.[k2];
      }
      break;
    }
  }
  
  return value || key;
}

