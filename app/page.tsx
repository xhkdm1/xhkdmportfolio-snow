import Image from "next/image";

const featuredWorks = [
  {
    title: "WithBuddy",
    description: "반복되는 온보딩 응대를 자동화한 AI 온보딩 SaaS 서비스",
    meta: "B2B SaaS · AI Agent · Product Design · 2026",
    href: "/projects/withbuddy",
    liveUrl: "https://landing-psi-ashen-98.vercel.app/",
    thumbnail: "/images/withbuddy/withbuddy-thumbnail-v2.png",
  },
  {
    title: "카카오T 홈화면 개선",
    description:
      "택시 앱으로 학습된 사용자 인식과 통합 이동 플랫폼의 확장 방향 사이의 간극을 확인하고, 홈화면 정보구조의 대안을 탐색한 UX 프로젝트",
    meta: "UX Research · Information Architecture · Product Thinking · 2026",
    href: "/projects/kakaot",
    liveUrl: null,
    thumbnail: "/images/kakaot/hero.png",
  },
  {
    title: "배달의민족 장바구니 개선",
    description:
      "여러 가게를 비교하는 사용자의 탐색 행동을 검증하고 장바구니 비교 경험을 탐색한 UX 리서치 프로젝트",
    meta: "UX Research · Concept Test · Product Thinking · 2026",
    href: "/projects/baemin",
    liveUrl: null,
    thumbnail: "/images/baemin/01-project-overview.png",
  },
  {
    title: "Artie",
    description: "전시 탐색 경험을 개인화한 AI 전시 추천 플랫폼",
    meta: "AI Recommendation · UX Research · 2025",
    href: "/projects/artie",
    liveUrl: "https://artie-blond.vercel.app/",
    thumbnail: "/images/artie-thumbnail.png",
  },
];

const otherWorks = [
  {
    title: "PADO",
    description:
      "팬의 창작과 참여를 중심으로 새로운 팬덤 경험을 제안한 플랫폼",
    meta: "Fan Platform · Product Concept · UX/UI Design · 2025",
    href: "/projects/pado",
  },
  {
    title: "Seed Design System Clone & QA",
    description:
      "당근 Seed Design System을 재구성하고, 다른 디자이너가 실제 화면을 조립할 수 있는지 검증한 프로젝트",
    meta: "Design System · Component QA · Figma · 2026",
    href: "/projects/seed-design",
  },
  {
    title: "AI Character",
    description:
      "두 캐릭터의 성격과 관계를 잡고 짧은 대화 장면을 만들었습니다.",
    meta: "Character Experiment · 2026",
    href: "/projects/ai-character",
    portraits: [
      { src: "/images/ai-character/김주현.png", name: "김주현" },
      { src: "/images/ai-character/이준우.png", name: "이준우" },
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white px-4 py-24 text-zinc-950">
      <div className="mx-auto max-w-5xl">
        <section className="mb-16">
          <p className="mb-5 text-sm text-zinc-500">Product Designer</p>

          <h1 className="mb-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl">
            박혜진
          </h1>

          <p className="max-w-2xl text-xl leading-relaxed text-zinc-600">
            제품의 문제를 발견하고, 사용자 경험과 운영 구조를 함께
            설계합니다.
          </p>

          <div className="mt-10 rounded-3xl border border-zinc-200 p-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="mb-2 text-sm text-zinc-500">Current</p>
                <p className="text-zinc-700">UX / Product Designer</p>
                <p className="text-zinc-700">Sangmyung University</p>
              </div>

              <div>
                <p className="mb-2 text-sm text-zinc-500">Focus</p>
                <p className="text-zinc-700">Product Thinking</p>
                <p className="text-zinc-700">AI Product</p>
                <p className="text-zinc-700">B2B SaaS</p>
              </div>
            </div>

            <a
              href="/about"
              className="mt-8 inline-block text-sm font-medium text-zinc-900"
            >
              More About Me →
            </a>
          </div>
        </section>

        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-2 text-sm text-zinc-500">Featured Work</p>

            <h2 className="text-3xl font-semibold tracking-tight">
              제품 관점으로 설계한 대표 프로젝트
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {featuredWorks.map((work) => (
              <article
                key={work.title}
                className="group rounded-[1.5rem] border border-zinc-200 bg-white p-3 transition hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg"
              >
                <a href={work.href} className="block">
                  <div className="mb-4 aspect-video overflow-hidden rounded-[1.1rem] bg-zinc-100">
                    {work.thumbnail ? (
                      <Image
                        src={work.thumbnail}
                        alt={`${work.title} Thumbnail`}
                        width={1920}
                        height={1080}
                        draggable={false}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                        Thumbnail
                      </div>
                    )}
                  </div>

                  <div className="px-2">
                    <p className="mb-3 text-xs text-zinc-500">{work.meta}</p>

                    <h3 className="mb-2 text-xl font-semibold tracking-tight">
                      {work.title}
                    </h3>

                    <p className="mb-5 text-sm leading-relaxed text-zinc-600">
                      {work.description}
                    </p>
                  </div>
                </a>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-2 pb-3">
                  <a
                    href={work.href}
                    className="text-sm font-medium text-zinc-900 transition hover:text-zinc-600"
                  >
                    Explore Project →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6">
            <p className="mb-2 text-sm text-zinc-500">Additional Works</p>

            <h2 className="text-2xl font-semibold tracking-tight">
              다양한 방식으로 확장한 프로젝트
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {otherWorks.map((work) => (
              <a
                key={work.title}
                href={work.href}
                className={`rounded-2xl border border-zinc-200 p-5 transition hover:border-zinc-300 hover:bg-zinc-50 ${
                  work.portraits
                    ? "md:col-span-2 md:flex md:items-center md:justify-between md:gap-8"
                    : ""
                }`}
              >
                <div>
                  <p className="mb-3 text-xs text-zinc-500">{work.meta}</p>

                  <h3 className="mb-2 text-lg font-semibold">{work.title}</h3>

                  <p className="text-sm leading-relaxed text-zinc-600">
                    {work.description}
                  </p>
                </div>

                {work.portraits && (
                  <div className="mt-5 flex md:mt-0 md:shrink-0">
                    {work.portraits.map((portrait, index) => (
                      <div
                        key={portrait.name}
                        className={`relative h-20 w-20 overflow-hidden rounded-full border-2 border-white bg-zinc-100 sm:h-24 sm:w-24 ${
                          index > 0 ? "-ml-4" : ""
                        }`}
                      >
                        <Image
                          src={portrait.src}
                          alt={`${portrait.name} 프로필`}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </a>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-zinc-200 pt-16">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <p className="mb-3 text-sm text-zinc-500">About</p>

              <h3 className="mb-4 text-xl font-semibold">
                제품을 설계하는 디자이너
              </h3>

              <p className="text-sm leading-relaxed text-zinc-600">
                사용자 경험뿐 아니라 운영 구조와 제품 성장까지 함께
                고민합니다.
              </p>
            </div>

            <div>
              <p className="mb-3 text-sm text-zinc-500">Resume</p>

              <p className="text-sm leading-relaxed text-zinc-600">
                UX/Product Designer
                <br />
                Sangmyung University
                <br />
                Product Design · UX Research · Strategy
              </p>
            </div>

            <div>
              <p className="text-sm leading-relaxed text-zinc-600">
                xhkdm1116@gmail.com
                <br />

                <a
                  href="https://github.com/xhkdm1/xhkdmportfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-600 hover:text-zinc-900"
                >
                  GitHub
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
