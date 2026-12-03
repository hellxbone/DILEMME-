import { sqliteTable, text, integer, primaryKey } from 'drizzle-orm/sqlite-core';
export const votes = sqliteTable('votes', { player: text('player').notNull(), question: integer('question').notNull(), choice: integer('choice').notNull() }, t => [primaryKey({columns:[t.player,t.question]})]);

export const dailyVotes = sqliteTable('daily_votes', {day:text('day').notNull(), player:text('player').notNull(), question:integer('question').notNull(),choice:integer('choice').notNull()}, t=>[primaryKey({columns:[t.day,t.player]})]);

export const friendGroups=sqliteTable('friend_groups',{id:text('id').primaryKey(),name:text('name').notNull(),invite:text('invite').notNull().unique(),owner:text('owner').notNull()});
export const groupMembers=sqliteTable('group_members',{groupId:text('group_id').notNull(),player:text('player').notNull(),nickname:text('nickname').notNull()},t=>[primaryKey({columns:[t.groupId,t.player]})]);

export const pushSubscriptions=sqliteTable('push_subscriptions',{id:text('id').primaryKey(),player:text('player').notNull(),endpoint:text('endpoint').notNull(),p256dh:text('p256dh').notNull(),auth:text('auth').notNull(),lastDay:text('last_day').notNull().default(''),lease:integer('lease').notNull().default(0)});
