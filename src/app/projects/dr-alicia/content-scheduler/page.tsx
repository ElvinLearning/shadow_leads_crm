import { prisma } from "@/lib/prisma";
import { DrAliciaContentDashboard, type DrAliciaProgressSnapshot } from "@/components/dr-alicia-content-dashboard";
import { drAliciaCampaignRules, drAliciaSchedulerPosts, drAliciaWeeklyRhythm } from "@/lib/dr-alicia-content-scheduler";

const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1vIYOGFpCoY3r8oCikDxViVqw9ihB4bmW";

function taskKey(id: string) {
  return `dr-alicia-content:${id}`;
}

export default async function DrAliciaContentSchedulerPage() {
  const keys = drAliciaSchedulerPosts.map((post) => taskKey(post.id));
  const progress = await prisma.marketingTaskProgress
    .findMany({ where: { taskId: { in: keys } } })
    .catch(() => []);

  const progressSnapshot: DrAliciaProgressSnapshot[] = progress.map((item) => ({
    taskId: item.taskId,
    status: item.status,
    note: item.note ?? null,
    resolution: item.resolution ?? null,
    completedAt: item.completedAt?.toISOString() ?? null,
  }));

  return (
    <DrAliciaContentDashboard
      posts={drAliciaSchedulerPosts}
      rhythm={drAliciaWeeklyRhythm}
      rules={drAliciaCampaignRules}
      progress={progressSnapshot}
      driveUrl={DRIVE_FOLDER_URL}
    />
  );
}
