import type { Lang } from "../i18n/languages.ts";

export type PushText = { title: string; body: string };
export type PushTexts = Partial<Record<Lang, PushText>>;

// "A new version is ready", written for each of the app's languages. {v} is the version number.
const UPDATE: Record<Lang, PushText> = {
  en: { title: "A fresh Tenzy is ready ✨", body: "Version {v} is on Google Play. Tap to update. Your records stay safe on your phone." },
  hi: { title: "नया Tenzy तैयार है ✨", body: "वर्ज़न {v} Google Play पर आ गया है। अपडेट के लिए टैप करें। आपका सारा हिसाब फ़ोन में सुरक्षित रहेगा।" },
  mr: { title: "नवीन Tenzy तयार आहे ✨", body: "आवृत्ती {v} Google Play वर आली आहे. अपडेटसाठी टॅप करा. तुमच्या सर्व नोंदी फोनमध्ये सुरक्षित राहतील." },
  bn: { title: "নতুন Tenzy তৈরি ✨", body: "ভার্সন {v} Google Play-তে এসে গেছে। আপডেট করতে ট্যাপ করুন। আপনার সব হিসাব ফোনেই নিরাপদ থাকবে।" },
  te: { title: "కొత్త Tenzy సిద్ధంగా ఉంది ✨", body: "వెర్షన్ {v} Google Play లో వచ్చింది. అప్‌డేట్ కోసం ట్యాప్ చేయండి. మీ వివరాలన్నీ ఫోన్‌లోనే భద్రంగా ఉంటాయి." },
  ta: { title: "புதிய Tenzy தயார் ✨", body: "பதிப்பு {v} Google Play-இல் வந்துவிட்டது. புதுப்பிக்க தட்டுங்கள். உங்கள் பதிவுகள் போனிலேயே பாதுகாப்பாக இருக்கும்." },
  gu: { title: "નવું Tenzy તૈયાર છે ✨", body: "વર્ઝન {v} Google Play પર આવી ગયું છે. અપડેટ માટે ટૅપ કરો. તમારો બધો હિસાબ ફોનમાં સુરક્ષિત રહેશે." },
  ur: { title: "نیا Tenzy تیار ہے ✨", body: "ورژن {v} گوگل پلے پر آ گیا ہے۔ اپ ڈیٹ کے لیے ٹیپ کریں۔ آپ کا سارا حساب فون میں محفوظ رہے گا۔" },
  kn: { title: "ಹೊಸ Tenzy ಸಿದ್ಧವಾಗಿದೆ ✨", body: "ಆವೃತ್ತಿ {v} Google Play ನಲ್ಲಿ ಬಂದಿದೆ. ಅಪ್‌ಡೇಟ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ. ನಿಮ್ಮ ದಾಖಲೆಗಳು ಫೋನ್‌ನಲ್ಲೇ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ." },
  or: { title: "ନୂଆ Tenzy ପ୍ରସ୍ତୁତ ✨", body: "ସଂସ୍କରଣ {v} Google Play ରେ ଆସିଗଲାଣି। ଅପଡେଟ୍ ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ। ଆପଣଙ୍କ ସବୁ ହିସାବ ଫୋନରେ ସୁରକ୍ଷିତ ରହିବ।" },
  ml: { title: "പുതിയ Tenzy തയ്യാർ ✨", body: "പതിപ്പ് {v} Google Play-യിൽ എത്തി. അപ്‌ഡേറ്റ് ചെയ്യാൻ ടാപ്പ് ചെയ്യൂ. നിങ്ങളുടെ വിവരങ്ങൾ ഫോണിൽത്തന്നെ സുരക്ഷിതമായിരിക്കും." },
  pa: { title: "ਨਵਾਂ Tenzy ਤਿਆਰ ਹੈ ✨", body: "ਵਰਜ਼ਨ {v} Google Play 'ਤੇ ਆ ਗਿਆ ਹੈ। ਅੱਪਡੇਟ ਲਈ ਟੈਪ ਕਰੋ। ਤੁਹਾਡਾ ਸਾਰਾ ਹਿਸਾਬ ਫ਼ੋਨ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਰਹੇਗਾ।" },
  as: { title: "নতুন Tenzy সাজু ✨", body: "সংস্কৰণ {v} Google Playত আহি গৈছে। আপডেট কৰিবলৈ টেপ কৰক। আপোনাৰ সকলো হিচাপ ফোনতে সুৰক্ষিত থাকিব।" },
  mai: { title: "नव Tenzy तैयार अछि ✨", body: "संस्करण {v} Google Play पर आबि गेल अछि। अपडेट लेल टैप करू। अहाँक सभ हिसाब फोनमे सुरक्षित रहत।" },
};

export function updateTexts(version: string): Record<Lang, PushText> {
  const fill = ({ title, body }: PushText): PushText => ({ title, body: body.replaceAll("{v}", version) });
  return Object.fromEntries(Object.entries(UPDATE).map(([lang, text]) => [lang, fill(text)])) as Record<Lang, PushText>;
}
