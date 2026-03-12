/*
  Warnings:

  - You are about to drop the column `description` on the `ClientLead` table. All the data in the column will be lost.
  - You are about to drop the column `responsibilities` on the `ClientLead` table. All the data in the column will be lost.

*/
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
    "contactEmail" TEXT,
    "contactPhone" TEXT,
    "website" TEXT,
    "source" TEXT NOT NULL DEFAULT 'manual',
    "externalId" TEXT,
    "discoveredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "matchScore" INTEGER,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_ClientLead" ("business", "discoveredAt", "externalId", "id", "matchScore", "name", "notes", "source", "stage", "updatedAt", "value") SELECT "business", "discoveredAt", "externalId", "id", "matchScore", "name", "notes", "source", "stage", "updatedAt", "value" FROM "ClientLead";
DROP TABLE "ClientLead";
ALTER TABLE "new_ClientLead" RENAME TO "ClientLead";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
