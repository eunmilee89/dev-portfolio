import Link from "next/link";
import { cn } from "@/shared/lib";
import { DemoIcon, GithubIcon } from "@/shared/ui/icons";

export interface LinkButtonProps {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  icon?: "github" | "demo";
  shouldOpenNewTab?: boolean;
}

const variants = {
  primary: "bg-primary text-background hover:bg-primary/80",
  secondary:
    "border border-line bg-surface text-foreground hover:border-primary/50 hover:text-primary",
} as const;

export function LinkButton({
  label,
  href,
  variant = "secondary",
  icon,
  shouldOpenNewTab,
}: LinkButtonProps) {
  const isNewTab = shouldOpenNewTab ?? href.startsWith("http");
  const className = cn(
    "inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-200 ease-out",
    variants[variant],
  );
  const content = (
    <>
      {icon === "github" && <GithubIcon className="h-4 w-4" />}
      {icon === "demo" && <DemoIcon className="h-4 w-4" />}
      {label}
    </>
  );

  // 새 탭 링크(외부 URL, PDF 같은 정적 파일)는 클라이언트 라우팅·prefetch가 필요 없어 a를 쓴다
  if (isNewTab) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
