import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-zinc-100 px-5 py-14 dark:bg-zinc-950">
      <div className="w-full max-w-md">
        <ProfileHeader name={profile.name} bio={profile.bio} imageSrc={profile.imageSrc} />
        <ul className="mt-10 flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard label={link.label} url={link.url} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
