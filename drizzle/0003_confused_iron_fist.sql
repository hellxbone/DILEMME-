CREATE TABLE `push_subscriptions` (
	`id` text PRIMARY KEY NOT NULL,
	`player` text NOT NULL,
	`endpoint` text NOT NULL,
	`p256dh` text NOT NULL,
	`auth` text NOT NULL,
	`last_day` text DEFAULT '' NOT NULL,
	`lease` integer DEFAULT 0 NOT NULL
);
