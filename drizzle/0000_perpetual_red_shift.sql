CREATE TABLE `votes` (
	`player` text NOT NULL,
	`question` integer NOT NULL,
	`choice` integer NOT NULL,
	PRIMARY KEY(`player`, `question`)
);
