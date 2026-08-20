-- Additive shared-state throttle for confidential field unlock attempts.
-- No existing business rows are changed.
CREATE TABLE `confidential_unlock_throttles` (
	`accountKey` varchar(191) NOT NULL,
	`failureCount` int NOT NULL DEFAULT 0,
	`windowStartedAt` timestamp(3) NOT NULL,
	`lockedUntil` timestamp(3),
	`updatedAt` timestamp(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
	CONSTRAINT `confidential_unlock_throttles_accountKey` PRIMARY KEY(`accountKey`)
);