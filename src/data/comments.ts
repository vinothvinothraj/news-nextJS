import type { NewsComment } from "@/types/news";

export const seedComments: NewsComment[] = [
  {
    id: "c-1",
    articleId: "art-1",
    userName: "Kavitha",
    avatar: "K",
    text: "இந்த மாதிரி உள்ளூர் செய்திகளை விரிவாக தருவது நல்ல முயற்சி.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    likes: 12,
    approved: true
  },
  {
    id: "c-2",
    articleId: "art-1",
    parentId: "c-1",
    userName: "Arun",
    avatar: "A",
    text: "ஆம், மாவட்ட வாரியான தொடர்ச்சியான புதுப்பிப்புகளும் வேண்டும்.",
    timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    likes: 4,
    approved: true
  },
  {
    id: "c-3",
    articleId: "art-5",
    userName: "Tharshan",
    avatar: "T",
    text: "இளைஞர் பயிற்சி திட்டங்களின் விண்ணப்ப இணைப்புகளையும் சேர்க்கலாம்.",
    timestamp: new Date(Date.now() - 1000 * 60 * 140).toISOString(),
    likes: 7,
    approved: true
  }
];
