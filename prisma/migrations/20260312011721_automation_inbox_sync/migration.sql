-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ClientLead" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "business" TEXT NOT NULL,
    "stage" TEXT NOT NULL DEFAULT 'lead',
    "value" INTEGER,
    "notes" TEXT,
    "source" TEXT NOT NULL DEFAULT 'manual',
    "externalId" TEXT,
    "discoveredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "matchScore" INTEGER,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_ClientLead" ("business", "id", "name", "notes", "stage", "updatedAt", "value") SELECT "business", "id", "name", "notes", "stage", "updatedAt", "value" FROM "ClientLead";
DROP TABLE "ClientLead";
ALTER TABLE "new_ClientLead" RENAME TO "ClientLead";
CREATE TABLE "new_JobApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "company" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "stage" TEXT NOT NULL DEFAULT 'applied',
    "location" TEXT,
    "salary" TEXT,
    "link" TEXT,
    "notes" TEXT,
    "source" TEXT NOT NULL DEFAULT 'manual',
    "externalId" TEXT,
    "discoveredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "matchScore" INTEGER,
    "appliedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_JobApplication" ("appliedAt", "company", "id", "link", "location", "notes", "role", "salary", "stage") SELECT "appliedAt", "company", "id", "link", "location", "notes", "role", "salary", "stage" FROM "JobApplication";
DROP TABLE "JobApplication";
ALTER TABLE "new_JobApplication" RENAME TO "JobApplication";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
