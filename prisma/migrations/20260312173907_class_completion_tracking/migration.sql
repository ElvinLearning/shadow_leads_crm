-- CreateTable
CREATE TABLE "CourseItemProgress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "courseItemId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'todo',
    "completedAt" DATETIME,
    "updatedAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "CourseItemProgress_courseItemId_key" ON "CourseItemProgress"("courseItemId");
