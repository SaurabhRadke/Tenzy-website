import { cloudEnabled } from "@/lib/features";
import type { Metadata } from "next";

import { homePath, LANGUAGES, type PageLang } from "./i18n/languages";
import { launched } from "./launch";
import { HOME_LANGUAGES, pageMetadata } from "./seo";
import { site, storeLinks } from "./site";

// Title, description and structured data of the home page in each language that has its own URL.
const COPY = {
  en: {
    ogLocale: "en_IN",
    title: `${site.name} – Rent, tenant and PG manager for Indian property owners`,
    description: site.description,
    features: [
      "Floor-by-floor room and bed map",
      "Tenant profiles with ID photos and police verification status",
      "Rent tracking with part payments and receipts",
      "WhatsApp rent reminders in the tenant's language",
      "Nightly bookings, calendar and deposits for farmhouses and villas",
      "Electricity sub-meter readings and bill splitting",
      "Works offline, data stored on the phone",
    ],
  },
  hi: {
    ogLocale: "hi_IN",
    title: "टेन्ज़ी (Tenzy) – PG, हॉस्टल और किराया मैनेजमेंट ऐप",
    description: "PG, हॉस्टल, फ़्लैट और दुकान मालिकों के लिए किराया और किरायेदार ऐप: कमरे, किरायेदार, WhatsApp पर किराया रिमाइंडर, बिजली बिल। बिना इंटरनेट चलता है, 14 भारतीय भाषाओं में।",
    features: [
      "हर मंज़िल के कमरों और बिस्तरों का नक्शा",
      "ID फ़ोटो और पुलिस वेरिफ़िकेशन स्थिति के साथ किरायेदार प्रोफ़ाइल",
      "आंशिक भुगतान और रसीद के साथ किराये का हिसाब",
      "किरायेदार की भाषा में WhatsApp किराया रिमाइंडर",
      "बिजली सब-मीटर रीडिंग और बिल का बँटवारा",
      "बिना इंटरनेट चलता है, डेटा फ़ोन में रहता है",
    ],
  },
  mr: {
    ogLocale: "mr_IN",
    title: "टेन्झी (Tenzy) – PG, हॉस्टेल आणि भाडे व्यवस्थापन अ‍ॅप",
    description: "PG, हॉस्टेल, फ्लॅट आणि दुकान मालकांसाठी भाडे आणि भाडेकरू अ‍ॅप: खोल्या, भाडेकरू, WhatsApp वर भाडे स्मरणपत्र, वीज बिल. इंटरनेटशिवाय चालते, 14 भारतीय भाषांमध्ये.",
    features: [
      "प्रत्येक मजल्यावरील खोल्या आणि बेडचा नकाशा",
      "ID फोटो आणि पोलीस पडताळणीच्या स्थितीसह भाडेकरू प्रोफाइल",
      "अंशतः पेमेंट आणि पावतीसह भाड्याचा हिशेब",
      "भाडेकरूच्या भाषेत WhatsApp भाडे स्मरणपत्र",
      "वीज सब-मीटर रीडिंग आणि बिलाची विभागणी",
      "इंटरनेटशिवाय चालते, डेटा फोनमध्ये राहतो",
    ],
  },
  bn: {
    ogLocale: "bn_IN",
    title: "Tenzy – PG, হস্টেল ও ভাড়া ম্যানেজমেন্ট অ্যাপ",
    description: "PG, হস্টেল, ফ্ল্যাট ও দোকান মালিকদের জন্য ভাড়া ও ভাড়াটিয়া অ্যাপ: ঘর, ভাড়াটিয়া, WhatsApp-এ ভাড়ার রিমাইন্ডার, বিদ্যুৎ বিল। ইন্টারনেট ছাড়াই চলে, ১৪টি ভারতীয় ভাষায়।",
    features: [
      "তলা অনুযায়ী ঘর ও বেডের মানচিত্র",
      "পরিচয়পত্রের ছবি ও পুলিশ ভেরিফিকেশনের অবস্থাসহ ভাড়াটিয়া প্রোফাইল",
      "আংশিক পেমেন্ট ও রসিদসহ ভাড়ার হিসাব",
      "ভাড়াটিয়ার ভাষায় WhatsApp ভাড়ার রিমাইন্ডার",
      "বিদ্যুৎ সাব-মিটার রিডিং ও বিল ভাগ",
      "ইন্টারনেট ছাড়াই চলে, ডেটা ফোনে থাকে",
    ],
  },
  te: {
    ogLocale: "te_IN",
    title: "Tenzy – PG, హాస్టల్ & అద్దె నిర్వహణ యాప్",
    description: "PG, హాస్టల్, ఫ్లాట్ మరియు దుకాణ యజమానుల కోసం అద్దె, అద్దెదారుల యాప్: గదులు, అద్దెదారులు, WhatsApp అద్దె రిమైండర్లు, కరెంట్ బిల్లులు. ఇంటర్నెట్ లేకుండా పనిచేస్తుంది, 14 భారతీయ భాషల్లో.",
    features: [
      "అంతస్తు వారీగా గదులు, బెడ్‌ల మ్యాప్",
      "ID ఫోటోలు, పోలీస్ వెరిఫికేషన్ స్థితితో అద్దెదారు ప్రొఫైల్",
      "పాక్షిక చెల్లింపులు, రశీదులతో అద్దె లెక్క",
      "అద్దెదారు భాషలో WhatsApp అద్దె రిమైండర్లు",
      "కరెంట్ సబ్-మీటర్ రీడింగ్‌లు, బిల్లు పంపకం",
      "ఇంటర్నెట్ లేకుండా పనిచేస్తుంది, డేటా ఫోన్‌లోనే ఉంటుంది",
    ],
  },
  ta: {
    ogLocale: "ta_IN",
    title: "Tenzy – PG, ஹாஸ்டல் & வாடகை மேலாண்மை செயலி",
    description: "PG, ஹாஸ்டல், ஃப்ளாட், கடை உரிமையாளர்களுக்கான வாடகை மற்றும் வாடகைதாரர் செயலி: அறைகள், வாடகைதாரர்கள், WhatsApp வாடகை நினைவூட்டல், மின் கட்டணம். இணையம் இல்லாமல் இயங்கும், 14 இந்திய மொழிகளில்.",
    features: [
      "தளம் வாரியாக அறை, படுக்கை வரைபடம்",
      "அடையாள ஆவணப் படங்கள், காவல் சரிபார்ப்பு நிலையுடன் வாடகைதாரர் விவரம்",
      "பகுதி கட்டணம், ரசீதுகளுடன் வாடகைக் கணக்கு",
      "வாடகைதாரரின் மொழியில் WhatsApp வாடகை நினைவூட்டல்",
      "மின் சப்-மீட்டர் அளவீடு, கட்டணப் பிரிப்பு",
      "இணையம் இல்லாமல் இயங்கும், தரவு போனிலேயே இருக்கும்",
    ],
  },
  gu: {
    ogLocale: "gu_IN",
    title: "Tenzy – PG, હોસ્ટેલ અને ભાડું મેનેજમેન્ટ ઍપ",
    description: "PG, હોસ્ટેલ, ફ્લેટ અને દુકાન માલિકો માટે ભાડું અને ભાડૂત ઍપ: રૂમ, ભાડૂત, WhatsApp પર ભાડાનું રિમાઇન્ડર, વીજળી બિલ. ઇન્ટરનેટ વગર ચાલે, 14 ભારતીય ભાષાઓમાં.",
    features: [
      "દરેક માળના રૂમ અને બેડનો નકશો",
      "ID ફોટો અને પોલીસ વેરિફિકેશન સ્થિતિ સાથે ભાડૂત પ્રોફાઇલ",
      "આંશિક ચુકવણી અને રસીદ સાથે ભાડાનો હિસાબ",
      "ભાડૂતની ભાષામાં WhatsApp ભાડા રિમાઇન્ડર",
      "વીજળી સબ-મીટર રીડિંગ અને બિલની વહેંચણી",
      "ઇન્ટરનેટ વગર ચાલે, ડેટા ફોનમાં રહે",
    ],
  },
  ur: {
    ogLocale: "ur_IN",
    title: "Tenzy – PG، ہاسٹل اور کرایہ مینجمنٹ ایپ",
    description: "PG، ہاسٹل، فلیٹ اور دکان مالکان کے لیے کرایہ اور کرایہ دار ایپ: کمرے، کرایہ دار، WhatsApp پر کرائے کی یاد دہانی، بجلی کا بل۔ بغیر انٹرنیٹ چلتی ہے، 14 ہندوستانی زبانوں میں۔",
    features: [
      "ہر منزل کے کمروں اور بستروں کا نقشہ",
      "ID تصاویر اور پولیس ویریفیکیشن کی حالت کے ساتھ کرایہ دار پروفائل",
      "جزوی ادائیگی اور رسید کے ساتھ کرائے کا حساب",
      "کرایہ دار کی زبان میں WhatsApp کرایہ یاد دہانی",
      "بجلی سب میٹر ریڈنگ اور بل کی تقسیم",
      "بغیر انٹرنیٹ چلتی ہے، ڈیٹا فون میں رہتا ہے",
    ],
  },
  kn: {
    ogLocale: "kn_IN",
    title: "Tenzy – PG, ಹಾಸ್ಟೆಲ್ ಮತ್ತು ಬಾಡಿಗೆ ನಿರ್ವಹಣಾ ಆ್ಯಪ್",
    description: "PG, ಹಾಸ್ಟೆಲ್, ಫ್ಲಾಟ್ ಮತ್ತು ಅಂಗಡಿ ಮಾಲೀಕರಿಗಾಗಿ ಬಾಡಿಗೆ ಹಾಗೂ ಬಾಡಿಗೆದಾರರ ಆ್ಯಪ್: ಕೊಠಡಿಗಳು, ಬಾಡಿಗೆದಾರರು, WhatsApp ಬಾಡಿಗೆ ನೆನಪೋಲೆ, ವಿದ್ಯುತ್ ಬಿಲ್. ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ, 14 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ.",
    features: [
      "ಮಹಡಿವಾರು ಕೊಠಡಿ ಮತ್ತು ಬೆಡ್ ನಕ್ಷೆ",
      "ID ಫೋಟೋಗಳು ಮತ್ತು ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ ಸ್ಥಿತಿಯೊಂದಿಗೆ ಬಾಡಿಗೆದಾರರ ಪ್ರೊಫೈಲ್",
      "ಭಾಗಶಃ ಪಾವತಿ ಮತ್ತು ರಸೀದಿಗಳೊಂದಿಗೆ ಬಾಡಿಗೆ ಲೆಕ್ಕ",
      "ಬಾಡಿಗೆದಾರರ ಭಾಷೆಯಲ್ಲಿ WhatsApp ಬಾಡಿಗೆ ನೆನಪೋಲೆ",
      "ವಿದ್ಯುತ್ ಸಬ್-ಮೀಟರ್ ರೀಡಿಂಗ್ ಮತ್ತು ಬಿಲ್ ಹಂಚಿಕೆ",
      "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಡೇಟಾ ಫೋನ್‌ನಲ್ಲೇ ಇರುತ್ತದೆ",
    ],
  },
  or: {
    ogLocale: "or_IN",
    title: "Tenzy – PG, ହଷ୍ଟେଲ ଓ ଭଡ଼ା ପରିଚାଳନା ଆପ୍",
    description: "PG, ହଷ୍ଟେଲ, ଫ୍ଲାଟ ଓ ଦୋକାନ ମାଲିକଙ୍କ ପାଇଁ ଭଡ଼ା ଓ ଭଡ଼ାଟିଆ ଆପ୍: କୋଠରି, ଭଡ଼ାଟିଆ, WhatsApp ଭଡ଼ା ସ୍ମରଣ, ବିଜୁଳି ବିଲ୍। ଇଣ୍ଟରନେଟ୍ ବିନା ଚାଲେ, 14ଟି ଭାରତୀୟ ଭାଷାରେ।",
    features: [
      "ପ୍ରତି ମହଲାର କୋଠରି ଓ ଶଯ୍ୟା ମାନଚିତ୍ର",
      "ID ଫଟୋ ଓ ପୋଲିସ ଯାଞ୍ଚ ସ୍ଥିତି ସହ ଭଡ଼ାଟିଆ ପ୍ରୋଫାଇଲ୍",
      "ଆଂଶିକ ପୈଠ ଓ ରସିଦ ସହ ଭଡ଼ା ହିସାବ",
      "ଭଡ଼ାଟିଆଙ୍କ ଭାଷାରେ WhatsApp ଭଡ଼ା ସ୍ମରଣ",
      "ବିଜୁଳି ସବ୍-ମିଟର ରିଡିଂ ଓ ବିଲ୍ ବଣ୍ଟନ",
      "ଇଣ୍ଟରନେଟ୍ ବିନା ଚାଲେ, ତଥ୍ୟ ଫୋନରେ ରହେ",
    ],
  },
  ml: {
    ogLocale: "ml_IN",
    title: "Tenzy – PG, ഹോസ്റ്റൽ & വാടക മാനേജ്മെന്റ് ആപ്പ്",
    description: "PG, ഹോസ്റ്റൽ, ഫ്ലാറ്റ്, കട ഉടമകൾക്കുള്ള വാടക, വാടകക്കാരൻ ആപ്പ്: മുറികൾ, വാടകക്കാർ, WhatsApp വാടക ഓർമ്മപ്പെടുത്തൽ, വൈദ്യുതി ബിൽ. ഇന്റർനെറ്റ് ഇല്ലാതെ പ്രവർത്തിക്കും, 14 ഇന്ത്യൻ ഭാഷകളിൽ.",
    features: [
      "നില തിരിച്ചുള്ള മുറി, ബെഡ് മാപ്പ്",
      "ID ഫോട്ടോകളും പോലീസ് വെരിഫിക്കേഷൻ നിലയും ഉള്ള വാടകക്കാരന്റെ പ്രൊഫൈൽ",
      "ഭാഗിക പേയ്മെന്റും രസീതും ഉള്ള വാടക കണക്ക്",
      "വാടകക്കാരന്റെ ഭാഷയിൽ WhatsApp വാടക ഓർമ്മപ്പെടുത്തൽ",
      "വൈദ്യുതി സബ്-മീറ്റർ റീഡിംഗും ബിൽ പങ്കിടലും",
      "ഇന്റർനെറ്റ് ഇല്ലാതെ പ്രവർത്തിക്കും, ഡാറ്റ ഫോണിൽ തന്നെ",
    ],
  },
  pa: {
    ogLocale: "pa_IN",
    title: "Tenzy – PG, ਹੋਸਟਲ ਅਤੇ ਕਿਰਾਇਆ ਪ੍ਰਬੰਧਨ ਐਪ",
    description: "PG, ਹੋਸਟਲ, ਫ਼ਲੈਟ ਅਤੇ ਦੁਕਾਨ ਮਾਲਕਾਂ ਲਈ ਕਿਰਾਇਆ ਅਤੇ ਕਿਰਾਏਦਾਰ ਐਪ: ਕਮਰੇ, ਕਿਰਾਏਦਾਰ, WhatsApp 'ਤੇ ਕਿਰਾਏ ਦੀ ਯਾਦ, ਬਿਜਲੀ ਬਿੱਲ। ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ ਚੱਲਦਾ ਹੈ, 14 ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ।",
    features: [
      "ਹਰ ਮੰਜ਼ਿਲ ਦੇ ਕਮਰਿਆਂ ਅਤੇ ਬਿਸਤਰਿਆਂ ਦਾ ਨਕਸ਼ਾ",
      "ID ਫ਼ੋਟੋਆਂ ਅਤੇ ਪੁਲਿਸ ਵੈਰੀਫਿਕੇਸ਼ਨ ਸਥਿਤੀ ਨਾਲ ਕਿਰਾਏਦਾਰ ਪ੍ਰੋਫ਼ਾਈਲ",
      "ਅੰਸ਼ਕ ਭੁਗਤਾਨ ਅਤੇ ਰਸੀਦ ਨਾਲ ਕਿਰਾਏ ਦਾ ਹਿਸਾਬ",
      "ਕਿਰਾਏਦਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ WhatsApp ਕਿਰਾਇਆ ਯਾਦ-ਸੁਨੇਹਾ",
      "ਬਿਜਲੀ ਸਬ-ਮੀਟਰ ਰੀਡਿੰਗ ਅਤੇ ਬਿੱਲ ਦੀ ਵੰਡ",
      "ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ ਚੱਲਦਾ ਹੈ, ਡਾਟਾ ਫ਼ੋਨ ਵਿੱਚ ਰਹਿੰਦਾ ਹੈ",
    ],
  },
  as: {
    ogLocale: "as_IN",
    title: "Tenzy – PG, হোষ্টেল আৰু ভাড়া পৰিচালনা এপ",
    description: "PG, হোষ্টেল, ফ্লেট আৰু দোকানৰ মালিকৰ বাবে ভাড়া আৰু ভাড়াতীয়া এপ: কোঠা, ভাড়াতীয়া, WhatsApp-ত ভাড়াৰ সোঁৱৰণী, বিজুলী বিল। ইণ্টাৰনেট নোহোৱাকৈ চলে, ১৪টা ভাৰতীয় ভাষাত।",
    features: [
      "প্ৰতিটো মহলাৰ কোঠা আৰু বিছনাৰ নক্সা",
      "ID ফটো আৰু আৰক্ষী পৰীক্ষণৰ স্থিতিসহ ভাড়াতীয়াৰ প্ৰফাইল",
      "আংশিক পৰিশোধ আৰু ৰচিদসহ ভাড়াৰ হিচাপ",
      "ভাড়াতীয়াৰ ভাষাত WhatsApp ভাড়া সোঁৱৰণী",
      "বিজুলী চাব-মিটাৰ ৰিডিং আৰু বিল ভগোৱা",
      "ইণ্টাৰনেট নোহোৱাকৈ চলে, তথ্য ফোনতে থাকে",
    ],
  },
  mai: {
    ogLocale: "mai_IN",
    title: "Tenzy – PG, हॉस्टल आ किराया प्रबंधन ऐप",
    description: "PG, हॉस्टल, फ्लैट आ दोकान मालिक लेल किराया आ किरायेदार ऐप: कोठली, किरायेदार, WhatsApp पर किरायाक स्मरण, बिजली बिल। बिना इंटरनेट चलैत अछि, 14 भारतीय भाषा मे।",
    features: [
      "हर मंजिलक कोठली आ बेडक नक्शा",
      "ID फोटो आ पुलिस सत्यापन स्थितिक संग किरायेदार प्रोफाइल",
      "आंशिक भुगतान आ रसीदक संग किरायाक हिसाब",
      "किरायेदारक भाषा मे WhatsApp किराया स्मरण",
      "बिजली सब-मीटर रीडिंग आ बिलक बँटवारा",
      "बिना इंटरनेट चलैत अछि, डेटा फोन मे रहैत अछि",
    ],
  },
} as const;

