import type { Language } from "@/lib/translations";

export type ServicePageKey =
  | "government"
  | "healthcare"
  | "education"
  | "charity";

type ServicePageCopy = {
  eyebrow: string;
  title: string;
  description: string;
  stepsTitle: string;
  steps: { title: string; description: string }[];
  resourcesTitle: string;
  sourceLink: string;
  sourcePending: string;
  sourceVerified: string;
  sourceNote: string;
  note: string;
};

export const servicePageCopy: Record<
  Language,
  Record<ServicePageKey, ServicePageCopy>
> = {
  en: {
    government: {
      eyebrow: "Government support",
      title: "Government schemes",
      description:
        "Explore starting points for central and Tamil Nadu government support. Check each scheme's latest eligibility, application process and deadlines with the responsible authority.",
      stepsTitle: "A clearer way to explore support",
      steps: [
        {
          title: "Start with your circumstances",
          description:
            "Consider your location, household, work, income and the kind of support you need.",
        },
        {
          title: "Check requirements at the source",
          description:
            "Eligibility, documents and application windows differ. Confirm current details with the responsible department.",
        },
        {
          title: "Keep a record of next steps",
          description:
            "Save the official information and note any documents or follow-up the department requests.",
        },
      ],
      resourcesTitle: "Government information starting points",
      sourceLink: "Visit source",
      sourcePending: "Source review pending",
      sourceVerified: "Source verified",
      sourceNote:
        "These directory links are starting points, not confirmation of a scheme or eligibility. Some entries are still being reviewed; verify information directly with the responsible authority.",
      note:
        "SEZHIYAM AI is a prototype. Scheme matching and eligibility checks are not connected.",
    },
    healthcare: {
      eyebrow: "Care and wellbeing",
      title: "Healthcare",
      description:
        "Find reliable starting points for understanding public healthcare services and the care available in your area. Confirm services and access directly with the provider.",
      stepsTitle: "Finding the right care",
      steps: [
        {
          title: "Identify the care you need",
          description:
            "Think about the type of service, location and any accessibility or language needs.",
        },
        {
          title: "Check availability and costs",
          description:
            "Contact the hospital or health authority to confirm services, eligibility, appointments and charges.",
        },
        {
          title: "Use trusted health advice",
          description:
            "For personal medical concerns, speak to a qualified healthcare professional or local health service.",
        },
      ],
      resourcesTitle: "Healthcare information starting point",
      sourceLink: "Visit source",
      sourcePending: "Source review pending",
      sourceVerified: "Source verified",
      sourceNote:
        "The listed portal is a candidate information source. Its ownership and current contents have not yet been verified in this directory.",
      note:
        "This page provides general discovery guidance and is not medical advice or an emergency service.",
    },
    education: {
      eyebrow: "Learning opportunities",
      title: "Education and scholarships",
      description:
        "Explore a starting point for scholarship information and plan what to check before applying. Current awards, eligibility and deadlines are set by their respective providers.",
      stepsTitle: "Prepare to explore opportunities",
      steps: [
        {
          title: "Find opportunities for your course",
          description:
            "Check the study level, institution, subject and location covered by an opportunity.",
        },
        {
          title: "Review eligibility and documents",
          description:
            "Requirements may include academic records, income details or other supporting documents.",
        },
        {
          title: "Confirm the current deadline",
          description:
            "Use the provider's official instructions to confirm dates and submit an application.",
        },
      ],
      resourcesTitle: "Scholarship information starting point",
      sourceLink: "Visit source",
      sourcePending: "Source review pending",
      sourceVerified: "Source verified",
      sourceNote:
        "The listed portal is a candidate information source. Verify the programme, eligibility and dates with the responsible authority.",
      note:
        "Scholarship discovery and application support are not connected to this prototype.",
    },
    charity: {
      eyebrow: "Community and charitable support",
      title: "Charitable support",
      description:
        "Learn how to look for community organisations and charitable assistance. Contact an organisation directly to confirm the help it offers and any conditions.",
      stepsTitle: "Explore support with confidence",
      steps: [
        {
          title: "Describe the kind of help you need",
          description:
            "Consider whether you are seeking food, shelter, learning, health or other community support.",
        },
        {
          title: "Check the organisation carefully",
          description:
            "Confirm its identity, location, programme details and contact information independently.",
        },
        {
          title: "Understand the terms before sharing",
          description:
            "Ask what support is available and avoid sharing sensitive information unless you understand why it is needed.",
        },
      ],
      resourcesTitle: "Before you accept support",
      sourceLink: "Check organisation",
      sourcePending: "Check independently",
      sourceVerified: "Check independently",
      sourceNote:
        "SEZHIYAM AI does not currently maintain a verified directory of charitable organisations.",
      note:
        "Charity matching and referrals are not connected. For immediate danger, contact local emergency services.",
    },
  },
  ta: {
    government: {
      eyebrow: "அரசு ஆதரவு",
      title: "அரசுத் திட்டங்கள்",
      description:
        "மத்திய மற்றும் தமிழ்நாடு அரசு ஆதரவுக்கான தொடக்கத் தகவல்களை ஆராயுங்கள். ஒவ்வொரு திட்டத்தின் தற்போதைய தகுதி, விண்ணப்ப முறை மற்றும் காலக்கெடுவை சம்பந்தப்பட்ட அதிகாரியிடம் உறுதிப்படுத்துங்கள்.",
      stepsTitle: "ஆதரவைத் தெளிவாக ஆராயுங்கள்",
      steps: [
        {
          title: "உங்கள் சூழ்நிலையிலிருந்து தொடங்குங்கள்",
          description:
            "உங்கள் இருப்பிடம், குடும்பம், வேலை, வருமானம் மற்றும் தேவைப்படும் உதவியைப் பரிசீலியுங்கள்.",
        },
        {
          title: "தேவைகளை அதிகாரப்பூர்வ மூலத்தில் சரிபாருங்கள்",
          description:
            "தகுதி, ஆவணங்கள் மற்றும் விண்ணப்பக் காலங்கள் மாறுபடும். தற்போதைய விவரங்களை சம்பந்தப்பட்ட துறையிடம் உறுதிப்படுத்துங்கள்.",
        },
        {
          title: "அடுத்த படிகளைப் பதிவு செய்யுங்கள்",
          description:
            "அதிகாரப்பூர்வ தகவலைச் சேமித்து, துறை கோரும் ஆவணங்கள் அல்லது தொடர்நடவடிக்கைகளைக் குறித்துக்கொள்ளுங்கள்.",
        },
      ],
      resourcesTitle: "அரசுத் தகவலுக்கான தொடக்க இணைப்புகள்",
      sourceLink: "மூலத்தைப் பார்வையிடுங்கள்",
      sourcePending: "மூலச் சரிபார்ப்பு நிலுவையில்",
      sourceVerified: "மூலம் சரிபார்க்கப்பட்டது",
      sourceNote:
        "இந்த அடைவு இணைப்புகள் தொடக்கத் தகவல்கள் மட்டுமே; திட்டம் அல்லது தகுதியை உறுதிப்படுத்துபவை அல்ல. சில பதிவுகள் இன்னும் சரிபார்க்கப்படுகின்றன; சம்பந்தப்பட்ட அதிகாரியிடம் நேரடியாக உறுதிப்படுத்துங்கள்.",
      note:
        "செழியம் AI ஒரு முன்மாதிரி. திட்டப் பொருத்தமும் தகுதிச் சரிபார்ப்பும் இன்னும் இணைக்கப்படவில்லை.",
    },
    healthcare: {
      eyebrow: "சுகாதாரமும் நலவாழ்வும்",
      title: "சுகாதாரம்",
      description:
        "பொது சுகாதாரச் சேவைகள் மற்றும் உங்கள் பகுதியில் கிடைக்கும் சிகிச்சைகள் பற்றிய நம்பகமான தொடக்கத் தகவல்களை அறியுங்கள். சேவைகளையும் அணுகலையும் வழங்குநரிடம் உறுதிப்படுத்துங்கள்.",
      stepsTitle: "சரியான சிகிச்சையைக் கண்டறிதல்",
      steps: [
        {
          title: "தேவையான சிகிச்சையை அடையாளம் காணுங்கள்",
          description:
            "சேவை வகை, இருப்பிடம் மற்றும் அணுகல்தன்மை அல்லது மொழித் தேவைகளைப் பரிசீலியுங்கள்.",
        },
        {
          title: "கிடைப்பையும் செலவையும் சரிபாருங்கள்",
          description:
            "சேவைகள், தகுதி, சந்திப்புகள் மற்றும் கட்டணங்களை மருத்துவமனை அல்லது சுகாதாரத் துறையிடம் உறுதிப்படுத்துங்கள்.",
        },
        {
          title: "நம்பகமான மருத்துவ ஆலோசனையைப் பெறுங்கள்",
          description:
            "தனிப்பட்ட உடல்நலக் கவலைகளுக்கு தகுதியான சுகாதார நிபுணர் அல்லது உள்ளூர் சுகாதாரச் சேவையிடம் பேசுங்கள்.",
        },
      ],
      resourcesTitle: "சுகாதாரத் தகவலுக்கான தொடக்க இணைப்பு",
      sourceLink: "மூலத்தைப் பார்வையிடுங்கள்",
      sourcePending: "மூலச் சரிபார்ப்பு நிலுவையில்",
      sourceVerified: "மூலம் சரிபார்க்கப்பட்டது",
      sourceNote:
        "பட்டியலிடப்பட்ட இணையதளம் பரிசீலனையில் உள்ள தகவல் மூலம். இதன் உரிமையும் தற்போதைய உள்ளடக்கமும் இந்த அடைவில் இன்னும் சரிபார்க்கப்படவில்லை.",
      note:
        "இந்தப் பக்கம் பொதுவான தகவல் வழிகாட்டுதல் மட்டுமே; மருத்துவ ஆலோசனையோ அவசரச் சேவையோ அல்ல.",
    },
    education: {
      eyebrow: "கல்வி வாய்ப்புகள்",
      title: "கல்வி மற்றும் உதவித்தொகைகள்",
      description:
        "உதவித்தொகைத் தகவலுக்கான தொடக்க இணைப்புகளை ஆராய்ந்து, விண்ணப்பத்திற்கு முன் சரிபார்க்க வேண்டியவற்றைத் திட்டமிடுங்கள். தற்போதைய விருதுகள், தகுதி மற்றும் காலக்கெடுவை அந்தந்த வழங்குநர்கள் தீர்மானிக்கிறார்கள்.",
      stepsTitle: "வாய்ப்புகளை ஆராயத் தயாராகுங்கள்",
      steps: [
        {
          title: "உங்கள் படிப்புக்கான வாய்ப்புகளைக் கண்டறியுங்கள்",
          description:
            "ஒரு வாய்ப்பு எந்தப் படிநிலை, நிறுவனம், பாடம் மற்றும் இடத்திற்குப் பொருந்தும் எனச் சரிபாருங்கள்.",
        },
        {
          title: "தகுதியையும் ஆவணங்களையும் பாருங்கள்",
          description:
            "கல்விப் பதிவுகள், வருமான விவரங்கள் அல்லது பிற ஆதார ஆவணங்கள் தேவைப்படலாம்.",
        },
        {
          title: "தற்போதைய காலக்கெடுவை உறுதிப்படுத்துங்கள்",
          description:
            "வழங்குநரின் அதிகாரப்பூர்வ வழிமுறைகளைப் பயன்படுத்தி தேதிகளைச் சரிபார்த்து விண்ணப்பியுங்கள்.",
        },
      ],
      resourcesTitle: "உதவித்தொகைத் தகவலுக்கான தொடக்க இணைப்பு",
      sourceLink: "மூலத்தைப் பார்வையிடுங்கள்",
      sourcePending: "மூலச் சரிபார்ப்பு நிலுவையில்",
      sourceVerified: "மூலம் சரிபார்க்கப்பட்டது",
      sourceNote:
        "பட்டியலிடப்பட்ட இணையதளம் பரிசீலனையில் உள்ள தகவல் மூலம். திட்டம், தகுதி மற்றும் தேதிகளை சம்பந்தப்பட்ட அதிகாரியிடம் உறுதிப்படுத்துங்கள்.",
      note:
        "உதவித்தொகைத் தேடலும் விண்ணப்ப உதவியும் இந்த முன்மாதிரியில் இணைக்கப்படவில்லை.",
    },
    charity: {
      eyebrow: "சமூக மற்றும் தொண்டு உதவி",
      title: "தொண்டு உதவி",
      description:
        "சமூக அமைப்புகள் மற்றும் தொண்டு உதவிகளை எவ்வாறு தேடுவது என்பதை அறியுங்கள். வழங்கப்படும் உதவி மற்றும் நிபந்தனைகளை அந்த அமைப்பிடம் நேரடியாக உறுதிப்படுத்துங்கள்.",
      stepsTitle: "நம்பிக்கையுடன் உதவியை ஆராயுங்கள்",
      steps: [
        {
          title: "தேவையான உதவியை விவரியுங்கள்",
          description:
            "உணவு, தங்குமிடம், கல்வி, சுகாதாரம் அல்லது பிற சமூக ஆதரவு தேவையா எனப் பரிசீலியுங்கள்.",
        },
        {
          title: "அமைப்பை கவனமாகச் சரிபாருங்கள்",
          description:
            "அதன் அடையாளம், இருப்பிடம், திட்ட விவரங்கள் மற்றும் தொடர்புத் தகவலைத் தனியாக உறுதிப்படுத்துங்கள்.",
        },
        {
          title: "தகவலைப் பகிரும் முன் நிபந்தனைகளைப் புரிந்துகொள்ளுங்கள்",
          description:
            "என்ன உதவி கிடைக்கும் எனக் கேளுங்கள்; ஏன் தேவைப்படுகிறது என்பதைப் புரியாமல் முக்கியமான தனிப்பட்ட தகவல்களைப் பகிராதீர்கள்.",
        },
      ],
      resourcesTitle: "உதவியை ஏற்கும் முன்",
      sourceLink: "அமைப்பைச் சரிபாருங்கள்",
      sourcePending: "தனியாகச் சரிபாருங்கள்",
      sourceVerified: "தனியாகச் சரிபாருங்கள்",
      sourceNote:
        "தொண்டு அமைப்புகளுக்கான சரிபார்க்கப்பட்ட அடைவை செழியம் AI தற்போது பராமரிக்கவில்லை.",
      note:
        "தொண்டு உதவிப் பொருத்தமும் பரிந்துரைகளும் இணைக்கப்படவில்லை. உடனடி ஆபத்து என்றால் உள்ளூர் அவசரச் சேவைகளைத் தொடர்புகொள்ளுங்கள்.",
    },
  },
};
