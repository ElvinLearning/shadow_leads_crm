-- Pivot outreach from cold calling to Instagram DMs and email.
-- Adds an Instagram handle column to contacts and extends the activity-log
-- type enum with `dm` and `email`. Existing enum values are preserved, so no
-- data is lost. Apply this against the live database (same mechanism used for
-- 0002_intern_system.sql) before deploying the DM/email UI.

ALTER TABLE `contacts` ADD COLUMN `instagram` varchar(100);
--> statement-breakpoint
ALTER TABLE `activity_logs` MODIFY COLUMN `type` enum('call','text','dm','email','note','status_change','created') NOT NULL;
