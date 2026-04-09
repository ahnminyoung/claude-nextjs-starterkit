import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  TrendingUp,
  ShoppingCart,
  DollarSign,
} from "lucide-react";

const stats = [
  {
    title: "총 사용자",
    value: "12,345",
    change: "+12%",
    icon: Users,
    description: "지난달 대비",
  },
  {
    title: "월간 수익",
    value: "₩4,520,000",
    change: "+8.2%",
    icon: DollarSign,
    description: "지난달 대비",
  },
  {
    title: "총 주문",
    value: "2,847",
    change: "+3.1%",
    icon: ShoppingCart,
    description: "지난달 대비",
  },
  {
    title: "성장률",
    value: "18.7%",
    change: "+2.4%",
    icon: TrendingUp,
    description: "분기 대비",
  },
];

const recentActivity = [
  { id: 1, user: "김민준", action: "새 계정 가입", time: "2분 전", type: "user" },
  {
    id: 2,
    user: "이서연",
    action: "주문 #1234 완료",
    time: "15분 전",
    type: "order",
  },
  {
    id: 3,
    user: "박지호",
    action: "프로필 업데이트",
    time: "1시간 전",
    type: "update",
  },
  {
    id: 4,
    user: "최수아",
    action: "새 계정 가입",
    time: "2시간 전",
    type: "user",
  },
  {
    id: 5,
    user: "정태양",
    action: "주문 #1233 완료",
    time: "3시간 전",
    type: "order",
  },
];

const badgeVariantMap: Record<
  string,
  "default" | "secondary" | "outline"
> = {
  user: "default",
  order: "secondary",
  update: "outline",
};

const badgeLabelMap: Record<string, string> = {
  user: "신규",
  order: "주문",
  update: "업데이트",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">전체 현황을 한눈에 확인하세요.</p>
      </div>

      {/* 통계 카드 4개 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600 font-medium">
                    {stat.change}
                  </span>{" "}
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 최근 활동 */}
      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
          <CardDescription>
            최근 발생한 주요 활동 목록입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between py-2 border-b last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium">
                    {activity.user.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{activity.user}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.action}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={badgeVariantMap[activity.type]}>
                    {badgeLabelMap[activity.type]}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {activity.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
