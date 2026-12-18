import type { AllergenCategory, SeverityLevel } from '../allergen-meta';

export interface FaqItem {
  q: string;
  a: string;
}

export interface UiLocale {
  meta: {
    homeTitle: string;
    homeDescription: string;
    cardPageTitle: string;
  };
  nav: {
    builder: string;
    languages: string;
    allergens: string;
    faq: string;
    guides: string;
    about: string;
    contact: string;
    downloadCta: string;
    skipToContent: string;
    uiLanguageLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    trustPoints: [string, string, string];
  };
  builder: {
    step1Title: string;
    step1Desc: string;
    targetLangLabel: string;
    userNameLabel: string;
    userNamePlaceholder: string;
    bilingualToggleLabel: string;
    bilingualToggleHint: string;
    referenceLangLabel: string;
    qrToggleLabel: string;
    qrToggleHint: string;
    step2Title: string;
    step2Desc: string;
    severityLabel: string;
    severityNames: Record<SeverityLevel, { title: string; desc: string }>;
    searchPlaceholder: string;
    categories: Record<'all' | AllergenCategory, string>;
    manyAllergensTip: string;
    showAllAllergensBtn: string;
    showTop14OnlyBtn: string;
    addOwnAllergenBtn: string;
    showTreeNutsSeparatelyLabel: string;
    showSpecificTypesLabel: string;
    showPeanutItemsSeparatelyLabel: string;
    showHiddenSourcesLabel: string;
    optionalDetailsSummary: string;
    savedCardsToggle: string;
    treeNutsHeader: string;
    selectAllNuts: string;
    deselectAllNuts: string;
    addCustomNutPlaceholder: string;
    addCustomTypePlaceholder: string;
    autoTranslateLabel: string;
    autoTranslateWarningTitle: string;
    autoTranslateWarningBody: string;
    autoTranslateLangNote: string;
    autoTranslateCancel: string;
    autoTranslateConfirm: string;
    translatingLabel: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    customItemLabel: string;
    customItemPlaceholder: string;
    addBtn: string;
    emergencyLabel: string;
    emergencyPlaceholder: string;
    epipenLabel: string;
    epipenPlaceholder: string;
    allowLongerTextLabel: string;
    personalNoteLabel: string;
    personalNotePlaceholder: string;
    translateFieldBtn: string;
    savedCardsTitle: string;
    saveCardBtn: string;
    saveNamePlaceholder: string;
    copyLinkBtn: string;
    linkCopiedMsg: string;
    openDigitalBtn: string;
    deleteBtn: string;
    loadBtn: string;
    noSavedCards: string;
    previewFormats: {
      wallet: string;
      a6: string;
      phone: string;
    };
    previewSides: {
      front: string;
      back: string;
    };
    previewFullscreenBtn: string;
    previewFullscreenClose: string;
    exportBtn: string;
    exportModalTitle: string;
    exportModalSubtitle: string;
    exportClose: string;
    exportOptions: {
      walletPdfTitle: string;
      walletPdfDesc: string;
      a6PdfTitle: string;
      a6PdfDesc: string;
      phonePngTitle: string;
      phonePngDesc: string;
      directPrintTitle: string;
      directPrintDesc: string;
    };
    exportWorking: string;
    exportError: string;
    exportFreeNote: string;
    disclaimerCheckboxText: string;
    disclaimerLinkLabel: string;
    disclaimerRequiredError: string;
  };
  digitalView: {
    badge: string;
    backToBuilder: string;
    viewTargetOnly: string;
    viewBilingual: string;
    viewBack: string;
    switchLanguageLabel: string;
    callEmergencyBtn: string;
    privacyNote: string;
    liabilityNotice: string;
    emptyNotice: string;
    createOwn: string;
  };
  sections: {
    howItWorksTitle: string;
    howItWorksSteps: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    languagesTitle: string;
    languagesSubtitle: string;
    allergensTitle: string;
    allergensSubtitle: string;
    faqTitle: string;
    faqs: FaqItem[];
  };
  cookie: {
    bannerText: string;
    acceptAll: string;
    rejectAll: string;
    customize: string;
    dialogTitle: string;
    dialogIntro: string;
    essentialTitle: string;
    essentialDesc: string;
    analyticsTitle: string;
    analyticsDesc: string;
    adsTitle: string;
    adsDesc: string;
    savePreferences: string;
    alwaysOn: string;
    close: string;
  };
  footer: {
    mission: string;
    privacy: string;
    cookies: string;
    disclaimer: string;
    guides: string;
    about: string;
    contact: string;
    cookieSettings: string;
    medicalNotice: string;
  };
}
