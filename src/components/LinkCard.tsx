type LinkCardProps = {
  label: string;
  url: string;
  emoji: string;
};

export default function LinkCard({ label, url, emoji }: LinkCardProps) {
  // mailto: 링크는 새 탭으로 열면 빈 탭이 남으므로 같은 창에서 메일 앱을 열게 함
  const isWebLink = !url.startsWith("mailto:");
  return (
    <a
      href={url}
      target={isWebLink ? "_blank" : undefined}
      rel={isWebLink ? "noopener noreferrer" : undefined}
      className="grid h-14 w-full grid-cols-[2rem_1fr_2rem] items-center rounded-3xl border border-white/70 bg-white/45 px-6 text-[15px] font-semibold text-stone-800 shadow-[0_4px_20px_-8px_rgba(120,72,40,0.18)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_8px_24px_-10px_rgba(120,72,40,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:translate-y-0 dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10"
    >
      <span aria-hidden className="text-center text-lg leading-none">
        {emoji}
      </span>
      <span className="truncate text-center">{label}</span>
      {/* 오른쪽 빈 칸: 이름이 카드 정중앙에 오도록 이모지 칸과 균형을 맞춤 */}
      <span aria-hidden />
    </a>
  );
}
