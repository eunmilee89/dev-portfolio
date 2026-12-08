"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import { ProjectCard, type Project } from "@/entities/project";
import { isLowPerformanceDevice } from "@/shared/lib";

/** 프레임당 이동 픽셀. 카드 내용을 읽을 수 있을 만큼은 느리게 둔다 */
const AUTO_SCROLL_SPEED = 2;
/** 복제 슬라이드는 탭 순서에서 뺀다 */
const SKIP_TAB_INDEX = -1;
/** loop는 슬라이드 전체 폭이 뷰포트보다 충분히 넓어야 동작하므로, 프로젝트가 적으면 반복해서 채운다 */
const MIN_SLIDE_COUNT = 6;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
/** iOS는 탭할 때 가짜 mouseenter를 보내고 다른 곳을 탭하기 전까지 mouseleave를 보내지 않아, 호버 정지가 풀리지 않는다 */
const HOVER_NONE_QUERY = "(hover: none)";

interface ProjectCarouselProps {
  projects: Project[];
}

interface Slide {
  key: string;
  project: Project;
  isClone: boolean;
}

function createSlides(projects: Project[]): Slide[] {
  if (projects.length === 0) return [];

  const repeatCount = Math.ceil(MIN_SLIDE_COUNT / projects.length);
  return Array.from({ length: repeatCount }, (_, round) =>
    projects.map((project) => ({
      key: `${project.slug}-${round}`,
      project,
      isClone: round > 0,
    })),
  ).flat();
}

/** 프로젝트 카드가 옆으로 계속 흘러가는 캐러셀. 마우스를 올리거나 포커스하면 멈춘다 */
export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [emblaRef] = useEmblaCarousel({ loop: true, dragFree: true }, [
    AutoScroll({
      active: !isLowPerformanceDevice(),
      speed: AUTO_SCROLL_SPEED,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      breakpoints: {
        [REDUCED_MOTION_QUERY]: { active: false },
        [HOVER_NONE_QUERY]: { stopOnMouseEnter: false },
      },
    }),
  ]);

  return (
    // 모바일에서는 body의 좌우 여백(px-6 + mx-2)만큼 끌어내 카드 이미지를 최대한 크게 보여준다
    <div ref={emblaRef} className="-mx-8 overflow-hidden md:mx-0">
      <ul className="flex touch-pan-y">
        {createSlides(projects).map(({ key, project, isClone }) => (
          // 반복용 복제 슬라이드는 스크린 리더 · 탭 이동에서만 제외해 중복 노출을 막는다.
          // inert는 마우스 호버 · 클릭까지 막아버리므로 쓰지 않는다
          <li
            key={key}
            aria-hidden={isClone || undefined}
            className="min-w-0 shrink-0 basis-[90%] pl-4 md:basis-1/2 md:pl-10"
          >
            <ProjectCard
              {...project}
              tabIndex={isClone ? SKIP_TAB_INDEX : undefined}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
