CREATE TABLE `activity_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`contactId` int NOT NULL,
	`actorId` int NOT NULL,
	`type` enum('call','text','note','status_change','created') NOT NULL,
	`detail` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activity_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `contacts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ownerId` int NOT NULL,
	`name` varchar(200) NOT NULL,
	`phone` varchar(40),
	`email` varchar(320),
	`company` varchar(200),
	`notes` text,
	`status` enum('New','Contacted','Follow-Up','Closed') NOT NULL DEFAULT 'New',
	`lastContactedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contacts_id` PRIMARY KEY(`id`)
);
