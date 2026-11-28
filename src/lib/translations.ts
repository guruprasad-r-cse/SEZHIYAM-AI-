export type Language = "en" | "ta";

export type HomeCopy = {
  pageTitle: string;
  brandHomeLabel: string;
  skipToContent: string;
  languageSelectorLabel: string;
  switchToEnglish: string;
  switchToTamil: string;
  mainNavigationLabel: string;
  nav: {
    home: string;
    about: string;
    services: string;
    accessibility: string;
    signLanguage: string;
    getStarted: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    explore: string;
    discover: string;
    visualLabel: string;
    visualTitle: string;
    visualDescription: string;
    visualCategories: string[];
    visualNote: string;
  };
  categories: {
    eyebrow: string;
    title: string;
    description: string;
    exploreLabel: string;
    items: { title: string; description: string }[];
  };
  how: {
    eyebrow: string;
    title: string;
    description: string;
    steps: { title: string; description: string }[];
  };
  intelligence: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; description: string }[];
    note: string;
  };
  accessibility: {
    eyebrow: string;
    title: string;
    description: string;
    availableLabel: string;
    plannedLabel: string;
    partialLabel: string;
    items: {
      title: string;
      description: string;
      status: "available" | "partial" | "planned";
    }[];
    note: string;
  };
  signLanguage: {
    eyebrow: string;
    title: string;
    description: string;
    camera: {
      start: string;
      stop: string;
      starting: string;
      activeLabel: string;
      inactiveLabel: string;
      previewLabel: string;
      inactive: string;
      switchLabel: string;
      fallbackName: string;
      noOtherCameras: string;
      permissionDenied: string;
      noCamera: string;
      cameraBusy: string;
      insecure: string;
      unavailable: string;
      selectedCameraUnavailable: string;
      previewError: string;
      devicesError: string;
      genericError: string;
    };
    recognition: {
      title: string;
      unavailable: string;
      description: string;
      empty: string;
    };
    composer: {
      title: string;
      label: string;
      placeholder: string;
      send: string;
      notSent: string;
      voiceStart: string;
      voiceStop: string;
      voiceUnavailable: string;
      voiceError: string;
      voicePrivacy: string;
      listening: string;
    };
    response: {
      title: string;
      noResponse: string;
      textMode: string;
      signMode: string;
      textUnavailable: string;
      signUnavailable: string;
    };
    privacy: {
      title: string;
      description: string;
    };
  };
  trust: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; description: string }[];
    note: string;
  };
  feedback: {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  };
  footer: {
    aboutTitle: string;
    aboutDescription: string;
    servicesTitle: string;
    accessibilityTitle: string;
    contact: string;
    privacy: string;
    privacyNote: string;
    copyright: string;
    backToTop: string;
  };
};

