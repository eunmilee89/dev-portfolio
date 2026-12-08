import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import Script from "next/script";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";

export const metadata = {
  title: "Dev.Portfolio",
  description: "프론트엔드 개발자 이은미 포트폴리오",
  icons: "/icons/favicon.ico",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // perf-tier.js가 hydration 전에 <html>에 data-perf를 붙이므로 그 속성 차이만 경고에서 제외한다
    <html lang="ko" className="h-full antialiased font-sans" suppressHydrationWarning>
      <body className="flex flex-col min-h-dvh px-6 mx-2">
        <Script src="/scripts/perf-tier.js" strategy="beforeInteractive" />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
