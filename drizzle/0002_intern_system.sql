CREATE TABLE `interns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`email` varchar(320) NOT NULL,
	`passwordHash` varchar(300) NOT NULL,
	`mustChangePassword` tinyint NOT NULL DEFAULT 1,
	`assignedIndustries` text,
	`languages` text,
	`isActive` tinyint NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `interns_id` PRIMARY KEY(`id`),
	CONSTRAINT `interns_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
ALTER TABLE `contacts` ADD COLUMN `industry` varchar(100);
--> statement-breakpoint
ALTER TABLE `contacts` ADD COLUMN `assignedInternId` int;
