import { TbBook } from "react-icons/tb";
import { EXPERIENCES } from "@/entities/experience";
import { Section } from "@/shared/ui/section";
import { Timeline } from "@/shared/ui/timeline";

export function ExperienceSection() {
  return (
    <Section className="max-md:px-0">
      <div className="flex flex-col justify-between min-[64.0625rem]:flex-row">
        <div className="min-[64.0625rem]:sticky min-[64.0625rem]:top-24 min-[64.0625rem]:self-start mb-20">
          <h2 className="flex items-center justify-center min-[64.0625rem]:justify-start gap-2 text-2xl font-bold animate-rise-in [animation-delay:600ms] motion-reduce:animate-none perf-low:animate-none">
            <TbBook className="text-primary" /> 교육 및 경험
          </h2>
          <p className="mt-2 text-sm text-secondary text-center min-[64.0625rem]:text-left block animate-rise-in [animation-delay:750ms] motion-reduce:animate-none perf-low:animate-none">
            가닿고 싶은 목표를 향해 한 걸음씩 궤적을 그려온 과정입니다.
          </p>
        </div>

        <div className="block animate-rise-in [animation-delay:900ms] motion-reduce:animate-none perf-low:animate-none">
          <Timeline items={EXPERIENCES} />
        </div>
      </div>
    </Section>
  );
}
