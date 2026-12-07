export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
export type AppView =
  | 'landing'
  | 'roadmap'
  | 'lesson'
  | 'track-mastery'
  | 'graduation'
  | 'playground'
  | 'lab'
  | 'dashboard';

export interface Translations {
  brand: string;
  tagline: string;
  philosophy: string;
  nav: {
    overview: string;
    roadmap: string;
    playground: string;
    lab: string;
    dashboard: string;
    startLearning: string;
    continueLearning: string;
  };
  theme: {
    light: string;
    dark: string;
    toggleLabel: string;
  };
  language: {
    label: string;
    switchTo: string;
    english: string;
    arabic: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    editorFileHtml: string;
    editorFileJs: string;
    editorFileReact: string;
    editorOutputLabel: string;
    editorRun: string;
  };
  pillars: {
    heading: string;
    subheading: string;
    items: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  tracksOverview: {
    heading: string;
    subheading: string;
    lessonsCount: string;
    exploreTrack: string;
  };
  roadmap: {
    title: string;
    subtitle: string;
    languagesSubtitle: string;
    chaptersCount: string;
    lessonsCount: string;
    backToLanguages: string;
    resumeTitle: string;
    resumeAction: string;
    chapterLabel: string;
    unlockLanguageHint: string;
    filterAll: string;
    progressLabel: string;
    completedOf: string;
    statusCompleted: string;
    statusInProgress: string;
    statusNotStarted: string;
    statusLocked: string;
    lockedBtn: string;
    unlockHint: string;
    openLanguage: string;
    openLesson: string;
    reviewLesson: string;
    minutes: string;
    quizScore: string;
    reviewCheckpoint: string;
    graduationProjectLabel: string;
    graduationUnlockHint: string;
    graduationOpenBtn: string;
    graduationReviewBtn: string;
    graduationReadyLabel: string;
    graduationCoversLabel: string;
    graduationCompletedLabel: string;
    finalePipelineLabel: string;
    videoGateLabel: string;
    videoReadyLabel: string;
    videoCompletedLabel: string;
    videoUnlockHint: string;
    videoOpenBtn: string;
    videoReviewBtn: string;
    examGateLabel: string;
    examReadyLabel: string;
    examCompletedLabel: string;
    examUnlockHint: string;
    examOpenBtn: string;
    examReviewBtn: string;
  };
  lesson: {
    backToRoadmap: string;
    backToChapters: string;
    tagsTaughtLabel: string;
    syntaxLabel: string;
    attributesLabel: string;
    exampleLabel: string;
    tabLearn: string;
    tabPractice: string;
    tabAssessment: string;
    copyCode: string;
    copied: string;
    tryInPlayground: string;
    markComplete: string;
    completed: string;
    previousLesson: string;
    nextLesson: string;
    challengeTitle: string;
    openInPlayground: string;
    assessmentTitle: string;
    assessmentSubtitle: string;
    submitQuiz: string;
    retakeQuiz: string;
    scoreResult: string;
    passedMessage: string;
    tryAgainMessage: string;
    correctLabel: string;
    incorrectLabel: string;
    explanationLabel: string;
    writtenExplanationHeading: string;
    overviewHeading: string;
    howItWorksHeading: string;
    keyTakeawaysHeading: string;
    commonMistakeHeading: string;
    visualGuideHeading: string;
    tagAnatomyHeading: string;
    openingTagLabel: string;
    attributeLabel: string;
    contentLabel: string;
    closingTagLabel: string;
    voidTagNote: string;
    anatomySelectorLabel: string;
    anatomyPropertyLabel: string;
    anatomyValueLabel: string;
    anatomyClauseLabel: string;
    anatomyTargetLabel: string;
    listenArabicTitle: string;
    listenArabicSubtitle: string;
    listenBtnAr: string;
    listenBtnEn: string;
    pauseBtn: string;
    resumeBtn: string;
    stopBtn: string;
    loadingVoice: string;
    playingVoice: string;
    pausedVoice: string;
    speedLabel: string;
    voiceEngineGemini: string;
    voiceEngineBrowser: string;
    voiceUnavailable: string;
    finishReadingBtn: string;
    readingDoneLabel: string;
    exerciseLockedTitle: string;
    exerciseLockedDesc: string;
    goToLessonBtn: string;
    assessmentLockedTitle: string;
    assessmentLockedDesc: string;
    goToExerciseBtn: string;
    completeStepsFirst: string;
    exerciseEditorTab: string;
    exerciseWebPreviewTab: string;
    exerciseSplitTab: string;
    verifyTaskBtn: string;
    resetStarterBtn: string;
    browserTabLabel: string;
    untitledPage: string;
    taskPassedTitle: string;
    taskFailedTitle: string;
    proceedToAssessmentBtn: string;
    requirementsTitle: string;
    refreshPreviewBtn: string;
    assessmentPartAMcq: string;
    assessmentPartBCode: string;
    assessmentProgressLabel: string;
    checkCodeBtn: string;
    codePassedLabel: string;
    codeNotPassedLabel: string;
    codeUncheckedLabel: string;
    mixedVisualDiagramLabel: string;
    mixedVisualConceptLabel: string;
    submitAssessmentNote: string;
    visualModeShowcase: string;
    visualMode3D: string;
    visual3DExplode: string;
    visual3DReset: string;
    visual3DFlow: string;
    visual3DClickHint: string;
    visual3DOverviewPart: string;
    tokenMintedToast: string;
    reviewCheckpointLabel: string;
    reviewingPairHeading: string;
    task1TabLabel: string;
    task2TabLabel: string;
    taskIsolatedBadge: string;
    taskIntegratedBadge: string;
    nextTaskBtn: string;
    dualTasksProgressHint: string;
    exercisePassedBothLabel: string;
  };
  simulator: {
    title: string;
    simulateBtn: string;
    hideBtn: string;
    editCodeTab: string;
    previewTab: string;
    splitTab: string;
    runBtn: string;
    resetBtn: string;
    consoleTitle: string;
    clearConsole: string;
    headInfoLabel: string;
    interactiveLabel: string;
  };
    playground: {
      title: string;
      subtitle: string;
      templatesLabel: string;
      runCode: string;
      resetCode: string;
      saveCode: string;
      saved: string;
      tabHtml: string;
      tabCss: string;
      tabJs: string;
      previewTitle: string;
      consoleTitle: string;
      clearConsole: string;
      consoleEmpty: string;
      loadReachedLessonBtn: string;
      reachedContextPrefix: string;
      templates: {
        id: string;
        name: string;
      }[];
    };
    dashboard: {
    title: string;
    subtitle: string;
    overallProgress: string;
    lessonsCompleted: string;
    averageScore: string;
    currentTrack: string;
    nextUpTitle: string;
    continueBtn: string;
    allCompletedTitle: string;
    allCompletedDesc: string;
    trackBreakdown: string;
    settingsTitle: string;
    settingsDesc: string;
    appearanceLabel: string;
    languageLabel: string;
    resetProgressLabel: string;
    resetProgressBtn: string;
    resetConfirmText: string;
    cancelBtn: string;
    confirmResetBtn: string;
    tokensEarnedKpi: string;
    tokensSectionTitle: string;
    tokensSectionDesc: string;
    filterAll: string;
    filterEarned: string;
    filterLocked: string;
    trackAll: string;
    tokenMintedLabel: string;
    tokenLockedLabel: string;
    earnedOnLabel: string;
    unlockRequirementLabel: string;
    reviewLessonBtn: string;
    openLessonBtn: string;
    lockedPrevHint: string;
    emptyEarnedTitle: string;
    emptyEarnedDesc: string;
    startFirstLessonBtn: string;
    tokenCodeLabel: string;
    tokenTrackLabel: string;
    tokenConceptLabel: string;
    dailyStreakLabel: string;
    streakDaySingular: string;
    streakDayPlural: string;
    streakTodayDone: string;
    streakKeepGoing: string;
    streakStartHint: string;
    longestStreakLabel: string;
    activeDaysLabel: string;
    last7DaysLabel: string;
    todayShortLabel: string;
    milestonesSectionTitle: string;
    milestonesSectionDesc: string;
    milestoneAll: string;
    milestoneUnlocked: string;
    milestoneInProgress: string;
    milestoneCatAll: string;
    milestoneCatChapter: string;
    milestoneCatTrack: string;
    milestoneCatSeries: string;
    milestoneCatStreak: string;
    milestoneEarnedLabel: string;
    milestoneLockedLabel: string;
    milestoneProgressLabel: string;
    tierBronze: string;
    tierSilver: string;
    tierGold: string;
    tierApex: string;
    milestoneEmptyTitle: string;
    milestoneEmptyDesc: string;
    milestoneJumpBtn: string;
  };
  graduation: {
    kicker: string;
    backToChapters: string;
    coversChaptersLabel: string;
    rubricTitle: string;
    rubricSubtitle: string;
    verifyProjectBtn: string;
    resetStarterBtn: string;
    openInPlaygroundBtn: string;
    passedTitle: string;
    passedDesc: string;
    failedTitle: string;
    failedDesc: string;
    nextTrackBtn: string;
    allTracksGraduatedBtn: string;
    statusPassed: string;
    statusNeedsWork: string;
    statusPending: string;
    hintPrefix: string;
    chapterPrefix: string;
  };
  lab: {
    kicker: string;
    title: string;
    subtitle: string;
    tabBugHunt: string;
    tabProjects: string;
    tabVisualizers: string;
    tabFlashcards: string;
    difficultyBeginner: string;
    difficultyIntermediate: string;
    difficultyAdvanced: string;
    solvedLabel: string;
    verifySolutionBtn: string;
    allChecksPassed: string;
    checksRemaining: string;
    bugHuntSubtitle: string;
    projectsSubtitle: string;
    visualizersSubtitle: string;
    flashcardsSubtitle: string;
    syncedContextLabel: string;
    reachedChapterPrefix: string;
    currentLessonPrefix: string;
    scopeChapterBtn: string;
    scopeSyncedBtn: string;
    scopeAllBtn: string;
    resumeLessonBtn: string;
    reviewRelatedLessonBtn: string;
    fitExactLessonBadge: string;
    fitCurrentChapterBadge: string;
    fitReadyBadge: string;
    fitAheadBadgePrefix: string;
    recommendedNextLabel: string;
    hiddenUpcomingNotice: string;
    showAllChallengesBtn: string;
    focusChapterLabel: string;
    reachedFrontierBtn: string;
    lastOpenedBtn: string;
    chapterProgressLabel: string;
    lessonConceptsLabel: string;
    openLessonExerciseBtn: string;
    drillInPlaygroundBtn: string;
    lessonLockedHint: string;
    chapterEmptyFallbackNotice: string;
  };
  coach: {
    title: string;
    subtitle: string;
    revealNextBtn: string;
    resetBtn: string;
    hintsShownLabel: string;
    emptyPrompt: string;
  };
  inspector: {
    viewportLabel: string;
    mobileLabel: string;
    tabletLabel: string;
    desktopLabel: string;
    customWidthLabel: string;
    a11yTitle: string;
    a11yScoreLabel: string;
    errorsLabel: string;
    warningsLabel: string;
    passedLabel: string;
    noIssuesLabel: string;
    togglePanelBtn: string;
  };
  devtools: {
    title: string;
    tabConsole: string;
    tabDom: string;
    tabStorage: string;
    tabNetwork: string;
    filterAll: string;
    filterLog: string;
    filterWarn: string;
    filterError: string;
    latencyLabel: string;
    failureLabel: string;
    modeNormal: string;
    mode404: string;
    mode500: string;
    modeOffline: string;
    testFetchBtn: string;
    clearLogsBtn: string;
    clearStorageBtn: string;
    storageEmpty: string;
    networkEmpty: string;
    domNodesLabel: string;
    domInteractiveLabel: string;
  };
  paths: {
    sectionTitle: string;
    sectionSubtitle: string;
    activePathLabel: string;
    recommendedPracticeLabel: string;
    matchesPathBadge: string;
    openBugHuntBtn: string;
    openProjectBtn: string;
    openVisualizerBtn: string;
    openFlashcardsBtn: string;
  };
  flashcards: {
    dueQueueLabel: string;
    masteredLabel: string;
    totalCardsLabel: string;
    categoryAll: string;
    dueOnlyBtn: string;
    showAnswerBtn: string;
    hideAnswerBtn: string;
    rateAgain: string;
    rateHard: string;
    rateGood: string;
    rateEasy: string;
    takeawayLabel: string;
    allCaughtUpTitle: string;
    allCaughtUpDesc: string;
    reviewAllBtn: string;
    resetScheduleBtn: string;
    shortcutHint: string;
    reachedTopicsOnlyBtn: string;
    fullDeckBtn: string;
    showingReachedNotice: string;
    reactCategory: string;
  };
  visualizers: {
    boxModelTab: string;
    eventLoopTab: string;
    httpTab: string;
    boxSizingLabel: string;
    specificityHeading: string;
    selectorALabel: string;
    selectorBLabel: string;
    winnerLabel: string;
    tieLabel: string;
    callStackLabel: string;
    webApisLabel: string;
    microtasksLabel: string;
    taskQueueLabel: string;
    consoleOutputLabel: string;
    stepBtn: string;
    playBtn: string;
    pauseBtn: string;
    resetBtn: string;
    sendRequestBtn: string;
    whyNowLabel: string;
  };
  trackMastery: {
    kicker: string;
    backToChapters: string;
    stepVideoLabel: string;
    stepProjectLabel: string;
    stepExamLabel: string;
    videoLanguageLabel: string;
    videoLangEn: string;
    videoLangAr: string;
    durationAtLeast3h: string;
    creatorLabel: string;
    inSiteOnlyBadge: string;
    antiSkipBadge: string;
    watchedProgressLabel: string;
    frontierLabel: string;
    remainingLabel: string;
    playBtn: string;
    pauseBtn: string;
    rewind10Btn: string;
    speedLabel: string;
    muteBtn: string;
    unmuteBtn: string;
    fullscreenBtn: string;
    antiSkipWarningForward: string;
    antiSkipWarningSpeed: string;
    playerLoading: string;
    playerErrorTitle: string;
    playerErrorDesc: string;
    reloadPlayerBtn: string;
    videoCompletedTitle: string;
    videoCompletedDesc: string;
    proceedToProjectBtn: string;
    proceedToExamBtn: string;
    trackRecapHeading: string;
    vsCodeGuideHeading: string;
    vsCodeStepsTitle: string;
    vsCodeExtensionsTitle: string;
    vsCodeShortcutsTitle: string;
    examLockedTitle: string;
    examLockedDesc: string;
    goToVideoBtn: string;
    examTitle: string;
    examSubtitle: string;
    examNavigatorTitle: string;
    answeredCountLabel: string;
    passRequirementLabel: string;
    difficultyApplied: string;
    difficultyDebug: string;
    difficultySynthesis: string;
    filterAllQuestions: string;
    filterUnanswered: string;
    filterIncorrect: string;
    submitExamBtn: string;
    retakeExamBtn: string;
    submitExamHint: string;
    examPassedTitle: string;
    examPassedDesc: string;
    examFailedTitle: string;
    examFailedDesc: string;
    scoreBreakdownLabel: string;
    nextTrackBtn: string;
    allTracksCompletedBtn: string;
  };
  auth: {
    signInBtn: string;
    accountBtn: string;
    signOutBtn: string;
    guestNote: string;
    modalTitleSignIn: string;
    modalSubtitle: string;
    googleBtn: string;
    syncStatusLabel: string;
    syncSynced: string;
    syncSyncing: string;
    syncGuest: string;
    syncUnverified: string;
    syncError: string;
    verifyTitle: string;
    verifyDesc: string;
    refreshVerifyBtn: string;
    cloudSectionTitle: string;
    cloudSectionDesc: string;
    syncNowBtn: string;
    openOwnerVaultBtn: string;
  };
  ownerVault: {
    title: string;
    subtitle: string;
    badgeSecret: string;
    openConsoleBtn: string;
    refreshBtn: string;
    exportJsonBtn: string;
    exportCsvBtn: string;
    searchPlaceholder: string;
    totalUsersLabel: string;
    totalCompletedLessonsLabel: string;
    totalExamsPassedLabel: string;
    totalTokensLabel: string;
    loadingText: string;
    emptyText: string;
    lastActiveLabel: string;
    lessonsLabel: string;
    videosLabel: string;
    projectsLabel: string;
    examsLabel: string;
    tokensLabel: string;
    achievementsLabel: string;
    draftsHeading: string;
    noDraftsText: string;
    playgroundHeading: string;
    selectLearnerHint: string;
    roleOwnerBadge: string;
    roleLearnerLabel: string;
    sheetLearners: string;
    sheetExamMatrix: string;
    formulaLabel: string;
    rowsShownLabel: string;
    colName: string;
    colEmail: string;
    colRole: string;
    colLang: string;
    colTheme: string;
    colBestExam: string;
    colQuizAvg: string;
    colPlayground: string;
    colUid: string;
    colSecretKey: string;
    colCoursesGot: string;
    coursesEarnedTotalLabel: string;
    secretKeyReveal: string;
    secretKeyMask: string;
    secretKeyOnlyYouNote: string;
    rotateKeyBtn: string;
    copyKeyBtn: string;
    copiedKeyBtn: string;
    closeFullBtn: string;
    noCoursesYet: string;
    earnedBadge: string;
    inProgressLabel: string;
    trackProgressHeading: string;
    inspectorShow: string;
    inspectorHide: string;
    copyCellBtn: string;
  };
  footer: {
    copyright: string;
    builtFor: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    brand: 'CodePath',
    tagline: 'From Zero to Developer.',
    philosophy: 'Learn. Practice. Build. Deploy.',
    nav: {
      overview: 'Overview',
      roadmap: 'Roadmap',
      playground: 'Playground',
      lab: 'Practice Lab',
      dashboard: 'Dashboard',
      startLearning: 'Start Learning',
      continueLearning: 'Continue',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      toggleLabel: 'Switch theme',
    },
    language: {
      label: 'Language',
      switchTo: 'العربية',
      english: 'English',
      arabic: 'العربية',
    },
    hero: {
      kicker: 'Structured Web Development Curriculum',
      headline: 'From Zero to Developer.',
      subheadline:
        'A disciplined, step-by-step path for complete beginners. Understand how the web works, write real code in the browser, pass practical assessments, and ship full-stack applications.',
      primaryCta: 'Start the Curriculum',
      secondaryCta: 'Explore Roadmap',
      editorFileHtml: 'index.html',
      editorFileJs: 'app.js',
      editorFileReact: 'App.tsx',
      editorOutputLabel: 'Live Output',
      editorRun: 'Run',
    },
    pillars: {
      heading: 'How CodePath Works',
      subheading: 'Four deliberate stages designed to turn absolute beginners into confident engineers.',
      items: [
        {
          index: '01',
          title: 'Learn',
          description:
            'Clear, jargon-free explanations written in both English and Arabic. Every concept starts from first principles.',
        },
        {
          index: '02',
          title: 'Practice',
          description:
            'Write HTML, CSS, JavaScript, React, TypeScript, Express APIs, and SQL directly in interactive simulators and dual exercises with instant preview and console output.',
        },
        {
          index: '03',
          title: 'Build',
          description:
            'Apply each lesson to real components, interactive interfaces, and client-server data flows.',
        },
        {
          index: '04',
          title: 'Deploy',
          description:
            'Understand HTTP, databases, and production deployment so your applications run reliably for real users.',
        },
      ],
    },
    tracksOverview: {
      heading: 'Five Progressive Tracks',
      subheading: 'Start with zero programming knowledge and progress systematically to full-stack architecture.',
      lessonsCount: 'lessons',
      exploreTrack: 'View Track',
    },
    roadmap: {
      title: 'Learning Roadmap',
      subtitle: 'Select a language to view its chapters and continue from where you stopped.',
      languagesSubtitle: 'Choose a language to open its structured chapters.',
      chaptersCount: 'Chapters',
      lessonsCount: 'Lessons',
      backToLanguages: 'All Languages',
      resumeTitle: 'Current Chapter',
      resumeAction: 'Continue Chapter',
      chapterLabel: 'Chapter',
      unlockLanguageHint: 'Finish all lessons, the full-track video, graduation project, and 30-question mastery exam of the previous language to unlock',
      filterAll: 'All Tracks',
      progressLabel: 'Overall Completion',
      completedOf: 'of',
      statusCompleted: 'Completed',
      statusInProgress: 'Next Up',
      statusNotStarted: 'Not Started',
      statusLocked: 'Locked',
      lockedBtn: 'Locked',
      unlockHint: 'Complete the previous lesson to unlock',
      openLanguage: 'Open Chapters',
      openLesson: 'Start Lesson',
      reviewLesson: 'Review',
      minutes: 'min',
      quizScore: 'Assessment',
      reviewCheckpoint: 'Review Lesson',
      graduationProjectLabel: 'Graduation Project',
      graduationUnlockHint: 'Complete all chapters and finish watching the full-track VS Code video without skipping to unlock the Graduation Project',
      graduationOpenBtn: 'Start Graduation Project',
      graduationReviewBtn: 'Review Graduation Project',
      graduationReadyLabel: 'Ready for Graduation',
      graduationCoversLabel: 'Covers all chapters',
      graduationCompletedLabel: 'Graduated',
      finalePipelineLabel: 'End-of-Track Mastery Finale',
      videoGateLabel: 'Full-Track + VS Code Master Video (3h+)',
      videoReadyLabel: 'Ready to Watch',
      videoCompletedLabel: 'Watched & Verified',
      videoUnlockHint: 'Complete all chapters in this track to unlock the required 3+ hour video',
      videoOpenBtn: 'Watch Full Video',
      videoReviewBtn: 'Review Video & VS Code Guide',
      examGateLabel: '30-Question Deep Mastery Exam',
      examReadyLabel: 'Ready for Exam',
      examCompletedLabel: 'Passed',
      examUnlockHint: 'Watch the full-track video end-to-end without skipping to unlock this 30-question exam',
      examOpenBtn: 'Start 30-Q Exam',
      examReviewBtn: 'Review 30-Q Exam',
    },
    lesson: {
      backToRoadmap: 'Back to Roadmap',
      backToChapters: 'Back to Chapters',
      tagsTaughtLabel: 'Concepts & Syntax',
      syntaxLabel: 'Syntax',
      attributesLabel: 'Details & Rules',
      exampleLabel: 'Live Code Example',
      tabLearn: 'Lesson',
      tabPractice: 'Exercise',
      tabAssessment: 'Assessment',
      copyCode: 'Copy',
      copied: 'Copied',
      tryInPlayground: 'Open in Playground',
      markComplete: 'Mark as Complete',
      completed: 'Completed',
      previousLesson: 'Previous',
      nextLesson: 'Next Lesson',
      challengeTitle: 'Hands-On Exercise',
      openInPlayground: 'Open Exercise in Playground',
      assessmentTitle: '10-Question Mastery Assessment',
      assessmentSubtitle: 'Complete 5 multiple-choice questions and 5 live coding tasks. Score 70% or higher (7/10) to pass.',
      submitQuiz: 'Submit Assessment',
      retakeQuiz: 'Retake Assessment',
      scoreResult: 'Your Score',
      passedMessage: 'Well done. This lesson has been marked as complete.',
      tryAgainMessage: 'Review the explanations below and try again to master this topic.',
      correctLabel: 'Correct',
      incorrectLabel: 'Incorrect',
      explanationLabel: 'Explanation',
      writtenExplanationHeading: 'Lesson Explanation',
      overviewHeading: 'What It Is & Why It Matters',
      howItWorksHeading: 'How It Works Under the Hood',
      keyTakeawaysHeading: 'Key Takeaways',
      commonMistakeHeading: 'Common Mistake to Avoid',
      visualGuideHeading: 'Visual Architecture & Syntax Anatomy',
      tagAnatomyHeading: 'Syntax Structure Breakdown',
      openingTagLabel: 'Opening Tag',
      attributeLabel: 'Attribute',
      contentLabel: 'Inner Content',
      closingTagLabel: 'Closing Tag',
      voidTagNote: 'Void element — self-contained with no closing tag',
      anatomySelectorLabel: 'Selector / Subject',
      anatomyPropertyLabel: 'Rule / Config',
      anatomyValueLabel: 'Value / Expression',
      anatomyClauseLabel: 'Statement / Clause',
      anatomyTargetLabel: 'Target / Table / Hook',
      listenArabicTitle: 'Listen to Explanation',
      listenArabicSubtitle: 'Hear the full lesson explanation read aloud clearly in Arabic or English.',
      listenBtnAr: 'Listen in Arabic',
      listenBtnEn: 'Listen in English',
      pauseBtn: 'Pause',
      resumeBtn: 'Resume',
      stopBtn: 'Stop',
      loadingVoice: 'Preparing audio...',
      playingVoice: 'Reading aloud...',
      pausedVoice: 'Paused',
      speedLabel: 'Speed',
      voiceEngineGemini: 'HD Studio Voice',
      voiceEngineBrowser: 'Device Voice',
      voiceUnavailable: 'Speech playback is not available in this browser.',
      finishReadingBtn: 'I Finished Reading — Unlock Exercise',
      readingDoneLabel: 'Reading Completed — Open Exercise',
      exerciseLockedTitle: 'Exercise Locked Until Lesson Reading Is Complete',
      exerciseLockedDesc: 'Read through the explanation, diagrams, and examples in the Lesson tab, then confirm completion to unlock the hands-on Exercise.',
      goToLessonBtn: 'Return to Lesson',
      assessmentLockedTitle: 'Assessment Locked Until Exercise Task Passes',
      assessmentLockedDesc: 'Complete and verify the practical coding task in the Exercise tab before taking the Assessment.',
      goToExerciseBtn: 'Go to Exercise',
      completeStepsFirst: 'Complete Exercise & Assessment',
      exerciseEditorTab: 'Code Editor',
      exerciseWebPreviewTab: 'Web Preview',
      exerciseSplitTab: 'Split View',
      verifyTaskBtn: 'Run & Verify Task',
      resetStarterBtn: 'Reset Starter',
      browserTabLabel: 'Browser Tab',
      untitledPage: 'Untitled Page',
      taskPassedTitle: 'Exercise Task Passed',
      taskFailedTitle: 'Task Requirements Not Met Yet',
      proceedToAssessmentBtn: 'Continue to Assessment',
      requirementsTitle: 'Task Verification',
      refreshPreviewBtn: 'Refresh Preview',
      assessmentPartAMcq: 'Part A · Multiple-Choice Questions (5)',
      assessmentPartBCode: 'Part B · Real Coding Questions (5)',
      assessmentProgressLabel: 'Progress',
      checkCodeBtn: 'Check Code',
      codePassedLabel: 'Code Passed',
      codeNotPassedLabel: 'Needs Fix',
      codeUncheckedLabel: 'Not Checked Yet',
      mixedVisualDiagramLabel: 'Technical Diagram',
      mixedVisualConceptLabel: 'Concept Illustration',
      submitAssessmentNote: 'Answer all 5 multiple-choice questions and check all 5 coding questions to submit.',
      visualModeShowcase: 'Concept & Diagram',
      visualMode3D: 'Interactive 3D Model',
      visual3DExplode: 'Explode Layers',
      visual3DReset: 'Reset View',
      visual3DFlow: 'Animate Flow',
      visual3DClickHint: 'Drag to orbit · Scroll to zoom · Click any 3D layer to inspect',
      visual3DOverviewPart: 'Overview',
      tokenMintedToast: 'Digital Token Minted',
      reviewCheckpointLabel: 'Review Checkpoint',
      reviewingPairHeading: 'Consolidating the Previous 2 Lessons',
      task1TabLabel: 'Task 01 · New Language Only',
      task2TabLabel: 'Task 02 · Cross-Track Integration',
      taskIsolatedBadge: 'Focused Practice',
      taskIntegratedBadge: 'Multi-Language Integration',
      nextTaskBtn: 'Continue to Task 02',
      dualTasksProgressHint: 'Pass both Task 01 and Task 02 to unlock the 10-question Assessment.',
      exercisePassedBothLabel: 'Both Tasks Passed',
    },
    simulator: {
      title: 'Web Simulator',
      simulateBtn: 'Simulate Code',
      hideBtn: 'Hide Simulator',
      editCodeTab: 'Edit & Simulate',
      previewTab: 'Web Output',
      splitTab: 'Split View',
      runBtn: 'Run',
      resetBtn: 'Reset',
      consoleTitle: 'Console',
      clearConsole: 'Clear',
      headInfoLabel: 'Document Metadata',
      interactiveLabel: 'Interactive Preview',
    },
    playground: {
      title: 'Coding Playground',
      subtitle: 'Write, test, and experiment with HTML, CSS, and JavaScript in real time.',
      templatesLabel: 'Starter Templates',
      runCode: 'Run',
      resetCode: 'Reset',
      saveCode: 'Save',
      saved: 'Saved',
      tabHtml: 'index.html',
      tabCss: 'styles.css',
      tabJs: 'script.js',
      previewTitle: 'Browser Preview',
      consoleTitle: 'Console',
      clearConsole: 'Clear',
      consoleEmpty: 'Console output will appear here when your JavaScript runs.',
      loadReachedLessonBtn: 'Load Reached Lesson Starter',
      reachedContextPrefix: 'Synced to',
      templates: [
        { id: 'card', name: 'HTML Profile Card' },
        { id: 'layout', name: 'CSS Grid Layout' },
        { id: 'counter', name: 'JS Counter App' },
        { id: 'api', name: 'Async Data Fetch' },
      ],
    },
    dashboard: {
      title: 'Student Dashboard',
      subtitle: 'Track your progress across the curriculum and manage your learning preferences.',
      overallProgress: 'Curriculum Progress',
      lessonsCompleted: 'Lessons Completed',
      averageScore: 'Average Assessment',
      currentTrack: 'Active Track',
      nextUpTitle: 'Recommended Next Lesson',
      continueBtn: 'Continue Lesson',
      allCompletedTitle: 'Curriculum Completed',
      allCompletedDesc: 'You have completed every lesson in the CodePath full-stack curriculum.',
      trackBreakdown: 'Progress by Track',
      settingsTitle: 'Preferences',
      settingsDesc: 'Changes apply immediately and preserve all of your learning progress.',
      appearanceLabel: 'Appearance',
      languageLabel: 'Interface & Curriculum Language',
      resetProgressLabel: 'Learning Progress',
      resetProgressBtn: 'Reset Progress',
      resetConfirmText: 'This will clear all completed lessons and quiz scores. Continue?',
      cancelBtn: 'Cancel',
      confirmResetBtn: 'Confirm Reset',
      tokensEarnedKpi: 'Digital Tokens',
      tokensSectionTitle: 'Digital Token Vault',
      tokensSectionDesc: 'Every completed lesson mints a unique digital token. Earned tokens float actively in your collection.',
      filterAll: 'All',
      filterEarned: 'Earned',
      filterLocked: 'Locked',
      trackAll: 'All Tracks',
      tokenMintedLabel: 'Token Minted',
      tokenLockedLabel: 'Locked',
      earnedOnLabel: 'Minted on',
      unlockRequirementLabel: 'Complete this lesson and pass its assessment to mint this token.',
      reviewLessonBtn: 'Review Lesson',
      openLessonBtn: 'Start Lesson',
      lockedPrevHint: 'Complete earlier lessons first to unlock',
      emptyEarnedTitle: 'No Digital Tokens Minted Yet',
      emptyEarnedDesc: 'Complete your first lesson to mint token CP-01 and see it float in your collection.',
      startFirstLessonBtn: 'Open Lesson 01',
      tokenCodeLabel: 'Token ID',
      tokenTrackLabel: 'Track',
      tokenConceptLabel: 'Concept',
      dailyStreakLabel: 'Daily Streak',
      streakDaySingular: 'day',
      streakDayPlural: 'days',
      streakTodayDone: 'Today completed',
      streakKeepGoing: 'Complete a lesson today to extend your streak',
      streakStartHint: 'Complete a lesson today to start day 1',
      longestStreakLabel: 'Best streak',
      activeDaysLabel: 'Active days',
      last7DaysLabel: 'Last 7 days',
      todayShortLabel: 'Today',
      milestonesSectionTitle: 'Milestone Achievements',
      milestonesSectionDesc:
        'Unlock architectural crest badges by finishing modules, 2-lesson review series, track completions, and daily streaks.',
      milestoneAll: 'All',
      milestoneUnlocked: 'Unlocked',
      milestoneInProgress: 'Locked',
      milestoneCatAll: 'All Categories',
      milestoneCatChapter: 'Modules',
      milestoneCatTrack: 'Tracks',
      milestoneCatSeries: 'Series',
      milestoneCatStreak: 'Streaks',
      milestoneEarnedLabel: 'Unlocked',
      milestoneLockedLabel: 'Locked',
      milestoneProgressLabel: 'Progress',
      tierBronze: 'Bronze',
      tierSilver: 'Silver',
      tierGold: 'Gold',
      tierApex: 'Apex',
      milestoneEmptyTitle: 'No Milestone Badges Match This Filter',
      milestoneEmptyDesc:
        'Keep completing modules, 2-lesson review checkpoints, and daily streaks to unlock crests here.',
      milestoneJumpBtn: 'Open Related Track',
    },
    graduation: {
      kicker: 'Track Graduation Project',
      backToChapters: 'Back to Chapters',
      coversChaptersLabel: 'Chapters Covered',
      rubricTitle: 'Chapter-by-Chapter Capstone Rubric',
      rubricSubtitle: 'Implement every requirement below to combine everything you learned across all chapters of this language.',
      verifyProjectBtn: 'Run & Verify Graduation Project',
      resetStarterBtn: 'Reset Project Starter',
      openInPlaygroundBtn: 'Open in Playground',
      passedTitle: 'Graduation Project Completed',
      passedDesc: 'All chapter milestones verified. You have mastered this language track and unlocked the next stage.',
      failedTitle: 'Some Chapter Requirements Are Still Missing',
      failedDesc: 'Review the incomplete chapter rows below, update your code, and click Verify again.',
      nextTrackBtn: 'Continue to Next Language',
      allTracksGraduatedBtn: 'View Certificates on Dashboard',
      statusPassed: 'Verified',
      statusNeedsWork: 'Missing',
      statusPending: 'Pending',
      hintPrefix: 'Hint',
      chapterPrefix: 'Ch',
    },
    lab: {
      kicker: 'Interactive Engineering Studio',
      title: 'Practice Lab',
      subtitle: 'Debug intentional flaws, build blank-canvas mini projects, inspect internals step-by-step, and lock in retention with spaced repetition.',
      tabBugHunt: 'Bug Hunt',
      tabProjects: 'Mini Projects',
      tabVisualizers: 'Under the Hood',
      tabFlashcards: 'Flashcards',
      difficultyBeginner: 'Beginner',
      difficultyIntermediate: 'Intermediate',
      difficultyAdvanced: 'Advanced',
      solvedLabel: 'Completed',
      verifySolutionBtn: 'Run & Verify',
      allChecksPassed: 'All verification checks passed.',
      checksRemaining: 'Some acceptance checks still need work.',
      bugHuntSubtitle: 'Diagnose realistic HTML, CSS, async JS, and accessibility bugs inside a sandboxed preview with DevTools.',
      projectsSubtitle: 'Build real-world components from minimal starters and verify every acceptance criterion.',
      visualizersSubtitle: 'Step through the CSS Box Model, Specificity, JS Event Loop, and HTTP Request/Response lifecycle.',
      flashcardsSubtitle: 'Review core concepts on spaced intervals (Again / Hard / Good / Easy) tailored to your reached chapters.',
      syncedContextLabel: 'Synced to Reached Progress',
      reachedChapterPrefix: 'Ch',
      currentLessonPrefix: 'Focused Lesson',
      scopeChapterBtn: 'This Chapter',
      scopeSyncedBtn: 'My Level',
      scopeAllBtn: 'All',
      resumeLessonBtn: 'Open Lesson',
      reviewRelatedLessonBtn: 'Review Related Lesson',
      fitExactLessonBadge: 'Matches Lesson',
      fitCurrentChapterBadge: 'This Chapter',
      fitReadyBadge: 'Unlocked',
      fitAheadBadgePrefix: 'Unlocks at',
      recommendedNextLabel: 'Best for this chapter',
      hiddenUpcomingNotice: 'upcoming challenges from later chapters hidden in this filter.',
      showAllChallengesBtn: 'Show All Challenges',
      focusChapterLabel: 'Practice Chapter',
      reachedFrontierBtn: 'Reached Frontier',
      lastOpenedBtn: 'Last Opened',
      chapterProgressLabel: 'Chapter Progress',
      lessonConceptsLabel: 'Key Lesson Concepts (Click to inspect & drill)',
      openLessonExerciseBtn: 'Open Exercise',
      drillInPlaygroundBtn: 'Drill in Playground',
      lessonLockedHint: 'Complete earlier lessons to unlock',
      chapterEmptyFallbackNotice: 'Showing closest unlocked challenges in your track alongside this chapter.',
    },
    coach: {
      title: 'Progressive Code Coach',
      subtitle: 'Tiered hints guide you without spoiling the solution.',
      revealNextBtn: 'Reveal Next Hint',
      resetBtn: 'Hide Hints',
      hintsShownLabel: 'Hints revealed',
      emptyPrompt: 'Click Reveal Next Hint whenever you feel stuck—start with Tier 1.',
    },
    inspector: {
      viewportLabel: 'Viewport',
      mobileLabel: 'Mobile',
      tabletLabel: 'Tablet',
      desktopLabel: 'Desktop',
      customWidthLabel: 'Width',
      a11yTitle: 'A11y Audit',
      a11yScoreLabel: 'Score',
      errorsLabel: 'Errors',
      warningsLabel: 'Warnings',
      passedLabel: 'Passed',
      noIssuesLabel: 'No accessibility issues detected in current HTML/CSS.',
      togglePanelBtn: 'A11y Inspector',
    },
    devtools: {
      title: 'Simulated DevTools',
      tabConsole: 'Console',
      tabDom: 'DOM & State',
      tabStorage: 'Storage',
      tabNetwork: 'Network & Throttle',
      filterAll: 'All',
      filterLog: 'Log',
      filterWarn: 'Warn',
      filterError: 'Error',
      latencyLabel: 'Network Profile',
      failureLabel: 'Simulate Failure',
      modeNormal: 'Normal (200 OK)',
      mode404: '404 Not Found',
      mode500: '500 Server Error',
      modeOffline: 'Offline / Network Error',
      testFetchBtn: 'Test /api/courses',
      clearLogsBtn: 'Clear',
      clearStorageBtn: 'Clear localStorage',
      storageEmpty: 'No keys stored in virtual localStorage yet.',
      networkEmpty: 'Trigger fetch() in your code or click Test /api/courses to inspect requests.',
      domNodesLabel: 'DOM Nodes',
      domInteractiveLabel: 'Interactive',
    },
    paths: {
      sectionTitle: 'Goal-Based Learning Paths',
      sectionSubtitle: 'Pick a goal to filter chapters and jump directly to matching challenges, visualizers, and flashcard decks.',
      activePathLabel: 'Active Goal',
      recommendedPracticeLabel: 'Recommended Practice for This Goal',
      matchesPathBadge: 'Goal Match',
      openBugHuntBtn: 'Open Bug Hunt',
      openProjectBtn: 'Open Mini Project',
      openVisualizerBtn: 'Open Visualizer',
      openFlashcardsBtn: 'Practice Flashcards',
    },
    flashcards: {
      dueQueueLabel: 'Due Now',
      masteredLabel: 'Reviewed',
      totalCardsLabel: 'Total Deck',
      categoryAll: 'All Topics',
      dueOnlyBtn: 'Due Queue Only',
      showAnswerBtn: 'Show Answer',
      hideAnswerBtn: 'Hide Answer',
      rateAgain: 'Again',
      rateHard: 'Hard',
      rateGood: 'Good',
      rateEasy: 'Easy',
      takeawayLabel: 'Key Takeaway',
      allCaughtUpTitle: 'All Due Cards Reviewed',
      allCaughtUpDesc: 'Your spaced repetition queue is clear for now. Browse the full deck or reset intervals.',
      reviewAllBtn: 'Browse Full Deck',
      resetScheduleBtn: 'Reset Deck Schedule',
      shortcutHint: 'Shortcuts: Space flip · 1 Again · 2 Hard · 3 Good · 4 Easy',
      reachedTopicsOnlyBtn: 'My Reached Chapters',
      fullDeckBtn: 'Full Deck',
      showingReachedNotice: 'Scoped to concepts up to your focused chapter so you only drill what you have learned.',
      reactCategory: 'React & TypeScript',
    },
    visualizers: {
      boxModelTab: 'Box Model & Specificity',
      eventLoopTab: 'JS Event Loop',
      httpTab: 'HTTP Lifecycle',
      boxSizingLabel: 'box-sizing',
      specificityHeading: 'Selector Specificity Battle (a, b, c)',
      selectorALabel: 'Selector A',
      selectorBLabel: 'Selector B',
      winnerLabel: 'Wins',
      tieLabel: 'Tie (Source Order Decides)',
      callStackLabel: 'Call Stack',
      webApisLabel: 'Web APIs',
      microtasksLabel: 'Microtask Queue',
      taskQueueLabel: 'Callback / Task Queue',
      consoleOutputLabel: 'Console Output',
      stepBtn: 'Step',
      playBtn: 'Auto Play',
      pauseBtn: 'Pause',
      resetBtn: 'Reset',
      sendRequestBtn: 'Simulate HTTP Cycle',
      whyNowLabel: 'Why This Matters Now',
    },
    trackMastery: {
      kicker: 'End-of-Track Mastery Gate',
      backToChapters: 'Back to Chapters',
      stepVideoLabel: '01 · Full Track & VS Code Video',
      stepProjectLabel: '02 · Graduation Project',
      stepExamLabel: '03 · 30-Question Mastery Exam',
      videoLanguageLabel: 'Course Version (3+ Hours Each)',
      videoLangEn: 'English Full Course (3h+)',
      videoLangAr: 'Arabic Full Course (3h+)',
      durationAtLeast3h: 'Full Course · 3+ Hours',
      creatorLabel: 'Instructor',
      inSiteOnlyBadge: 'In-Site Embedded Preview',
      antiSkipBadge: 'Anti-Skip Active',
      watchedProgressLabel: 'Verified Watch Progress',
      frontierLabel: 'Unlocked Timeline',
      remainingLabel: 'Remaining',
      playBtn: 'Play',
      pauseBtn: 'Pause',
      rewind10Btn: 'Rewind 10s',
      speedLabel: 'Speed',
      muteBtn: 'Mute',
      unmuteBtn: 'Unmute',
      fullscreenBtn: 'Fullscreen',
      antiSkipWarningForward: 'Skipping forward is disabled. Watch the video continuously through to the end to absorb every concept and unlock the Graduation Project.',
      antiSkipWarningSpeed: 'Playback speed is capped at 1.5x so the lesson is genuinely watched without fast-forward skipping.',
      playerLoading: 'Loading embedded course player...',
      playerErrorTitle: 'Embedded Video Player Blocked or Offline',
      playerErrorDesc: 'Unable to initialize the YouTube IFrame API. Ensure third-party embed scripts are allowed on this network and click Reload.',
      reloadPlayerBtn: 'Reload Player',
      videoCompletedTitle: 'Track Video Watched & Verified',
      videoCompletedDesc: 'You watched the full course without skipping. Both the Track Graduation Project and the 30-Question Mastery Exam are now unlocked.',
      proceedToProjectBtn: 'Open Track Graduation Project',
      proceedToExamBtn: 'Continue to 30-Question Exam',
      trackRecapHeading: 'What This Masterclass Covers Across the Track',
      vsCodeGuideHeading: 'VS Code Workflow & Tooling for This Track',
      vsCodeStepsTitle: 'Essential VS Code Habits',
      vsCodeExtensionsTitle: 'Recommended VS Code Extensions',
      vsCodeShortcutsTitle: 'High-Impact Shortcuts',
      examLockedTitle: '30-Question Exam Locked Until Full Video Is Completed',
      examLockedDesc: 'Finish watching the full-track + VS Code video in Step 01 without skipping to unlock the 30-question mastery exam.',
      goToVideoBtn: 'Go to Required Video',
      examTitle: '30-Question Track Comprehension Exam',
      examSubtitle: 'Designed to verify real understanding—tracing code, diagnosing bugs, and applying VS Code workflows across every chapter. Score 70% (21/30) or higher to pass.',
      examNavigatorTitle: 'Question Map (1–30)',
      answeredCountLabel: 'Answered',
      passRequirementLabel: 'Pass Mark: 70% (21/30)',
      difficultyApplied: 'Applied',
      difficultyDebug: 'Debug Trace',
      difficultySynthesis: 'Architecture',
      filterAllQuestions: 'All 30',
      filterUnanswered: 'Unanswered',
      filterIncorrect: 'Incorrect Only',
      submitExamBtn: 'Submit 30-Question Exam',
      retakeExamBtn: 'Retake Exam',
      submitExamHint: 'Answer all 30 questions to submit and receive full explanations.',
      examPassedTitle: 'Track Mastery Exam Passed',
      examPassedDesc: 'Strong conceptual & practical command verified across the entire track.',
      examFailedTitle: 'Score Below 70% Mastery Threshold',
      examFailedDesc: 'Review the detailed explanation under every missed question below, filter by Incorrect, and retake when ready.',
      scoreBreakdownLabel: 'Final Exam Score',
      nextTrackBtn: 'Open Next Track',
      allTracksCompletedBtn: 'View Certificates on Dashboard',
    },
    auth: {
      signInBtn: 'Sign In',
      accountBtn: 'Account',
      signOutBtn: 'Sign Out',
      guestNote: 'Sign in required — all progress saves to your account across every device.',
      modalTitleSignIn: 'Sign In to CodePath',
      modalSubtitle: 'Sign in with your Google account to access the curriculum and sync progress across all devices.',
      googleBtn: 'Continue with Google',
      syncStatusLabel: 'Cloud Database',
      syncSynced: 'Synced to Account',
      syncSyncing: 'Syncing...',
      syncGuest: 'Not Signed In',
      syncUnverified: 'Verify Email to Sync',
      syncError: 'Sync Retry Pending',
      verifyTitle: 'Verify Your Account to Continue',
      verifyDesc: 'Please verify your Google account or sign out and sign in again with Google to access CodePath.',
      refreshVerifyBtn: 'Check Again',
      cloudSectionTitle: 'Account & Cross-Device Sync',
      cloudSectionDesc: 'All lessons, track videos, exams, projects, playground code, and tokens save automatically to your Google account.',
      syncNowBtn: 'Sync Now',
      openOwnerVaultBtn: 'Open Secret Database',
    },
    ownerVault: {
      title: 'Ali Hossam Database — Excel Sheet',
      subtitle: 'Live Firebase Firestore workbook authorized exclusively for the verified owner account.',
      badgeSecret: 'Owner-Only Workbook',
      openConsoleBtn: 'Firebase Console',
      refreshBtn: 'Refresh',
      exportJsonBtn: 'Export JSON',
      exportCsvBtn: 'Export Excel (.csv)',
      searchPlaceholder: 'Filter rows by name, email, or UID...',
      totalUsersLabel: 'Rows (Users)',
      totalCompletedLessonsLabel: 'Total Lessons',
      totalExamsPassedLabel: 'Exams Passed',
      totalTokensLabel: 'Minted Tokens',
      loadingText: 'Loading spreadsheet rows from Firestore...',
      emptyText: 'No matching rows in this sheet.',
      lastActiveLabel: 'Last Active',
      lessonsLabel: 'Lessons',
      videosLabel: 'Videos',
      projectsLabel: 'Projects',
      examsLabel: 'Exams',
      tokensLabel: 'Tokens',
      achievementsLabel: 'Badges',
      draftsHeading: 'Saved Graduation & Lab Code Drafts',
      noDraftsText: 'No saved subcollection drafts for this learner.',
      playgroundHeading: 'Saved Playground Code',
      selectLearnerHint: 'Click any spreadsheet row or cell to inspect drafts and saved code below.',
      roleOwnerBadge: 'Owner',
      roleLearnerLabel: 'Learner',
      sheetLearners: 'Sheet1 · Learners',
      sheetExamMatrix: 'Sheet2 · Exam Matrix',
      formulaLabel: 'fx',
      rowsShownLabel: 'rows',
      colName: 'Learner Name',
      colEmail: 'Google Email',
      colRole: 'Role',
      colLang: 'Lang',
      colTheme: 'Theme',
      colBestExam: 'Best Exam %',
      colQuizAvg: 'Quiz Avg %',
      colPlayground: 'Code Lines',
      colUid: 'Firebase UID',
      colSecretKey: 'Secret Key (Owner)',
      colCoursesGot: 'Courses Got',
      coursesEarnedTotalLabel: 'Courses Earned',
      secretKeyReveal: 'Show Keys',
      secretKeyMask: 'Hide Keys',
      secretKeyOnlyYouNote: 'Private key stored in owner-only vault — invisible to all learners.',
      rotateKeyBtn: 'New Key',
      copyKeyBtn: 'Copy Key',
      copiedKeyBtn: 'Copied',
      closeFullBtn: 'Close Workspace',
      noCoursesYet: 'In Progress',
      earnedBadge: 'Earned',
      inProgressLabel: 'lessons',
      trackProgressHeading: 'Courses & Track Completion',
      inspectorShow: 'Show User Panel',
      inspectorHide: 'Full Sheet Mode',
      copyCellBtn: 'Copy Cell',
    },
    footer: {
      copyright: '© 2026 CodePath. All rights reserved.',
      builtFor: 'Learn. Practice. Build. Deploy.',
    },
  },
  ar: {
    brand: 'CodePath',
    tagline: 'من الصفر إلى مطوّر.',
    philosophy: 'تعلّم. تدرّب. ابنِ. انشر.',
    nav: {
      overview: 'نظرة عامة',
      roadmap: 'خارطة الطريق',
      playground: 'ساحة الكود',
      lab: 'معمل التدريب',
      dashboard: 'لوحة الطالب',
      startLearning: 'ابدأ التعلّم',
      continueLearning: 'متابعة',
    },
    theme: {
      light: 'فاتح',
      dark: 'داكن',
      toggleLabel: 'تبديل المظهر',
    },
    language: {
      label: 'اللغة',
      switchTo: 'English',
      english: 'English',
      arabic: 'العربية',
    },
    hero: {
      kicker: 'منهج متكامل لتطوير الويب',
      headline: 'من الصفر إلى مطوّر.',
      subheadline:
        'مسار تعليمي منظم خطوة بخطوة للمبتدئين تماماً. افهم كيف يعمل الويب، اكتب كوداً حقيقياً في المتصفح، اجتز الاختبارات العملية، وانشر تطبيقات ويب متكاملة.',
      primaryCta: 'ابدأ المنهج الآن',
      secondaryCta: 'استكشف خارطة الطريق',
      editorFileHtml: 'index.html',
      editorFileJs: 'app.js',
      editorFileReact: 'App.tsx',
      editorOutputLabel: 'النتيجة المباشرة',
      editorRun: 'تشغيل',
    },
    pillars: {
      heading: 'كيف تعمل منصة CodePath',
      subheading: 'أربع مراحل مدروسة لنقلك من مبتدئ بالكامل إلى مهندس ويب واثق.',
      items: [
        {
          index: '01',
          title: 'تعلّم',
          description:
            'شروحات واضحة وخالية من التعقيد باللغتين العربية والإنجليزية. كل مفهوم يبدأ من الأساسيات الأولى.',
        },
        {
          index: '02',
          title: 'تدرّب',
          description:
            'اكتب HTML و CSS و JavaScript و React و TypeScript وواجهات Express و SQL مباشرة في المحاكيات والتمارين المزدوجة مع معاينة فورية ووحدة تحكم.',
        },
        {
          index: '03',
          title: 'ابنِ',
          description:
            'طبّق كل درس في بناء مكونات حقيقية وواجهات تفاعلية وتدفقات بيانات بين العميل والخادم.',
        },
        {
          index: '04',
          title: 'انشر',
          description:
            'افهم بروتوكول HTTP وقواعد البيانات ونشر الإنتاج لتشغيل تطبيقاتك بكفاءة للمستخدمين الحقيقيين.',
        },
      ],
    },
    tracksOverview: {
      heading: 'خمسة مسارات تدريجية',
      subheading: 'ابدأ بدون أي خبرة برمجية سابقة وتدرّج بشكل منهجي حتى بناء التطبيقات المتكاملة.',
      lessonsCount: 'دروس',
      exploreTrack: 'عرض المسار',
    },
    roadmap: {
      title: 'خارطة طريق اللغات',
      subtitle: 'اختر اللغة لفتح الشباتر واستكمال التعلّم من الشابتر الذي توقفت عنده.',
      languagesSubtitle: 'اختر اللغة لعرض الشباتر الخاصة بها.',
      chaptersCount: 'شباتر',
      lessonsCount: 'دروس',
      backToLanguages: 'جميع اللغات',
      resumeTitle: 'الشابتر الحالي',
      resumeAction: 'أكمل من هنا',
      chapterLabel: 'شابتر',
      unlockLanguageHint: 'أكمل جميع دروس اللغة السابقة وفيديو التراك ومشروع التخرج واختبار الـ 30 سؤالاً لفتح هذه اللغة',
      filterAll: 'جميع المسارات',
      progressLabel: 'نسبة الإنجاز الكلية',
      completedOf: 'من',
      statusCompleted: 'مكتمل',
      statusInProgress: 'الدرس التالي',
      statusNotStarted: 'لم يبدأ',
      statusLocked: 'مغلق',
      lockedBtn: 'مغلق',
      unlockHint: 'أكمل الدرس السابق لفتح هذا الدرس',
      openLanguage: 'عرض الشباتر',
      openLesson: 'ابدأ الدرس',
      reviewLesson: 'مراجعة',
      minutes: 'دقيقة',
      quizScore: 'الاختبار',
      reviewCheckpoint: 'درس مراجعة',
      graduationProjectLabel: 'مشروع التخرج',
      graduationUnlockHint: 'أكمل جميع الشباتر وشاهد فيديو التراك الكامل دون تخطي لفتح مشروع التخرج',
      graduationOpenBtn: 'ابدأ مشروع التخرج',
      graduationReviewBtn: 'مراجعة مشروع التخرج',
      graduationReadyLabel: 'جاهز لمشروع التخرج',
      graduationCoversLabel: 'يغطي جميع الشباتر',
      graduationCompletedLabel: 'تم التخرج',
      finalePipelineLabel: 'بوابة إتقان نهاية المسار',
      videoGateLabel: 'فيديو التراك الكامل + شرح VS Code (+3 ساعات)',
      videoReadyLabel: 'جاهز للمشاهدة',
      videoCompletedLabel: 'تمت المشاهدة والتحقق',
      videoUnlockHint: 'أكمل جميع شباتر هذا المسار لفتح الفيديو الإلزامي (3+ ساعات)',
      videoOpenBtn: 'شاهد الفيديو داخل المنصة',
      videoReviewBtn: 'مراجعة الفيديو ودليل VS Code',
      examGateLabel: 'اختبار الفهم الشامل (30 سؤالاً)',
      examReadyLabel: 'جاهز للاختبار',
      examCompletedLabel: 'تم الاجتياز',
      examUnlockHint: 'أكمل مشاهدة فيديو التراك حتى نهايته دون تخطي لفتح اختبار الـ 30 سؤالاً',
      examOpenBtn: 'ابدأ اختبار الـ 30 سؤالاً',
      examReviewBtn: 'مراجعة اختبار الـ 30 سؤالاً',
    },
    lesson: {
      backToRoadmap: 'العودة إلى خارطة الطريق',
      backToChapters: 'العودة إلى الشباتر',
      tagsTaughtLabel: 'المفاهيم والصيغة المشروحة',
      syntaxLabel: 'الصيغة',
      attributesLabel: 'الخصائص والتفاصيل',
      exampleLabel: 'مثال تفاعلي',
      tabLearn: 'الدرس',
      tabPractice: 'التمرين العملي',
      tabAssessment: 'الاختبار',
      copyCode: 'نسخ',
      copied: 'تم النسخ',
      tryInPlayground: 'فتح في ساحة الكود',
      markComplete: 'تحديد كمكتمل',
      completed: 'مكتمل',
      previousLesson: 'السابق',
      nextLesson: 'الدرس التالي',
      challengeTitle: 'التمرين العملي',
      openInPlayground: 'فتح التمرين في ساحة الكود',
      assessmentTitle: 'الاختبار الشامل (10 أسئلة)',
      assessmentSubtitle: 'أجب عن 5 أسئلة اختيار من متعدد و5 أسئلة كتابة كود عملي. مطلوب 70% فأكثر (7 من 10) للنجاح.',
      submitQuiz: 'إرسال الاختبار',
      retakeQuiz: 'إعادة الاختبار',
      scoreResult: 'نتيجتك',
      passedMessage: 'أحسنت. تم تسجيل هذا الدرس كمكتمل.',
      tryAgainMessage: 'راجع الشروحات أدناه وحاول مرة أخرى لإتقان هذا الموضوع.',
      correctLabel: 'إجابة صحيحة',
      incorrectLabel: 'إجابة غير صحيحة',
      explanationLabel: 'التوضيح',
      writtenExplanationHeading: 'الشرح النصي للدرس',
      overviewHeading: 'ما هو وما أهميته؟',
      howItWorksHeading: 'كيف يعمل خلف الكواليس؟',
      keyTakeawaysHeading: 'أهم النقاط العملية',
      commonMistakeHeading: 'خطأ شائع يجب تجنبه',
      visualGuideHeading: 'المخطط البصري وتشريح الصيغة',
      tagAnatomyHeading: 'تشريح بنية الصيغة',
      openingTagLabel: 'وسم البداية',
      attributeLabel: 'السمة',
      contentLabel: 'المحتوى الداخلي',
      closingTagLabel: 'وسم الإغلاق',
      voidTagNote: 'وسم مفرد — يكتفي بنفسه ولا يملك وسم إغلاق',
      anatomySelectorLabel: 'المُحدِّد / العنصر',
      anatomyPropertyLabel: 'الخاصية / الإعداد',
      anatomyValueLabel: 'القيمة / التعبير',
      anatomyClauseLabel: 'الأمر / العبارة',
      anatomyTargetLabel: 'الهدف / الجدول / الدالة',
      listenArabicTitle: 'استمع إلى شرح الدرس',
      listenArabicSubtitle: 'استمع إلى قراءة صوتية واضحة لشرح الدرس باللغة العربية أو الإنجليزية.',
      listenBtnAr: 'استمع بالصوت العربي',
      listenBtnEn: 'استمع بالإنجليزية',
      pauseBtn: 'إيقاف مؤقت',
      resumeBtn: 'استئناف',
      stopBtn: 'إيقاف',
      loadingVoice: 'جاري تجهيز الصوت...',
      playingVoice: 'جاري القراءة الصوتية...',
      pausedVoice: 'متوقف مؤقتاً',
      speedLabel: 'السرعة',
      voiceEngineGemini: 'صوت عالي الوضوح',
      voiceEngineBrowser: 'صوت المتصفح',
      voiceUnavailable: 'القراءة الصوتية غير مدعومة في هذا المتصفح حالياً.',
      finishReadingBtn: 'أتممت قراءة الدرس — افتح التمرين',
      readingDoneLabel: 'تمت قراءة الدرس — الانتقال إلى التمرين',
      exerciseLockedTitle: 'التمرين مغلق حتى إتمام قراءة الدرس',
      exerciseLockedDesc: 'اقرأ الشرح والمخططات والأمثلة في تبويب الدرس أولاً، ثم اضغط زر إتمام القراءة لفتح التمرين العملي.',
      goToLessonBtn: 'العودة إلى الدرس',
      assessmentLockedTitle: 'الاختبار مغلق حتى تنجح في التمرين العملي',
      assessmentLockedDesc: 'أنجز المهمة المطلوبة في تبويب التمرين العملي واضغط "تشغيل والتحقق من المهمة" بنجاح لفتح الاختبار.',
      goToExerciseBtn: 'الانتقال إلى التمرين',
      completeStepsFirst: 'أكمل التمرين والاختبار أولاً',
      exerciseEditorTab: 'محرر الكود',
      exerciseWebPreviewTab: 'معاينة الويب',
      exerciseSplitTab: 'عرض مزدوج',
      verifyTaskBtn: 'تشغيل والتحقق من المهمة',
      resetStarterBtn: 'إعادة الكود الأصلي',
      browserTabLabel: 'تبويب المتصفح',
      untitledPage: 'صفحة بدون عنوان',
      taskPassedTitle: 'تم اجتياز التمرين بنجاح',
      taskFailedTitle: 'لم تكتمل متطلبات التمرين بعد',
      proceedToAssessmentBtn: 'الانتقال إلى الاختبار',
      requirementsTitle: 'التحقق من المهمة',
      refreshPreviewBtn: 'تحديث المعاينة',
      assessmentPartAMcq: 'القسم الأول · أسئلة الاختيار من متعدد (5)',
      assessmentPartBCode: 'القسم الثاني · أسئلة كتابة الكود العملي (5)',
      assessmentProgressLabel: 'التقدم',
      checkCodeBtn: 'التحقق من الكود',
      codePassedLabel: 'الكود صحيح',
      codeNotPassedLabel: 'يحتاج تعديل',
      codeUncheckedLabel: 'لم يتم التحقق بعد',
      mixedVisualDiagramLabel: 'المخطط التقني للدرس',
      mixedVisualConceptLabel: 'البطاقة التصويرية للمفهوم',
      submitAssessmentNote: 'أجب عن جميع أسئلة الاختيار الخمسة واضغط التحقق على جميع أسئلة الكود الخمسة قبل الإرسال.',
      visualModeShowcase: 'الصورة والمخطط',
      visualMode3D: 'نموذج 3D تفاعلي',
      visual3DExplode: 'تفكيك الطبقات',
      visual3DReset: 'إعادة الزاوية',
      visual3DFlow: 'التدفق',
      visual3DClickHint: 'اسحب للتدوير · حرّك العجلة للتقريب · انقر على أي طبقة لفحصها',
      visual3DOverviewPart: 'نظرة شاملة',
      tokenMintedToast: 'تم منح الرمز الرقمي',
      reviewCheckpointLabel: 'محطة مراجعة',
      reviewingPairHeading: 'مراجعة ودمج الدرسين السابقين',
      task1TabLabel: 'المهمة 01 · اللغة الجديدة فقط',
      task2TabLabel: 'المهمة 02 · الدمج مع المسارات السابقة',
      taskIsolatedBadge: 'تدريب منفرد',
      taskIntegratedBadge: 'تكامل بين اللغات',
      nextTaskBtn: 'الانتقال إلى المهمة 02',
      dualTasksProgressHint: 'أنجز المهمة 01 والمهمة 02 بنجاح لفتح الاختبار الشامل (10 أسئلة).',
      exercisePassedBothLabel: 'تم اجتياز المهمتين',
    },
    simulator: {
      title: 'محاكي الويب',
      simulateBtn: 'محاكاة الكود',
      hideBtn: 'إخفاء المحاكي',
      editCodeTab: 'تعديل ومزامنة',
      previewTab: 'نتيجة العرض',
      splitTab: 'عرض مزدوج',
      runBtn: 'تشغيل',
      resetBtn: 'إعادة',
      consoleTitle: 'وحدة التحكم',
      clearConsole: 'مسح',
      headInfoLabel: 'بيانات المستند',
      interactiveLabel: 'معاينة تفاعلية',
    },
    playground: {
      title: 'ساحة الكود التفاعلية',
      subtitle: 'اكتب وجرّب HTML و CSS و JavaScript مع معاينة فورية في المتصفح.',
      templatesLabel: 'قوالب جاهزة',
      runCode: 'تشغيل',
      resetCode: 'إعادة ضبط',
      saveCode: 'حفظ',
      saved: 'تم الحفظ',
      tabHtml: 'index.html',
      tabCss: 'styles.css',
      tabJs: 'script.js',
      previewTitle: 'معاينة المتصفح',
      consoleTitle: 'وحدة التحكم',
      clearConsole: 'مسح',
      consoleEmpty: 'ستظهر مخرجات وحدة التحكم هنا عند تشغيل كود JavaScript.',
      loadReachedLessonBtn: 'تحميل قالب درسك الحالي',
      reachedContextPrefix: 'متزامن مع',
      templates: [
        { id: 'card', name: 'بطاقة تعريف HTML' },
        { id: 'layout', name: 'تخطيط CSS Grid' },
        { id: 'counter', name: 'تطبيق عدّاد JS' },
        { id: 'api', name: 'محاكاة جلب البيانات' },
      ],
    },
    dashboard: {
      title: 'لوحة الطالب',
      subtitle: 'تابع تقدمك في المنهج وأدر تفضيلات بيئة التعلّم الخاصة بك.',
      overallProgress: 'تقدم المنهج',
      lessonsCompleted: 'الدروس المكتملة',
      averageScore: 'متوسط الاختبارات',
      currentTrack: 'المسار النشط',
      nextUpTitle: 'الدرس الموصى به تالياً',
      continueBtn: 'متابعة الدرس',
      allCompletedTitle: 'تم إكمال المنهج بالكامل',
      allCompletedDesc: 'لقد أكملت جميع الدروس في منهج CodePath لتطوير الويب المتكامل.',
      trackBreakdown: 'التقدم حسب المسار',
      settingsTitle: 'الإعدادات والتفضيلات',
      settingsDesc: 'تُطبّق التغييرات فوراً مع الحفاظ الكامل على تقدمك الدراسي.',
      appearanceLabel: 'المظهر',
      languageLabel: 'لغة الواجهة والمنهج',
      resetProgressLabel: 'تقدم التعلّم',
      resetProgressBtn: 'إعادة تعيين التقدم',
      resetConfirmText: 'سيؤدي هذا إلى مسح جميع الدروس المكتملة ونتائج الاختبارات. هل تريد المتابعة؟',
      cancelBtn: 'إلغاء',
      confirmResetBtn: 'تأكيد المسح',
      tokensEarnedKpi: 'الرموز الرقمية',
      tokensSectionTitle: 'خزنة الرموز الرقمية',
      tokensSectionDesc: 'يمنحك كل درس مكتمل رمزاً رقمياً فريداً. تطفو الرموز المكتسبة بحركة سلسة داخل مجموعتك.',
      filterAll: 'الكل',
      filterEarned: 'المكتسبة',
      filterLocked: 'المقفلة',
      trackAll: 'جميع المسارات',
      tokenMintedLabel: 'رمز مكتسب',
      tokenLockedLabel: 'مقفل',
      earnedOnLabel: 'تاريخ الاكتساب',
      unlockRequirementLabel: 'أكمل هذا الدرس واجتز اختباره لفتح واكتساب هذا الرمز.',
      reviewLessonBtn: 'مراجعة الدرس',
      openLessonBtn: 'بدء الدرس',
      lockedPrevHint: 'أكمل الدروس السابقة أولاً لفتح هذا الدرس',
      emptyEarnedTitle: 'لا توجد رموز رقمية مكتسبة بعد',
      emptyEarnedDesc: 'أكمل درسك الأول لاكتساب الرمز CP-01 ومشاهدته يطفو في مجموعتك.',
      startFirstLessonBtn: 'افتح الدرس الأول',
      tokenCodeLabel: 'معرّف الرمز',
      tokenTrackLabel: 'المسار',
      tokenConceptLabel: 'المفهوم',
      dailyStreakLabel: 'السلسلة اليومية',
      streakDaySingular: 'يوم',
      streakDayPlural: 'أيام',
      streakTodayDone: 'تم إنجاز درس اليوم',
      streakKeepGoing: 'أكمل درساً اليوم لمواصلة السلسلة',
      streakStartHint: 'أكمل درساً اليوم لبدء اليوم الأول',
      longestStreakLabel: 'أطول سلسلة',
      activeDaysLabel: 'أيام النشاط',
      last7DaysLabel: 'آخر 7 أيام',
      todayShortLabel: 'اليوم',
      milestonesSectionTitle: 'أوسمة الإنجازات والمراحل',
      milestonesSectionDesc:
        'افتح أوسمة الدروع الهندسية عند إتمام الشباتر، سلاسل المراجعة، المسارات الكاملة، والسلاسل اليومية.',
      milestoneAll: 'الكل',
      milestoneUnlocked: 'المفتوحة',
      milestoneInProgress: 'المقفلة',
      milestoneCatAll: 'كل الفئات',
      milestoneCatChapter: 'الشباتر',
      milestoneCatTrack: 'المسارات',
      milestoneCatSeries: 'السلاسل',
      milestoneCatStreak: 'الاستمرارية',
      milestoneEarnedLabel: 'مفتوح',
      milestoneLockedLabel: 'مقفل',
      milestoneProgressLabel: 'التقدم',
      tierBronze: 'برونزي',
      tierSilver: 'فضي',
      tierGold: 'ذهبي',
      tierApex: 'نهائي',
      milestoneEmptyTitle: 'لا توجد أوسمة مطابقة لهذا الفلتر',
      milestoneEmptyDesc:
        'استمر في إتمام الشباتر ومحطات المراجعة والسلاسل اليومية لفتح الأوسمة هنا.',
      milestoneJumpBtn: 'انتقل للمسار المرتبط',
    },
    graduation: {
      kicker: 'مشروع تخرج المسار',
      backToChapters: 'العودة إلى الشباتر',
      coversChaptersLabel: 'الشباتر المشمولة',
      rubricTitle: 'قائمة متطلبات مشروع التخرج حسب الشباتر',
      rubricSubtitle: 'طبّق جميع المتطلبات التالية لدمج كل ما تعلمته في شباتر هذه اللغة في مشروع متكامل.',
      verifyProjectBtn: 'تشغيل والتحقق من مشروع التخرج',
      resetStarterBtn: 'إعادة قالب المشروع',
      openInPlaygroundBtn: 'فتح في ساحة الكود',
      passedTitle: 'تم إكمال مشروع التخرج بنجاح',
      passedDesc: 'تم التحقق من جميع متطلبات الشباتر. لقد أتقنت هذه اللغة وفتحت المرحلة التالية.',
      failedTitle: 'بعض متطلبات الشباتر غير مكتملة بعد',
      failedDesc: 'راجع العناصر غير المكتملة أدناه، عدّل الكود ثم اضغط التحقق مرة أخرى.',
      nextTrackBtn: 'الانتقال إلى اللغة التالية',
      allTracksGraduatedBtn: 'عرض الشهادات في لوحة الطالب',
      statusPassed: 'تم التحقق',
      statusNeedsWork: 'ناقص',
      statusPending: 'بانتظار الفحص',
      hintPrefix: 'تلميح',
      chapterPrefix: 'شابتر',
    },
    lab: {
      kicker: 'بيئة الهندسة التفاعلية',
      title: 'معمل التدريب التفاعلي',
      subtitle: 'اكتشف الأخطاء وأصلحها، ابنِ مشاريع مصغرة من الصفر، افحص التنفيذ الداخلي، وثبّت المفاهيم بالتكرار المتباعد.',
      tabBugHunt: 'صيد الأخطاء',
      tabProjects: 'مشاريع مصغرة',
      tabVisualizers: 'تحت الغطاء',
      tabFlashcards: 'بطاقات المراجعة',
      difficultyBeginner: 'مبتدئ',
      difficultyIntermediate: 'متوسط',
      difficultyAdvanced: 'متقدم',
      solvedLabel: 'مكتمل',
      verifySolutionBtn: 'تشغيل والتحقق',
      allChecksPassed: 'تم اجتياز جميع معايير التحقق بنجاح.',
      checksRemaining: 'لا تزال بعض معايير القبول بحاجة إلى استكمال.',
      bugHuntSubtitle: 'شخّص أخطاء HTML و CSS و JS غير المتزامنة وإتاحة الوصول وأصلحها داخل معاينة معزولة.',
      projectsSubtitle: 'ابنِ مكونات وتطبيقات واقعية انطلاقاً من لوحة شبه فارغة وتحقق من كل معيار قبول.',
      visualizersSubtitle: 'تتبع خطوة بخطوة نموذج الصندوق وأولوية CSS وحلقة أحداث JS ودورة طلب واستجابة HTTP.',
      flashcardsSubtitle: 'راجع المفاهيم الأساسية بفترات تكرار متباعد متوافقة مع الدروس والشباتر التي وصلت إليها.',
      syncedContextLabel: 'متزامن مع مستواك الحالي',
      reachedChapterPrefix: 'شابتر',
      currentLessonPrefix: 'الدرس المستهدف',
      scopeChapterBtn: 'هذا الشابتر',
      scopeSyncedBtn: 'حتى مستواي',
      scopeAllBtn: 'الكل',
      resumeLessonBtn: 'فتح الدرس',
      reviewRelatedLessonBtn: 'مراجعة الدرس المرتبط',
      fitExactLessonBadge: 'مطابق للدرس',
      fitCurrentChapterBadge: 'لهذا الشابتر',
      fitReadyBadge: 'متاح الآن',
      fitAheadBadgePrefix: 'يفتح عند',
      recommendedNextLabel: 'الأنسب لهذا الشابتر',
      hiddenUpcomingNotice: 'تحديات متقدمة من شباتر لاحقة مخفية في هذا الوضع.',
      showAllChallengesBtn: 'عرض جميع التحديات',
      focusChapterLabel: 'شابتر التدريب',
      reachedFrontierBtn: 'أحدث ما وصلت إليه',
      lastOpenedBtn: 'آخر درس فتحته',
      chapterProgressLabel: 'تقدم الشابتر',
      lessonConceptsLabel: 'مفاهيم الدرس الرئيسية (انقر للمعاينة والتطبيق)',
      openLessonExerciseBtn: 'تمرين الدرس',
      drillInPlaygroundBtn: 'تدرّب في الساحة',
      lessonLockedHint: 'أكمل الدروس السابقة لفتح هذا الدرس',
      chapterEmptyFallbackNotice: 'تُعرض أقرب التحديات المفتوحة في مسارك مع هذا الشابتر.',
    },
    coach: {
      title: 'المدرب التوجيهي المتدرج',
      subtitle: 'تلميحات متدرجة ترشدك للتفكير دون كشف الحل الكامل.',
      revealNextBtn: 'اكشف التلميح التالي',
      resetBtn: 'إخفاء التلميحات',
      hintsShownLabel: 'التلميحات المكشوفة',
      emptyPrompt: 'اضغط "اكشف التلميح التالي" عند التوقف للبدء بالتوجيه الأول.',
    },
    inspector: {
      viewportLabel: 'الشاشة',
      mobileLabel: 'هاتف',
      tabletLabel: 'لوحي',
      desktopLabel: 'سطح المكتب',
      customWidthLabel: 'العرض',
      a11yTitle: 'فحص الإتاحة',
      a11yScoreLabel: 'النتيجة',
      errorsLabel: 'أخطاء',
      warningsLabel: 'تحذيرات',
      passedLabel: 'سليم',
      noIssuesLabel: 'لم يتم رصد مشاكل إتاحة في كود HTML/CSS الحالي.',
      togglePanelBtn: 'مدقق الإتاحة',
    },
    devtools: {
      title: 'أدوات المطور المحاكاة',
      tabConsole: 'Console',
      tabDom: 'شجرة DOM',
      tabStorage: 'التخزين',
      tabNetwork: 'الشبكة والبطء',
      filterAll: 'الكل',
      filterLog: 'سجل',
      filterWarn: 'تحذير',
      filterError: 'خطأ',
      latencyLabel: 'سرعة الشبكة',
      failureLabel: 'محاكاة الأعطال',
      modeNormal: 'طبيعي (200 OK)',
      mode404: 'خطأ 404 غير موجود',
      mode500: 'خطأ خادم 500',
      modeOffline: 'انقطاع الشبكة',
      testFetchBtn: 'اختبار /api/courses',
      clearLogsBtn: 'مسح',
      clearStorageBtn: 'مسح localStorage',
      storageEmpty: 'لا توجد مفاتيح محفوظة في localStorage الافتراضية بعد.',
      networkEmpty: 'نفّذ fetch() في كودك أو اضغط اختبار /api/courses لمراقبة الطلبات.',
      domNodesLabel: 'عناصر DOM',
      domInteractiveLabel: 'تفاعلية',
    },
    paths: {
      sectionTitle: 'مسارات التعلّم حسب الهدف',
      sectionSubtitle: 'اختر هدفك لتمييز الشباتر والانتقال مباشرة للتحديات والمشاريع والبطاقات المناسبة.',
      activePathLabel: 'الهدف النشط',
      recommendedPracticeLabel: 'تدريبات موصى بها لهذا المسار',
      matchesPathBadge: 'مطابق للهدف',
      openBugHuntBtn: 'فتح صيد الأخطاء',
      openProjectBtn: 'فتح المشروع المصغر',
      openVisualizerBtn: 'فتح الشارح البصري',
      openFlashcardsBtn: 'مراجعة البطاقات',
    },
    flashcards: {
      dueQueueLabel: 'مستحقة الآن',
      masteredLabel: 'تمت مراجعتها',
      totalCardsLabel: 'إجمالي البطاقات',
      categoryAll: 'كل المواضيع',
      dueOnlyBtn: 'المستحقة فقط',
      showAnswerBtn: 'إظهار الإجابة',
      hideAnswerBtn: 'إخفاء الإجابة',
      rateAgain: 'مجدداً',
      rateHard: 'صعب',
      rateGood: 'جيد',
      rateEasy: 'سهل',
      takeawayLabel: 'الخلاصة العملية',
      allCaughtUpTitle: 'أكملت جميع البطاقات المستحقة الآن',
      allCaughtUpDesc: 'قائمة المراجعة المجدولة فارغة حالياً. يمكنك تصفح كامل المجموعة أو إعادة ضبط الجدول.',
      reviewAllBtn: 'تصفح كل البطاقات',
      resetScheduleBtn: 'إعادة ضبط الجدول',
      shortcutHint: 'اختصارات: Space للقلب · 1 مجدداً · 2 صعب · 3 جيد · 4 سهل',
      reachedTopicsOnlyBtn: 'الشباتر التي وصلتها',
      fullDeckBtn: 'كامل البطاقات',
      showingReachedNotice: 'تُعرض البطاقات المرتبطة بالشباتر التي وصلت إليها فقط للتركيز على ما درسته.',
      reactCategory: 'React و TypeScript',
    },
    visualizers: {
      boxModelTab: 'نموذج الصندوق والأولوية',
      eventLoopTab: 'حلقة أحداث JS',
      httpTab: 'دورة HTTP',
      boxSizingLabel: 'box-sizing',
      specificityHeading: 'مقارنة أولوية المحددات (a, b, c)',
      selectorALabel: 'المُحدِّد A',
      selectorBLabel: 'المُحدِّد B',
      winnerLabel: 'الفائز',
      tieLabel: 'تعادل (الترتيب يحسم)',
      callStackLabel: 'مكدس الاستدعاءات',
      webApisLabel: 'واجهات المتصفح',
      microtasksLabel: 'قائمة المهام الدقيقة',
      taskQueueLabel: 'قائمة المهام العادية',
      consoleOutputLabel: 'مخرجات Console',
      stepBtn: 'خطوة',
      playBtn: 'تشغيل تلقائي',
      pauseBtn: 'إيقاف مؤقت',
      resetBtn: 'إعادة',
      sendRequestBtn: 'محاكاة دورة HTTP',
      whyNowLabel: 'أهمية الشارح لدرسك الحالي',
    },
    trackMastery: {
      kicker: 'بوابة إتمام المسار الشاملة',
      backToChapters: 'العودة إلى الشباتر',
      stepVideoLabel: '01 · فيديو التراك و VS Code',
      stepProjectLabel: '02 · مشروع التخرج',
      stepExamLabel: '03 · اختبار الـ 30 سؤالاً',
      videoLanguageLabel: 'نسخة الكورس (+3 ساعات لكل لغة)',
      videoLangEn: 'الكورس الإنجليزي الكامل (+3 ساعات)',
      videoLangAr: 'الكورس العربي الكامل (+3 ساعات)',
      durationAtLeast3h: 'كورس شامل · +3 ساعات',
      creatorLabel: 'المحاضر',
      inSiteOnlyBadge: 'معاينة مدمجة داخل الموقع',
      antiSkipBadge: 'حماية منع التخطي مفعّلة',
      watchedProgressLabel: 'نسبة المشاهدة الموثّقة',
      frontierLabel: 'المسار المفتوح',
      remainingLabel: 'المتبقي',
      playBtn: 'تشغيل',
      pauseBtn: 'إيقاف مؤقت',
      rewind10Btn: 'ترجيع 10 ثوانٍ',
      speedLabel: 'السرعة',
      muteBtn: 'كتم',
      unmuteBtn: 'صوت',
      fullscreenBtn: 'ملء الشاشة',
      antiSkipWarningForward: 'التقديم أو القفز لنهاية الفيديو معطّل. يجب مشاهدة الشرح كاملاً حتى النهاية لاستيعاب كل المعرفة وفتح مشروع التخرج.',
      antiSkipWarningSpeed: 'الحد الأقصى لسرعة التشغيل هو 1.5x لضمان استيعاب المحتوى دون تجاوز الشرح.',
      playerLoading: 'جاري تحميل مشغل الكورس المدمج...',
      playerErrorTitle: 'تعذّر تحميل مشغل الفيديو المدمج',
      playerErrorDesc: 'لم نتمكن من تهيئة مشغل يوتيوب داخل الصفحة. تأكد من الاتصال بالإنترنت والسماح بالتضمين ثم اضغط إعادة التحميل.',
      reloadPlayerBtn: 'إعادة تحميل المشغل',
      videoCompletedTitle: 'تمت مشاهدة فيديو المسار بالكامل والتحقق منه',
      videoCompletedDesc: 'أكملت المشاهدة دون تخطي. فُتح لك الآن مشروع تخرج المسار وكذلك اختبار الفهم الشامل المكوّن من 30 سؤالاً.',
      proceedToProjectBtn: 'ابدأ مشروع تخرج المسار',
      proceedToExamBtn: 'انتقل لاختبار الـ 30 سؤالاً',
      trackRecapHeading: 'محاور المعرفة المغطاة في فيديو المسار',
      vsCodeGuideHeading: 'منهجية استخدام VS Code في هذا التراك',
      vsCodeStepsTitle: 'خطوات العمل الاحترافية في VS Code',
      vsCodeExtensionsTitle: 'أهم إضافات VS Code لهذا المجال',
      vsCodeShortcutsTitle: 'اختصارات لوحة المفاتيح المؤثرة',
      examLockedTitle: 'اختبار الـ 30 سؤالاً مغلق حتى إتمام الفيديو',
      examLockedDesc: 'شاهد الفيديو الشامل للمسار و VS Code في الخطوة 01 حتى النهاية دون تخطي لفتح الاختبار.',
      goToVideoBtn: 'الانتقال للفيديو المطلوب',
      examTitle: 'اختبار الفهم العميق الشامل (30 سؤالاً)',
      examSubtitle: 'مصمم للتحقق من الفهم الحقيقي عبر تتبع الأكواد وتشخيص الأخطاء وتطبيق VS Code في كل شابترات التراك. يتطلب 70% (21 من 30) للنجاح.',
      examNavigatorTitle: 'خريطة الأسئلة (1–30)',
      answeredCountLabel: 'تمت الإجابة',
      passRequirementLabel: 'درجة النجاح: 70% (21/30)',
      difficultyApplied: 'تطبيقي',
      difficultyDebug: 'كشف الأخطاء',
      difficultySynthesis: 'تصميم ومعمارية',
      filterAllQuestions: 'كل الأسئلة (30)',
      filterUnanswered: 'غير مجاب',
      filterIncorrect: 'الأخطاء فقط',
      submitExamBtn: 'اعتماد وتصحيح الاختبار (30 سؤالاً)',
      retakeExamBtn: 'إعادة الاختبار',
      submitExamHint: 'أجب عن جميع الأسئلة الثلاثين لإرسال الاختبار وعرض الشرح الكامل لكل سؤال.',
      examPassedTitle: 'تم اجتياز اختبار إتقان المسار بنجاح',
      examPassedDesc: 'تم إثبات فهمك العميق والعملي لجميع مفاهيم التراك وأدوات VS Code.',
      examFailedTitle: 'النتيجة أقل من حد الإتقان المطلوب (70%)',
      examFailedDesc: 'راجع الشرح التفصيلي تحت كل سؤال خاطئ، صفِّ الأسئلة بالخاطئة فقط، ثم أعد المحاولة عندما تكون جاهزاً.',
      scoreBreakdownLabel: 'نتيجة الاختبار النهائية',
      nextTrackBtn: 'الانتقال للمسار التالي',
      allTracksCompletedBtn: 'عرض الشهادات في لوحة الطالب',
    },
    auth: {
      signInBtn: 'تسجيل الدخول',
      accountBtn: 'الحساب',
      signOutBtn: 'تسجيل الخروج',
      guestNote: 'تسجيل الدخول مطلوب — يُحفظ كل تقدمك في حسابك لتكمل من أي جهاز.',
      modalTitleSignIn: 'تسجيل الدخول إلى CodePath',
      modalSubtitle: 'سجّل الدخول بحساب Google للوصول إلى الدروس ومزامنة تقدمك عبر كل الأجهزة.',
      googleBtn: 'المتابعة عبر Google',
      syncStatusLabel: 'قاعدة البيانات السحابية',
      syncSynced: 'متزامن مع الحساب',
      syncSyncing: 'جاري المزامنة...',
      syncGuest: 'غير مسجل',
      syncUnverified: 'حساب غير موثق',
      syncError: 'تأخر في المزامنة',
      verifyTitle: 'توثيق الحساب مطلوب للمتابعة',
      verifyDesc: 'يرجى تسجيل الخروج وإعادة الدخول بحساب Google موثق للمتابعة وحفظ تقدمك.',
      refreshVerifyBtn: 'إعادة الفحص',
      cloudSectionTitle: 'الحساب والمزامنة عبر الأجهزة',
      cloudSectionDesc: 'كل دروسك وفيديوهات المسار واختباراتك ومشاريعك وأكوادك تُحفظ تلقائياً في حساب Google الخاص بك.',
      syncNowBtn: 'مزامنة الآن',
      openOwnerVaultBtn: 'فتح قاعدة البيانات السرية',
    },
    ownerVault: {
      title: 'قاعدة بيانات علي حسام — جدول Excel',
      subtitle: 'جدول بيانات مباشر من Firebase Firestore مصرح به حصرياً لحساب المالك الموثّق.',
      badgeSecret: 'جدول المالك فقط',
      openConsoleBtn: 'Firebase Console',
      refreshBtn: 'تحديث',
      exportJsonBtn: 'تصدير JSON',
      exportCsvBtn: 'تصدير Excel (.csv)',
      searchPlaceholder: 'تصفية الصفوف بالاسم أو البريد أو UID...',
      totalUsersLabel: 'الصفوف (المستخدمون)',
      totalCompletedLessonsLabel: 'إجمالي الدروس',
      totalExamsPassedLabel: 'الاختبارات المجتازة',
      totalTokensLabel: 'التوكنز المفتوحة',
      loadingText: 'جاري تحميل صفوف الجدول من Firestore...',
      emptyText: 'لا توجد صفوف مطابقة في هذا الجدول.',
      lastActiveLabel: 'آخر تحديث',
      lessonsLabel: 'الدروس',
      videosLabel: 'الفيديوهات',
      projectsLabel: 'المشاريع',
      examsLabel: 'الاختبارات',
      tokensLabel: 'التوكنز',
      achievementsLabel: 'الإنجازات',
      draftsHeading: 'مسودات أكواد التخرج والمعمل',
      noDraftsText: 'لا توجد مسودات محفوظة لهذا المتعلم.',
      playgroundHeading: 'أكواد ساحة التجربة المحفوظة',
      selectLearnerHint: 'اضغط على أي صف أو خلية في الجدول لعرض المسودات والأكواد في الأسفل.',
      roleOwnerBadge: 'المالك',
      roleLearnerLabel: 'متعلم',
      sheetLearners: 'ورقة 1 · المتعلمون',
      sheetExamMatrix: 'ورقة 2 · مصفوفة الاختبارات',
      formulaLabel: 'fx',
      rowsShownLabel: 'صف',
      colName: 'اسم المتعلم',
      colEmail: 'بريد Google',
      colRole: 'الصلاحية',
      colLang: 'اللغة',
      colTheme: 'المظهر',
      colBestExam: 'أعلى اختبار %',
      colQuizAvg: 'معدل الكويز %',
      colPlayground: 'أسطر الكود',
      colUid: 'معرّف UID',
      colSecretKey: 'المفتاح السري (للمالك)',
      colCoursesGot: 'الكورسات المكتسبة',
      coursesEarnedTotalLabel: 'إجمالي الكورسات',
      secretKeyReveal: 'إظهار المفاتيح',
      secretKeyMask: 'إخفاء المفاتيح',
      secretKeyOnlyYouNote: 'مفتاح سري محفوظ في خزنة المالك فقط — لا يظهر لأي متعلم.',
      rotateKeyBtn: 'تغيير المفتاح',
      copyKeyBtn: 'نسخ المفتاح',
      copiedKeyBtn: 'تم النسخ',
      closeFullBtn: 'إغلاق القاعدة',
      noCoursesYet: 'قيد الدراسة',
      earnedBadge: 'مكتسب',
      inProgressLabel: 'درس',
      trackProgressHeading: 'الكورسات التي حصل عليها المتعلم',
      inspectorShow: 'عرض تفاصيل المستخدم',
      inspectorHide: 'ملء الجدول فقط',
      copyCellBtn: 'نسخ الخلية',
    },
    footer: {
      copyright: '© 2026 CodePath. جميع الحقوق محفوظة.',
      builtFor: 'تعلّم. تدرّب. ابنِ. انشر.',
    },
  },
};
