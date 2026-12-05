CREATE TABLE `dilemma_seen_v3` (
	`player` text NOT NULL,
	`question` integer NOT NULL,
	`context` text NOT NULL,
	PRIMARY KEY(`player`, `question`)
);
--> statement-breakpoint
CREATE TABLE `dilemma_votes_v3` (
	`context` text NOT NULL,
	`day` text NOT NULL,
	`player` text NOT NULL,
	`question` integer NOT NULL,
	`choice` integer NOT NULL,
	PRIMARY KEY(`context`, `day`, `player`)
);
--> statement-breakpoint
CREATE TABLE `group_questions_v3` (
	`group_id` text NOT NULL,
	`day` text NOT NULL,
	`question` integer NOT NULL,
	PRIMARY KEY(`group_id`, `day`)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `v3_group_no_repeat` ON `group_questions_v3` (`group_id`,`question`);--> statement-breakpoint
CREATE UNIQUE INDEX `v3_group_unique_today` ON `group_questions_v3` (`day`,`question`);--> statement-breakpoint
CREATE TABLE `public_questions_v3` (
	`player` text NOT NULL,
	`day` text NOT NULL,
	`question` integer NOT NULL,
	PRIMARY KEY(`player`, `day`)
);
