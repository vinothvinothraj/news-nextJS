import type { Category } from "@/types/news";

export const categories: Category[] = [
  {
    slug: "sri-lanka",
    label: { ta: "இலங்கை", en: "Sri Lanka", si: "ශ්‍රී ලංකා" },
    description: { ta: "வடக்கு, கிழக்கு மற்றும் நாடு முழுவதும் முக்கிய செய்திகள்.", en: "Local Tamil-first updates from across Sri Lanka.", si: "ශ්‍රී ලංකාව පුරා ප්‍රධාන පුවත්." }
  },
  {
    slug: "world",
    label: { ta: "உலகம்", en: "World", si: "ලෝකය" },
    description: { ta: "சர்வதேச அரசியல், பொருளாதாரம் மற்றும் சமூக செய்திகள்.", en: "International affairs, economy and communities.", si: "ජාත්‍යන්තර සිදුවීම් සහ සමාජ පුවත්." }
  },
  {
    slug: "cinema",
    label: { ta: "சினிமா", en: "Cinema", si: "සිනමා" },
    description: { ta: "தமிழ் திரைப்படம், விமர்சனம் மற்றும் நட்சத்திர செய்திகள்.", en: "Tamil cinema releases, reviews and stars.", si: "චිත්‍රපට, විචාර සහ කලා පුවත්." }
  },
  {
    slug: "sports",
    label: { ta: "விளையாட்டு", en: "Sports", si: "ක්‍රීඩා" },
    description: { ta: "கிரிக்கெட், கால்பந்து மற்றும் பாடசாலை விளையாட்டுகள்.", en: "Cricket, football and school sports.", si: "ක්‍රිකට්, පාපන්දු සහ පාසල් ක්‍රීඩා." }
  },
  {
    slug: "politics",
    label: { ta: "அரசியல்", en: "Politics", si: "දේශපාලනය" },
    description: { ta: "நாடாளுமன்றம், மாகாணம் மற்றும் கொள்கை செய்திகள்.", en: "Parliament, provincial politics and policy.", si: "පාර්ලිමේන්තු සහ ප්‍රතිපත්ති පුවත්." }
  },
  {
    slug: "business",
    label: { ta: "வணிகம்", en: "Business", si: "ව්‍යාපාර" },
    description: { ta: "சந்தை, வங்கி, தொழில் முனைவோர் மற்றும் நிதி.", en: "Markets, finance and entrepreneurship.", si: "වෙළෙඳපොළ සහ ව්‍යාපාරික පුවත්." }
  },
  {
    slug: "technology",
    label: { ta: "தொழில்நுட்பம்", en: "Technology", si: "තාක්ෂණය" },
    description: { ta: "டிஜிட்டல் சேவைகள், ஸ்டார்ட்அப் மற்றும் புதுமைகள்.", en: "Digital services, startups and innovation.", si: "ඩිජිටල් සේවා සහ නවෝත්පාදන." }
  },
  {
    slug: "education",
    label: { ta: "கல்வி", en: "Education", si: "අධ්‍යාපනය" },
    description: { ta: "பாடசாலை, பல்கலைக்கழகம், தேர்வு மற்றும் திறன் பயிற்சி.", en: "Schools, universities, exams and skills.", si: "පාසල්, විශ්වවිද්‍යාල සහ විභාග." }
  },
  {
    slug: "health",
    label: { ta: "சுகாதாரம்", en: "Health", si: "සෞඛ්‍ය" },
    description: { ta: "மருத்துவம், பொது சுகாதாரம் மற்றும் நலவாழ்வு.", en: "Healthcare, public health and wellbeing.", si: "සෞඛ්‍ය සේවා සහ යහපැවැත්ම." }
  }
];
