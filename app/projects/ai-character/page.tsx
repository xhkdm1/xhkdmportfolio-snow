import Image from "next/image";
import Link from "next/link";
import MainResultVideo from "./MainResultVideo";

// 교체용 웹 영상 권장: MP4(H.264/AAC), 720p~1080p, 24fps,
// 3~6Mbps, faststart 적용, 가능하면 5~15MB 이하.
const MAIN_VIDEO = {
  src: "/videos/character-video.mp4",
  poster: "/images/ai-character/cut2.png",
};

const characters = [
  {
    name: "김주현",
    age: "17세 · 고등학교 1학년",
    image: "/images/ai-character/김주현.png",
    personality:
      "능글맞고 여유로운 편. 상대를 일부러 자극하며 반응을 보는 것을 즐긴다.",
    feature:
      "관계의 주도권을 잡으려 하고, 예상과 다른 반응이 나오면 순간적으로 흔들린다.",
  },
  {
    name: "이준우",
    age: "17세 · 고등학교 1학년",
    image: "/images/ai-character/이준우.png",
    personality:
      "차분하고 감정을 쉽게 드러내지 않는다. 상대의 말보다 의도를 먼저 읽는 편이다.",
    feature:
      "도발에도 바로 반응하지 않고 상황을 지켜보다가 필요한 순간에 직접적으로 받아친다.",
  },
];

const relationship = {
  left: {
    name: "김주현",
    keywords: "문제아 인상 · 능글맞음",
  },
  right: {
    name: "이준우",
    keywords: "모범생 · 상위권",
  },
  toJunwoo: {
    label: "김주현 → 이준우",
    quote: "왜 얘는 안 피하지?",
    tags: "호기심 · 흥미",
  },
  toJoohyun: {
    label: "이준우 → 김주현",
    quote: "같은 반이잖아.",
    tags: "선입견 없음 · 담담함",
  },
  summary:
    "소문으로 판단받는 데 익숙한 김주현과, 소문보다 직접 본 행동을 믿는 이준우.",
};