export const translations: Record<Language, HomeCopy> = {
  en: {
    pageTitle: "SEZHIYAM AI | Intelligent assistance for everyone",
    brandHomeLabel: "SEZHIYAM AI home",
    skipToContent: "Skip to main content",
    languageSelectorLabel: "Choose language",
    switchToEnglish: "Switch language to English",
    switchToTamil: "மொழியைத் தமிழுக்கு மாற்று",
    mainNavigationLabel: "Main navigation",
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      accessibility: "Accessibility",
      signLanguage: "ISL Communication Assistant",
      getStarted: "Get started",
    },
    hero: {
      eyebrow: "A more human kind of help",
      title: "Empowering lives through intelligent assistance.",
      description:
        "One platform. Multiple possibilities. Discover government support, affordable healthcare, educational opportunities and charitable assistance with AI-powered guidance.",
      explore: "Explore assistance",
      discover: "Discover SEZHIYAM AI",
      visualLabel: "Support, brought together",
      visualTitle: "The right next step starts here.",
      visualDescription: "One thoughtful place to explore the help around you.",
      visualCategories: [
        "Government schemes",
        "Healthcare",
        "Education",
        "Charitable support",
      ],
      visualNote: "Guidance designed around people",
    },
    categories: {
      eyebrow: "One platform, many paths",
      title: "Support for every part of life.",
      description:
        "Explore essential assistance in one welcoming place, with clear next steps for you and your family.",
      exploreLabel: "Explore category",
      items: [
        {
          title: "Government schemes",
          description:
            "Find central and state schemes that may fit your circumstances.",
        },
        {
          title: "Healthcare",
          description:
            "Explore nearby hospitals and understand the care they provide.",
        },
        {
          title: "Education and scholarships",
          description:
            "Discover scholarships, learning support and relevant institutions.",
        },
        {
          title: "Charitable support",
          description:
            "Find NGOs and community organisations offering meaningful support.",
        },
      ],
    },
    how: {
      eyebrow: "A clearer way forward",
      title: "Help that starts with you.",
      description:
        "No complicated forms to begin. Just a simple path from what you need to what you can explore.",
      steps: [
        {
          title: "Tell us what you need",
          description:
            "Share a little about your situation and the kind of support you are looking for.",
        },
        {
          title: "AI finds relevant paths",
          description:
            "Specialised AI agents are designed to connect your needs with relevant assistance.",
        },
        {
          title: "Explore your next steps",
          description:
            "Review useful options, understand what to do next and visit the original source.",
        },
      ],
    },
    intelligence: {
      eyebrow: "Thoughtfully AI-powered",
      title: "More than a search. A connected picture.",
      description:
        "Specialised AI capabilities are planned to make complex assistance easier to find and understand.",
      items: [
        {
          title: "Personalised recommendations",
          description:
            "Surface potentially relevant support around a person's needs and circumstances.",
        },
        {
          title: "Specialised AI agents",
          description:
            "Dedicated agents are planned for schemes, healthcare, education and community support.",
        },
        {
          title: "Scheme monitoring",
          description:
            "Help track schemes as information changes, with clear update details.",
        },
        {
          title: "Verified information",
          description:
            "Make official sources and verification details easy to find and understand.",
        },
      ],
      note: "AI guidance is in development. It does not make eligibility decisions.",
    },
    accessibility: {
      eyebrow: "Built for more people",
      title: "Access should never be a barrier.",
      description:
        "Language and inclusive design belong at the heart of assistance, not at the edges.",
      availableLabel: "Available in this demo",
      plannedLabel: "Planned, not yet available",
      partialLabel: "Interface available; AI features not connected",
      items: [
        {
          title: "English",
          description: "Explore the complete homepage in English.",
          status: "available",
        },
        {
          title: "தமிழ்",
          description: "Explore the complete homepage in Tamil.",
          status: "available",
        },
        {
          title: "Indian Sign Language communication",
          description:
            "A local camera preview and text/voice input are available. Validated ISL recognition and AI responses are not connected.",
          status: "partial",
        },
        {
          title: "Tamil and English voice assistance",
          description:
            "Browser speech-to-text may be available for message entry; support and audio privacy depend on your browser.",
          status: "partial",
        },
      ],
      note:
        "The camera preview stays in this page and is not recorded or uploaded by this interface. Validated sign recognition, AI messaging and ISL responses are not connected.",
    },
    signLanguage: {
      eyebrow: "Accessible communication",
      title: "ISL Communication Assistant",
      description:
        "A camera preview with text and voice input. This page does not translate signs; validated ISL recognition and an AI response service are not connected yet.",
      camera: {
        start: "Start Camera",
        stop: "Stop Camera",
        starting: "Starting camera…",
        activeLabel: "Camera on",
        inactiveLabel: "Camera off",
        previewLabel: "Camera preview",
        inactive: "Camera is off. Choose Start Camera to request access.",
        switchLabel: "Choose camera",
        fallbackName: "Camera",
        noOtherCameras: "No additional cameras detected.",
        permissionDenied:
          "Camera permission was denied. Allow access in your browser settings, then try again.",
        noCamera:
          "No camera was found. Connect a webcam or check your phone camera.",
        cameraBusy:
          "The camera is unavailable or in use by another app. Close other camera apps and try again.",
        insecure: "Camera access requires HTTPS or localhost.",
        unavailable: "Camera access is not supported by this browser.",
        selectedCameraUnavailable:
          "That camera is unavailable. Choose another camera or restart the preview.",
        previewError: "The camera opened, but its preview could not be played.",
        devicesError:
          "The camera is running, but the available camera list could not be loaded.",
        genericError:
          "Could not start the camera. Check browser permissions and try again.",
      },
      recognition: {
        title: "Recognised Text",
        unavailable: "ISL sign recognition is not connected.",
        description:
          "The camera is only a local preview. This page does not interpret signs.",
        empty:
          "Recognised text will appear here only after a validated ISL model is integrated.",
      },
      composer: {
        title: "Text and voice fallback",
        label: "Type a message",
        placeholder:
          "Ask about government schemes, healthcare, education or community support…",
        send: "Send Message",
        notSent:
          "Not sent: SEZHIYAM AI messaging is not connected. Your text remains on this page.",
        voiceStart: "Speak message",
        voiceStop: "Stop voice input",
        voiceUnavailable:
          "Voice input is not supported in this browser. You can type your message instead.",
        voiceError:
          "Voice input could not start or ended unexpectedly. Check your microphone and browser permissions.",
        voicePrivacy:
          "Browser speech recognition may process audio under your browser provider’s privacy policy. Review it before using voice input.",
        listening: "Listening for speech…",
      },
      response: {
        title: "AI Response",
        noResponse:
          "No AI service is connected, so no response has been generated.",
        textMode: "Text response",
        signMode: "ISL response",
        textUnavailable:
          "English and Tamil text replies will be available after an AI messaging service is connected.",
        signUnavailable:
          "ISL response generation needs a validated translation system and verified sign media or an ISL avatar.",
      },
      privacy: {
        title: "Camera privacy",
        description:
          "Camera access is requested only after you choose Start Camera. Video is previewed in this page only; this interface does not record, upload or save it. Choose Stop Camera to release access.",
      },
    },
    trust: {
      eyebrow: "Clarity builds confidence",
      title: "Helpful information should show its work.",
      description:
        "People deserve to know where information comes from, when it was checked and what still needs confirmation.",
      items: [
        {
          title: "Authorised sources",
          description:
            "Link assistance details back to relevant official or authorised sources.",
        },
        {
          title: "Last verified dates",
          description:
            "Show when information was last reviewed, so its freshness is clear.",
        },
        {
          title: "Scheme updates",
          description:
            "Make new, changed and discontinued scheme information easier to track.",
        },
        {
          title: "Transparent guidance",
          description:
            "Explain next steps and distinguish helpful guidance from official decisions.",
        },
      ],
      note:
        "This is a frontend prototype. Verified scheme, hospital and education data are not connected yet.",
    },
    feedback: {
      eyebrow: "Made better by listening",
      title: "A more inclusive future starts with understanding.",
      description:
        "Your perspective matters. This prototype does not have a feedback form yet. For now, explore our accessibility commitments as we shape the platform.",
      action: "Explore accessibility",
    },
    footer: {
      aboutTitle: "About SEZHIYAM AI",
      aboutDescription:
        "A people-first platform being built to make essential assistance easier to discover and understand.",
      servicesTitle: "Services",
      accessibilityTitle: "Accessibility",
      contact: "Contact",
      privacy: "Privacy policy",
      privacyNote:
        "This visual prototype does not collect or store personal information. Contact details and a full privacy policy are not connected yet.",
      copyright: "© 2026 SEZHIYAM AI. Built for a more inclusive tomorrow.",
      backToTop: "Back to top",
    },
  },
  ta: {
    pageTitle: "செழியம் AI | அனைவருக்கும் அறிவார்ந்த உதவி",
    brandHomeLabel: "செழியம் AI முகப்பு",
    skipToContent: "முக்கிய உள்ளடக்கத்திற்குச் செல்க",
    languageSelectorLabel: "மொழியைத் தேர்ந்தெடுக்கவும்",
    switchToEnglish: "மொழியை ஆங்கிலத்திற்கு மாற்று",
    switchToTamil: "மொழியைத் தமிழுக்கு மாற்று",
    mainNavigationLabel: "முக்கிய வழிசெலுத்தல்",
    nav: {
      home: "முகப்பு",
      about: "எங்களைப் பற்றி",
      services: "சேவைகள்",
      accessibility: "அணுகல்தன்மை",
      signLanguage: "சைகை மொழித் தொடர்பு உதவியாளர்",
      getStarted: "தொடங்குங்கள்",
    },
    hero: {
      eyebrow: "மனிதநேயமான உதவி",
      title: "அறிவார்ந்த உதவியால் வாழ்க்கையை மேம்படுத்துவோம்.",
      description:
        "ஒரே தளம். பல வாய்ப்புகள். அரசு ஆதரவு, குறைந்த செலவிலான சுகாதாரம், கல்வி வாய்ப்புகள் மற்றும் தொண்டு உதவிகளை AI வழிகாட்டுதலுடன் கண்டறியுங்கள்.",
      explore: "உதவிகளை ஆராயுங்கள்",
      discover: "செழியம் AI பற்றி அறிக",
      visualLabel: "ஒரே இடத்தில் பல உதவிகள்",
      visualTitle: "உங்கள் அடுத்த சரியான படி இங்கே தொடங்குகிறது.",
      visualDescription:
        "உங்களைச் சுற்றியுள்ள உதவிகளை ஆராய்வதற்கான ஒரே எளிய இடம்.",
      visualCategories: [
        "அரசுத் திட்டங்கள்",
        "சுகாதாரம்",
        "கல்வி",
        "தொண்டு உதவி",
      ],
      visualNote: "மக்களை மையமாகக் கொண்ட வழிகாட்டுதல்",
    },
    categories: {
      eyebrow: "ஒரே தளம், பல வழிகள்",
      title: "வாழ்க்கையின் ஒவ்வொரு கட்டத்திற்கும் உதவி.",
      description:
        "உங்களுக்கும் உங்கள் குடும்பத்திற்கும் அடுத்த படிகளைத் தெளிவாகக் காட்டும் ஒரே வரவேற்கத்தக்க இடத்தில் அத்தியாவசிய உதவிகளை ஆராயுங்கள்.",
      exploreLabel: "இந்தப் பிரிவை ஆராயுங்கள்",
      items: [
        {
          title: "அரசுத் திட்டங்கள்",
          description:
            "உங்கள் சூழ்நிலைக்குப் பொருந்தக்கூடிய மத்திய மற்றும் மாநிலத் திட்டங்களைக் கண்டறியுங்கள்.",
        },
        {
          title: "சுகாதாரம்",
          description:
            "அருகிலுள்ள மருத்துவமனைகளையும் அவை வழங்கும் சிகிச்சைகளையும் அறியுங்கள்.",
        },
        {
          title: "கல்வி மற்றும் உதவித்தொகைகள்",
          description:
            "கல்வி உதவித்தொகைகள், கற்றல் ஆதரவு மற்றும் தொடர்புடைய கல்வி நிறுவனங்களைக் கண்டறியுங்கள்.",
        },
        {
          title: "தொண்டு உதவி",
          description:
            "ஆதரவு வழங்கும் தன்னார்வத் தொண்டு நிறுவனங்கள் மற்றும் சமூக அமைப்புகளைக் கண்டறியுங்கள்.",
        },
      ],
    },
    how: {
      eyebrow: "தெளிவான அடுத்த படி",
      title: "உங்களிடமிருந்து தொடங்கும் உதவி.",
      description:
        "தொடங்குவதற்கு சிக்கலான படிவங்கள் தேவையில்லை. உங்கள் தேவையிலிருந்து நீங்கள் ஆராயக்கூடிய உதவிவரை எளிய வழி.",
      steps: [
        {
          title: "உங்கள் தேவையைச் சொல்லுங்கள்",
          description:
            "உங்கள் சூழ்நிலையையும் நீங்கள் தேடும் உதவியையும் சுருக்கமாகப் பகிருங்கள்.",
        },
        {
          title: "AI பொருத்தமான வழிகளைக் கண்டறியும்",
          description:
            "சிறப்புப் பணிகளுக்காக உருவாக்கப்படும் AI முகவர்கள் உங்கள் தேவைகளுக்குப் பொருத்தமான உதவிகளைக் கண்டறிய வடிவமைக்கப்பட்டுள்ளன.",
        },
        {
          title: "அடுத்த படிகளை ஆராயுங்கள்",
          description:
            "பயனுள்ள வாய்ப்புகளைப் பார்த்து, அடுத்து என்ன செய்யலாம் என்பதை அறிந்து, அசல் தகவல் மூலத்தைப் பார்வையிடுங்கள்.",
        },
      ],
    },
    intelligence: {
      eyebrow: "கவனமாக வடிவமைக்கப்படும் AI",
      title: "தேடலைத் தாண்டி, முழுமையான பார்வை.",
      description:
        "சிக்கலான உதவிகளை எளிதில் கண்டறிந்து புரிந்துகொள்ளச் செய்யும் சிறப்புப் AI வசதிகள் திட்டமிடப்பட்டுள்ளன.",
      items: [
        {
          title: "தனிப்பயன் பரிந்துரைகள்",
          description:
            "ஒருவரின் தேவைகள் மற்றும் சூழ்நிலைக்குப் பொருந்தக்கூடிய உதவிகளை முன்வைத்தல்.",
        },
        {
          title: "சிறப்புப் பணிகளுக்கான AI முகவர்கள்",
          description:
            "திட்டங்கள், சுகாதாரம், கல்வி மற்றும் சமூக உதவிக்கென தனித்தனி முகவர்கள் உருவாக்கத் திட்டமிடப்பட்டுள்ளன.",
        },
        {
          title: "திட்டங்களைக் கண்காணித்தல்",
          description:
            "தகவல் மாறும்போது திட்டங்களில் ஏற்படும் புதுப்பிப்புகளைத் தெளிவாகக் கண்காணிக்க உதவுதல்.",
        },
        {
          title: "சரிபார்க்கப்பட்ட தகவல்",
          description:
            "அதிகாரப்பூர்வ தகவல் மூலங்களையும் சரிபார்ப்பு விவரங்களையும் எளிதாகக் கண்டறிய உதவுதல்.",
        },
      ],
      note:
        "AI வழிகாட்டுதல் உருவாக்கத்தில் உள்ளது. தகுதி குறித்த இறுதி முடிவுகளை இது எடுக்காது.",
    },
    accessibility: {
      eyebrow: "அனைவருக்காகவும்",
      title: "அணுகல்தன்மை ஒருபோதும் தடையாக இருக்கக் கூடாது.",
      description:
        "மொழியும் உள்ளடக்கிய வடிவமைப்பும் உதவியின் மையத்தில் இருக்க வேண்டும்; ஓரத்தில் அல்ல.",
      availableLabel: "இந்த டெமோவில் கிடைக்கிறது",
      plannedLabel: "திட்டமிடப்பட்டுள்ளது; இன்னும் கிடைக்கவில்லை",
      partialLabel: "இடைமுகம் உள்ளது; AI வசதிகள் இணைக்கப்படவில்லை",
      items: [
        {
          title: "ஆங்கிலம்",
          description: "முகப்புப் பக்கத்தை ஆங்கிலத்தில் பாருங்கள்.",
          status: "available",
        },
        {
          title: "தமிழ்",
          description: "முகப்புப் பக்கத்தைத் தமிழில் பாருங்கள்.",
          status: "available",
        },
        {
          title: "இந்திய சைகை மொழித் தொடர்பு",
          description:
            "உள்ளூர் கேமரா முன்னோட்டமும் உரை/குரல் உள்ளீடும் கிடைக்கும். சரிபார்க்கப்பட்ட சைகை அறிதலும் AI பதில்களும் இன்னும் இணைக்கப்படவில்லை.",
          status: "partial",
        },
        {
          title: "தமிழ் மற்றும் ஆங்கிலக் குரல் உதவி",
          description:
            "செய்தியை உள்ளிட உலாவியின் குரல்-உரை வசதி கிடைக்கலாம்; ஆதரவும் ஒலி தனியுரிமையும் உலாவியைப் பொறுத்தது.",
          status: "partial",
        },
      ],
      note:
        "கேமரா முன்னோட்டம் இந்தப் பக்கத்திலேயே இருக்கும்; இந்த இடைமுகம் அதை பதிவு செய்யவோ பதிவேற்றவோ செய்யாது. சரிபார்க்கப்பட்ட சைகை அறிதல், AI செய்தி சேவை மற்றும் ISL பதில்கள் இன்னும் இணைக்கப்படவில்லை.",
    },
    signLanguage: {
      eyebrow: "அனைவரையும் உள்ளடக்கும் தொடர்பு",
      title: "இந்திய சைகை மொழித் தொடர்பு உதவியாளர்",
      description:
        "உரை மற்றும் குரல் உள்ளீட்டுடன் கேமரா முன்னோட்ட இடைமுகம். சரிபார்க்கப்பட்ட ISL அறிதலும் AI பதில் சேவையும் இணைக்கப்படும் வரை இந்தப் பக்கம் சைகைகளை மொழிபெயர்க்காது.",
      camera: {
        start: "கேமராவைத் தொடங்கு",
        stop: "கேமராவை நிறுத்து",
        starting: "கேமரா தொடங்குகிறது…",
        activeLabel: "கேமரா இயங்குகிறது",
        inactiveLabel: "கேமரா முடக்கப்பட்டுள்ளது",
        previewLabel: "கேமரா முன்னோட்டம்",
        inactive:
          "கேமரா முடக்கப்பட்டுள்ளது. அனுமதி கோர, கேமராவைத் தொடங்கு என்பதைத் தேர்ந்தெடுக்கவும்.",
        switchLabel: "கேமராவைத் தேர்ந்தெடுக்கவும்",
        fallbackName: "கேமரா",
        noOtherCameras: "கூடுதல் கேமராக்கள் எதுவும் கண்டறியப்படவில்லை.",
        permissionDenied:
          "கேமரா அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதித்து மீண்டும் முயற்சிக்கவும்.",
        noCamera:
          "கேமரா எதுவும் இல்லை. வெப்கேமை இணைக்கவும் அல்லது கைப்பேசி கேமராவைச் சரிபார்க்கவும்.",
        cameraBusy:
          "கேமரா கிடைக்கவில்லை அல்லது வேறொரு செயலியில் பயன்பாட்டில் உள்ளது. மற்ற கேமரா செயலிகளை மூடிவிட்டு மீண்டும் முயற்சிக்கவும்.",
        insecure: "கேமராவைப் பயன்படுத்த HTTPS அல்லது localhost தேவை.",
        unavailable: "இந்த உலாவியில் கேமரா வசதி ஆதரிக்கப்படவில்லை.",
        selectedCameraUnavailable:
          "தேர்ந்தெடுத்த கேமரா கிடைக்கவில்லை. வேறொரு கேமராவைத் தேர்ந்தெடுக்கவும் அல்லது முன்னோட்டத்தை மீண்டும் தொடங்கவும்.",
        previewError:
          "கேமரா திறந்தது; ஆனால் முன்னோட்டத்தை இயக்க முடியவில்லை.",
        devicesError:
          "கேமரா இயங்குகிறது; கிடைக்கும் கேமராக்களின் பட்டியலை ஏற்ற முடியவில்லை.",
        genericError:
          "கேமராவைத் தொடங்க முடியவில்லை. உலாவி அனுமதிகளைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
      },
      recognition: {
        title: "அறியப்பட்ட உரை",
        unavailable: "இந்திய சைகை மொழி அறிதல் இணைக்கப்படவில்லை.",
        description:
          "கேமரா உள்ளூரில் முன்னோட்டமாக மட்டுமே காட்டப்படுகிறது. இந்தப் பக்கம் சைகைகளைப் புரிந்துகொள்ளாது.",
        empty:
          "சரிபார்க்கப்பட்ட ISL மாதிரி இணைக்கப்பட்ட பிறகே அறியப்பட்ட உரை இங்கே தோன்றும்.",
      },
      composer: {
        title: "உரை மற்றும் குரல் மாற்று வழி",
        label: "செய்தியைத் தட்டச்சு செய்யவும்",
        placeholder:
          "அரசுத் திட்டங்கள், சுகாதாரம், கல்வி அல்லது சமூக உதவி பற்றி கேளுங்கள்…",
        send: "செய்தியை அனுப்பு",
        notSent:
          "அனுப்பப்படவில்லை: செழியம் AI செய்தி சேவை இணைக்கப்படவில்லை. உங்கள் உரை இந்தப் பக்கத்திலேயே இருக்கும்.",
        voiceStart: "குரல் செய்தி",
        voiceStop: "குரல் உள்ளீட்டை நிறுத்து",
        voiceUnavailable:
          "இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை. செய்தியைத் தட்டச்சு செய்யலாம்.",
        voiceError:
          "குரல் உள்ளீட்டைத் தொடங்க முடியவில்லை அல்லது எதிர்பாராதவிதமாக நிறுத்தப்பட்டது. மைக்ரோஃபோன் மற்றும் உலாவி அனுமதிகளைச் சரிபார்க்கவும்.",
        voicePrivacy:
          "உலாவியின் குரல் அறிதல் ஒலியை உலாவி வழங்குநரின் தனியுரிமைக் கொள்கைப்படி செயலாக்கலாம். குரல் உள்ளீட்டைப் பயன்படுத்தும் முன் அதைப் பாருங்கள்.",
        listening: "குரலைக் கேட்கிறது…",
      },
      response: {
        title: "AI பதில்",
        noResponse:
          "AI சேவை இணைக்கப்படாததால் எந்தப் பதிலும் உருவாக்கப்படவில்லை.",
        textMode: "உரைப் பதில்",
        signMode: "ISL பதில்",
        textUnavailable:
          "AI செய்தி சேவை இணைக்கப்பட்ட பிறகே தமிழ் மற்றும் ஆங்கில உரைப் பதில்கள் கிடைக்கும்.",
        signUnavailable:
          "ISL பதில்களுக்கு சரிபார்க்கப்பட்ட மொழிபெயர்ப்பு அமைப்பும் சரிபார்க்கப்பட்ட சைகை ஊடகம் அல்லது ISL அவதாரமும் தேவை.",
      },
      privacy: {
        title: "கேமரா தனியுரிமை",
        description:
          "கேமராவைத் தொடங்கு என்பதைத் தேர்ந்தெடுத்த பிறகே அனுமதி கோரப்படும். காணொளி இந்தப் பக்கத்தில் மட்டுமே முன்னோட்டமாகக் காட்டப்படும்; இந்த இடைமுகம் அதை பதிவு செய்யவோ, பதிவேற்றவோ, சேமிக்கவோ செய்யாது. அணுகலை நிறுத்த கேமராவை நிறுத்து என்பதைத் தேர்ந்தெடுக்கவும்.",
      },
    },
    trust: {
      eyebrow: "தெளிவு நம்பிக்கையை உருவாக்கும்",
      title: "தகவலின் மூலத்தை அறிந்துகொள்ளுங்கள்.",
      description:
        "தகவல் எங்கிருந்து வருகிறது, எப்போது சரிபார்க்கப்பட்டது, எவை இன்னும் உறுதிப்படுத்தப்பட வேண்டும் என்பதை மக்கள் அறிய வேண்டும்.",
      items: [
        {
          title: "அங்கீகரிக்கப்பட்ட தகவல் மூலங்கள்",
          description:
            "உதவித் தகவல்களைத் தொடர்புடைய அதிகாரப்பூர்வ அல்லது அங்கீகரிக்கப்பட்ட மூலங்களுடன் இணைத்தல்.",
        },
        {
          title: "கடைசியாகச் சரிபார்த்த தேதி",
          description:
            "தகவல் எப்போது கடைசியாக ஆய்வு செய்யப்பட்டது என்பதைக் காட்டுதல்.",
        },
        {
          title: "திட்டப் புதுப்பிப்புகள்",
          description:
            "புதிய, மாற்றப்பட்ட மற்றும் நிறுத்தப்பட்ட திட்டத் தகவல்களைக் கண்காணிக்க உதவுதல்.",
        },
        {
          title: "வெளிப்படையான வழிகாட்டுதல்",
          description:
            "அடுத்த படிகளை விளக்கி, வழிகாட்டுதலையும் அதிகாரப்பூர்வ முடிவுகளையும் தெளிவாக வேறுபடுத்துதல்.",
        },
      ],
      note:
        "இது முன்பக்க வடிவமைப்பு முன்னோட்டம். சரிபார்க்கப்பட்ட திட்டம், மருத்துவமனை மற்றும் கல்வித் தரவுகள் இன்னும் இணைக்கப்படவில்லை.",
    },
    feedback: {
      eyebrow: "உங்கள் கருத்தால் மேம்படும்",
      title: "அனைவரையும் உள்ளடக்கும் எதிர்காலம் புரிதலிலிருந்து தொடங்குகிறது.",
      description:
        "உங்கள் கருத்து முக்கியம். இந்த முன்னோட்டத்தில் கருத்துப் படிவம் இன்னும் இல்லை. தளத்தை உருவாக்கும் வரை, அணுகல்தன்மைக்கான எங்கள் உறுதிப்பாடுகளைப் பாருங்கள்.",
      action: "அணுகல்தன்மையைப் பாருங்கள்",
    },
    footer: {
      aboutTitle: "செழியம் AI பற்றி",
      aboutDescription:
        "அத்தியாவசிய உதவிகளை எளிதில் கண்டறிந்து புரிந்துகொள்ள மக்களுக்கு உதவ உருவாக்கப்படும் தளம்.",
      servicesTitle: "சேவைகள்",
      accessibilityTitle: "அணுகல்தன்மை",
      contact: "தொடர்பு",
      privacy: "தனியுரிமைக் கொள்கை",
      privacyNote:
        "இந்த வடிவமைப்பு முன்னோட்டம் தனிப்பட்ட தகவல்களைச் சேகரிக்கவோ சேமிக்கவோ செய்யாது. தொடர்பு விவரங்களும் முழுமையான தனியுரிமைக் கொள்கையும் இன்னும் இணைக்கப்படவில்லை.",
      copyright:
        "© 2026 செழியம் AI. அனைவரையும் உள்ளடக்கும் நாளைக்காக உருவாக்கப்படுகிறது.",
      backToTop: "மேலே செல்லுங்கள்",
    },
  },
};
