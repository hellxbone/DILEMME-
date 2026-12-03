CREATE TABLE `daily_votes` (
	`day` text NOT NULL,
	`player` text NOT NULL,
	`question` integer NOT NULL,
	`choice` integer NOT NULL,
	PRIMARY KEY(`day`, `player`)
);