function CharacterPortrait({
  name,
  image,
  size = "large",
}: {
  name: string;
  image: string;
  size?: "large" | "small";
}) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full border border-zinc-200 bg-zinc-100 ${
        size === "large" ? "h-28 w-28 lg:h-32 lg:w-32" : "h-24 w-24"
      }`}
    >
      <Image
        src={image}
        alt={`${name} 프로필`}
        fill
        sizes={size === "large" ? "128px" : "96px"}
        className="object-cover object-top"
      />
    </div>
  );
}

export default function AiCharacterPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-16 text-zinc-950 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <section aria-labelledby="project-title" className="pb-20 sm:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium text-zinc-500">
              AI Character Experiment
            </p>
            <h1
              id="project-title"
              className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl"
            >
              두 캐릭터의 성격과 관계를 잡고
              <br />
              짧은 대화 장면을 만들었습니다.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              고등학교 1학년 같은 반 김주현과 이준우를 설정하고,
              <br className="hidden sm:block" /> AI로 짧은 대화 영상을
              만들었습니다.
            </p>
          </div>

          <div className="mx-auto mt-12 w-full max-w-[390px] overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-black shadow-sm">
            <MainResultVideo
              src={MAIN_VIDEO.src}
              poster={MAIN_VIDEO.poster}
            />
          </div>
        </section>

        <section
          aria-labelledby="character-title"
          className="border-t border-zinc-200 py-20 sm:py-24"
        >
          <div className="mb-10">
            <p className="text-sm font-medium text-zinc-500">Characters</p>
            <h2
              id="character-title"
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Character
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              같은 고등학교 1학년 동급생이지만, 상대에게 반응하는 방식은
              다릅니다.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {characters.map((character) => (
              <article
                key={character.name}
                className="overflow-hidden rounded-3xl border border-zinc-200 bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image
                    src={character.image}
                    alt={`${character.name} 프로필 이미지`}
                    fill
                    sizes="(min-width: 768px) 480px, 100vw"
                    className="object-cover object-[center_22%]"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {character.name}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-500">{character.age}</p>

                  <dl className="mt-7 space-y-5">
                    <div className="grid gap-2 sm:grid-cols-[3.5rem_1fr]">
                      <dt className="text-sm font-medium text-zinc-900">성격</dt>
                      <dd className="text-sm leading-7 text-zinc-600">
                        {character.personality}
                      </dd>
                    </div>
                    <div className="grid gap-2 border-t border-zinc-100 pt-5 sm:grid-cols-[3.5rem_1fr]">
                      <dt className="text-sm font-medium text-zinc-900">특징</dt>
                      <dd className="text-sm leading-7 text-zinc-600">
                        {character.feature}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="relationship-title"
          className="border-t border-zinc-200 py-20 sm:py-24"
        >
          <div className="mb-10">
            <p className="text-sm font-medium text-zinc-500">Dynamic</p>
            <h2
              id="relationship-title"
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Relationship
            </h2>
          </div>

          <figure className="mt-2">
            <p className="text-sm font-medium tracking-tight text-zinc-500">
              고등학교 1학년 같은 반
            </p>

            <div className="mt-12 flex flex-col items-center md:grid md:grid-cols-[7.5rem_minmax(0,1fr)_7.5rem] md:items-center md:gap-6 lg:gap-10">
              <div className="flex flex-col items-center text-center">
                <CharacterPortrait
                  name={characters[0].name}
                  image={characters[0].image}
                />
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {relationship.left.name}
                </h3>
                <p className="mt-1 text-xs leading-5 text-zinc-500">
                  {relationship.left.keywords}
                </p>
              </div>

              <div className="my-8 flex w-full max-w-xs flex-col items-center md:my-0 md:max-w-none md:justify-center md:gap-8 md:px-2 lg:px-6">
                <div
                  className="flex h-8 flex-col items-center md:hidden"
                  aria-hidden="true"
                >
                  <span className="h-full w-px bg-zinc-300" />
                  <svg
                    viewBox="0 0 10 10"
                    className="h-2.5 w-2.5 text-zinc-400"
                  >
                    <path
                      d="M1.5 2 L5 8 L8.5 2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="mt-4 w-full text-center md:mt-0">
                  <p className="text-[11px] font-medium tracking-wide text-zinc-400">
                    {relationship.toJunwoo.label}
                  </p>
                  <p className="mt-2 text-sm font-medium leading-6 tracking-tight text-zinc-900">
                    “{relationship.toJunwoo.quote}”
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {relationship.toJunwoo.tags}
                  </p>
                  <div
                    className="mt-4 hidden items-center md:flex"
                    aria-hidden="true"
                  >
                    <span className="h-px flex-1 bg-zinc-300" />
                    <svg
                      viewBox="0 0 10 10"
                      className="h-2.5 w-2.5 shrink-0 text-zinc-400"
                    >
                      <path
                        d="M2 1.5 L8 5 L2 8.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>

                <div className="mt-6 w-full text-center md:mt-0">
                  <div
                    className="mb-4 hidden items-center md:flex"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 10 10"
                      className="h-2.5 w-2.5 shrink-0 text-zinc-400"
                    >
                      <path
                        d="M8 1.5 L2 5 L8 8.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="h-px flex-1 bg-zinc-300" />
                  </div>
                  <p className="text-[11px] font-medium tracking-wide text-zinc-400">
                    {relationship.toJoohyun.label}
                  </p>
                  <p className="mt-2 text-sm font-medium leading-6 tracking-tight text-zinc-900">
                    “{relationship.toJoohyun.quote}”
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {relationship.toJoohyun.tags}
                  </p>
                </div>

                <div
                  className="mt-4 flex h-8 flex-col items-center md:hidden"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 10 10"
                    className="h-2.5 w-2.5 text-zinc-400"
                  >
                    <path
                      d="M1.5 8 L5 2 L8.5 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="h-full w-px bg-zinc-300" />
                </div>
              </div>

              <div className="flex flex-col items-center text-center">
                <CharacterPortrait
                  name={characters[1].name}
                  image={characters[1].image}
                />
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {relationship.right.name}
                </h3>
                <p className="mt-1 text-xs leading-5 text-zinc-500">
                  {relationship.right.keywords}
                </p>
              </div>
            </div>

            <figcaption className="mx-auto mt-12 max-w-xl text-center text-sm leading-7 text-zinc-600 sm:mt-14">
              {relationship.summary}
            </figcaption>
          </figure>
        </section>

        <div className="border-t border-zinc-200 pt-10">
          <Link
            href="/"
            className="text-sm font-medium text-zinc-900 transition hover:text-zinc-600"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
