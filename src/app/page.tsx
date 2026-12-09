import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative flex flex-1 justify-center overflow-hidden px-6 pt-20 pb-16 sm:px-8 sm:pt-24">
      {/* 장식용 배경 블롭: 글래스 카드 뒤로 은은하게 비치도록 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-orange-200/60 blur-3xl dark:bg-orange-900/30" />
        <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-rose-200/50 blur-3xl dark:bg-rose-900/25" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl dark:bg-amber-900/20" />
      </div>

      <div className="w-full max-w-sm">
        <ProfileHeader name={profile.name} bio={profile.bio} imageSrc={profile.imageSrc} />
        <ul className="mt-12 flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard label={link.label} url={link.url} emoji={link.emoji} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
