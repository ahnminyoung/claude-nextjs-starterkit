import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Shield, Rocket, Palette, Code2, Globe } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const features = [
  {
    icon: Rocket,
    title: "Next.js 16",
    description:
      "Turbopack 기본 탑재, React 19, App Router로 최고의 성능을 경험하세요.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description:
      "설정 파일 없이 바로 사용하는 최신 CSS 프레임워크. 더 빠르고 더 직관적으로.",
  },
  {
    icon: Shield,
    title: "shadcn/ui",
    description:
      "접근성을 고려한 고품질 컴포넌트. 복사해서 바로 커스터마이징하세요.",
  },
  {
    icon: Code2,
    title: "TypeScript",
    description:
      "타입 안전한 코드 작성으로 버그를 미리 방지하고 개발 생산성을 높이세요.",
  },
  {
    icon: Globe,
    title: "다크 모드",
    description:
      "next-themes를 활용한 시스템 설정 연동 다크 모드를 기본 제공합니다.",
  },
  {
    icon: Zap,
    title: "즉시 시작",
    description:
      "랜딩 페이지, 대시보드, 로그인 페이지가 미리 구성되어 바로 개발을 시작하세요.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* 내비게이션 */}
      <header className="border-b sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto max-w-6xl flex h-16 items-center justify-between px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            StarterKit
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="outline" size="sm">
                로그인
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">대시보드</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero 섹션 */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <Badge variant="secondary" className="text-sm px-4 py-1">
            Next.js 16 · Tailwind v4 · shadcn/ui
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            빠르게 시작하는
            <span className="block text-primary">웹 개발 스타터 킷</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            최신 기술 스택으로 구성된 프로덕션 레디 스타터 킷. 설정에 시간을
            낭비하지 말고 핵심 기능 개발에 집중하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Link href="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                <Rocket className="mr-2 h-4 w-4" />
                대시보드 보기
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                로그인 페이지
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features 섹션 */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">포함된 기술 스택</h2>
            <p className="text-muted-foreground">
              현대적인 웹 개발에 필요한 모든 것이 준비되어 있습니다.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-2xl text-center space-y-6">
          <h2 className="text-3xl font-bold">지금 바로 시작하세요</h2>
          <p className="text-muted-foreground">
            모든 페이지와 컴포넌트가 준비되어 있습니다. 복사하고 커스터마이징하면
            됩니다.
          </p>
          <Link href="/dashboard">
            <Button size="lg">
              <Zap className="mr-2 h-4 w-4" />
              대시보드로 이동
            </Button>
          </Link>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="border-t py-8 px-6">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-semibold">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <Zap className="h-3 w-3 text-primary-foreground" />
            </div>
            StarterKit
          </div>
          <p className="text-sm text-muted-foreground">
            Built with Next.js 16, Tailwind CSS v4, shadcn/ui
          </p>
        </div>
      </footer>
    </div>
  );
}
