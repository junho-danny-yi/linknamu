// 보여 주기용 더미 데이터. 실제 내용은 나중에 교체.
export type LinkItem = {
  id: string;
  label: string;
  url: string;
};

export const profile = {
  name: 'Junho "Danny" Yi',
  bio: "세계 최강 바이브 코더",
  imageSrc: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", label: "GitHub", url: "https://github.com" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", label: "Blog", url: "https://example.com" },
];
