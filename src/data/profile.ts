// 보여 주기용 더미 데이터. 실제 내용은 나중에 교체.
export type LinkItem = {
  id: string;
  label: string;
  url: string;
  emoji: string;
};

export const profile = {
  name: 'Junho "Danny" Yi',
  bio: "Psychiatrist | Bioinformatics and Computational Biologist | AI Platform Development",
  imageSrc: "https://placehold.co/224x224/orange/white/png",
};

export const links: LinkItem[] = [
  { id: "github", label: "GitHub", url: "https://github.com/junho-danny-yi", emoji: "🐙" },
  // TODO: 인스타그램 계정 주소로 교체
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com", emoji: "📸" },
  { id: "email", label: "Email", url: "mailto:junho.d.yi@gmail.com", emoji: "✉️" },
];