export function homeMetadata(lang: PageLang): Metadata {
  const copy = COPY[lang];
  return pageMetadata({
    path: homePath(lang),
    title: copy.title,
    absoluteTitle: true,
    description: copy.description,
    locale: copy.ogLocale,
    languages: HOME_LANGUAGES,
  });
}

// Structured data: who we are, the website, and the app. No FAQPage (Google retired FAQ rich results in May 2026)
// and no aggregateRating until there are real, visible user ratings. The Play Store link is left out until the
// listing is live, so crawlers are never sent to a 404.
export function homeJsonLd(lang: PageLang) {
  const play = launched ? storeLinks().play : null;
  const copy = COPY[lang];
  const url = lang === "en" ? site.url : `${site.url}${homePath(lang)}`;
  // The English page keeps the original ids; each language page has its own WebPage and app description.
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.name,
        alternateName: ["Tenzy app", "टेन्ज़ी"],
        url: site.url,
        slogan: site.tagline,
        description: site.description,
        // Other products share the name "Tenzy"; this tells search and answer engines which one this site is.
        disambiguatingDescription: `${site.name} (${new URL(site.url).host}) is a rent and tenant management app for property owners in India.`,
        knowsAbout: [
          "PG and hostel management",
          "Rent collection and reminders",
          "Tenant police verification in India",
          "Rent agreements and security deposits in India",
          "Electricity sub-meter bill splitting",
          "Farmhouse and villa rental bookkeeping",
        ],
        logo: { "@type": "ImageObject", url: `${site.url}/brand/tenzy-icon-512.png`, width: 512, height: 512 },
        email: site.supportEmail,
        areaServed: { "@type": "Country", name: "India" },
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail, areaServed: "IN", availableLanguage: ["en", "hi", "mr"] },
          ...(cloudEnabled
            ? [{ "@type": "ContactPoint", contactType: "billing support", email: site.billingEmail, areaServed: "IN" }]
            : []),
        ],
        ...(play || site.sameAs.length ? { sameAs: [...(play ? [play] : []), ...site.sameAs] } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: LANGUAGES.map((l) => `${l.code}-IN`),
        publisher: { "@id": `${site.url}/#org` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: copy.title,
        description: copy.description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#app` },
        primaryImageOfPage: `${site.url}/brand/tenzy-og.png`,
        inLanguage: `${lang}-IN`,
      },
      {
        "@type": "MobileApplication",
        "@id": `${site.url}/#app`,
        name: site.name,
        operatingSystem: "Android",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Property management",
        description: copy.description,
        image: `${site.url}/brand/tenzy-og.png`,
        inLanguage: ["en", "hi", "mr", "bn", "te", "ta", "gu", "ur", "kn", "or", "ml", "pa", "as", "mai"],
        featureList: copy.features,
        ...(play ? { downloadUrl: play, installUrl: play } : {}),
        offers: [
          { "@type": "Offer", price: "0", priceCurrency: "INR", name: "Free" },
          ...(cloudEnabled
            ? [{ "@type": "Offer", price: String(site.cloud.priceRupees), priceCurrency: "INR", name: `${site.name} Cloud (monthly)` }]
            : []),
        ],
        publisher: { "@id": `${site.url}/#org` },
      },
    ],
  };
}
