CREATE TABLE `friend_groups` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`invite` text NOT NULL,
	`owner` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `friend_groups_invite_unique` ON `friend_groups` (`invite`);--> statement-breakpoint
CREATE TABLE `group_members` (
	`group_id` text NOT NULL,
	`player` text NOT NULL,
	`nickname` text NOT NULL,
	PRIMARY KEY(`group_id`, `player`)
);
