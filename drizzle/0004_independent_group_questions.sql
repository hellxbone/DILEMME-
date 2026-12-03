CREATE TABLE `group_questions` (
	`group_id` text NOT NULL,
	`day` text NOT NULL,
	`question` integer NOT NULL,
	PRIMARY KEY(`group_id`, `day`)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `group_question_never_repeated` ON `group_questions` (`group_id`,`question`);--> statement-breakpoint
CREATE UNIQUE INDEX `different_group_question_today` ON `group_questions` (`day`,`question`);--> statement-breakpoint
CREATE TABLE `group_votes` (
	`group_id` text NOT NULL,
	`day` text NOT NULL,
	`player` text NOT NULL,
	`question` integer NOT NULL,
	`choice` integer NOT NULL,
	PRIMARY KEY(`group_id`, `day`, `player`)
);
--> statement-breakpoint
CREATE TABLE `question_bank` (
	`id` integer PRIMARY KEY NOT NULL
);
--> statement-breakpoint
WITH RECURSIVE ids(id) AS (SELECT 0 UNION ALL SELECT id+1 FROM ids WHERE id<1999)
INSERT INTO question_bank(id) SELECT id FROM ids;
