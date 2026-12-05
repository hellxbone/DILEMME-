CREATE TABLE `custom_dilemmas` (
	`id` text PRIMARY KEY NOT NULL,
	`group_id` text NOT NULL,
	`author` text NOT NULL,
	`nickname` text NOT NULL,
	`day` text NOT NULL,
	`created_at` integer NOT NULL,
	`prompt` text NOT NULL,
	`option_a` text NOT NULL,
	`option_b` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `custom_votes` (
	`dilemma_id` text NOT NULL,
	`player` text NOT NULL,
	`day` text NOT NULL,
	`choice` integer NOT NULL,
	PRIMARY KEY(`dilemma_id`, `player`)
);
--> statement-breakpoint
CREATE TABLE `lightning_daily` (
	`player` text NOT NULL,
	`day` text NOT NULL,
	PRIMARY KEY(`player`, `day`)
);
--> statement-breakpoint
CREATE TABLE `lightning_spends` (
	`id` text PRIMARY KEY NOT NULL,
	`player` text NOT NULL,
	`amount` integer NOT NULL
);
