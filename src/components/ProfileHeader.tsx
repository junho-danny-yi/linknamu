import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-br from-white to-orange-100 p-1 shadow-[0_12px_30px_-10px_rgba(194,104,50,0.45)] dark:from-stone-700 dark:to-stone-900 dark:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.7)]">
        <Image
          src={imageSrc}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover ring-1 ring-black/5"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
        {name}
      </h1>
      {/* 한 줄 유지: 좁은 화면에서는 폭(100vw - 좌우 여백)에 맞춰 글자 크기를 줄임. 37 ≈ 소개 문구 폭(em) */}
      <p className="mt-3 whitespace-nowrap text-[length:min(0.875rem,calc((100vw_-_3rem)/37))] leading-relaxed text-stone-600 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
