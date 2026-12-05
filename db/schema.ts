import { sqliteTable, text, integer, primaryKey, uniqueIndex } from 'drizzle-orm/sqlite-core';
export const votes = sqliteTable('votes', { player: text('player').notNull(), question: integer('question').notNull(), choice: integer('choice').notNull() }, t => [primaryKey({columns:[t.player,t.question]})]);

export const dailyVotes = sqliteTable('daily_votes', {day:text('day').notNull(), player:text('player').notNull(), question:integer('question').notNull(),choice:integer('choice').notNull()}, t=>[primaryKey({columns:[t.day,t.player]})]);

export const friendGroups=sqliteTable('friend_groups',{id:text('id').primaryKey(),name:text('name').notNull(),invite:text('invite').notNull().unique(),owner:text('owner').notNull()});
export const groupMembers=sqliteTable('group_members',{groupId:text('group_id').notNull(),player:text('player').notNull(),nickname:text('nickname').notNull()},t=>[primaryKey({columns:[t.groupId,t.player]})]);

export const pushSubscriptions=sqliteTable('push_subscriptions',{id:text('id').primaryKey(),player:text('player').notNull(),endpoint:text('endpoint').notNull(),p256dh:text('p256dh').notNull(),auth:text('auth').notNull(),lastDay:text('last_day').notNull().default(''),lease:integer('lease').notNull().default(0)});

export const questionBank=sqliteTable('question_bank',{id:integer('id').primaryKey()});
export const groupQuestions=sqliteTable('group_questions',{groupId:text('group_id').notNull(),day:text('day').notNull(),question:integer('question').notNull()},t=>[primaryKey({columns:[t.groupId,t.day]}),uniqueIndex('group_question_never_repeated').on(t.groupId,t.question),uniqueIndex('different_group_question_today').on(t.day,t.question)]);
export const groupVotes=sqliteTable('group_votes',{groupId:text('group_id').notNull(),day:text('day').notNull(),player:text('player').notNull(),question:integer('question').notNull(),choice:integer('choice').notNull()},t=>[primaryKey({columns:[t.groupId,t.day,t.player]})]);

// A fresh catalogue uses separate records so old votes keep their original meaning.
export const dilemmaSeen=sqliteTable('dilemma_seen_v2',{player:text('player').notNull(),question:integer('question').notNull(),context:text('context').notNull()},t=>[primaryKey({columns:[t.player,t.question]})]);
export const groupQuestionsV2=sqliteTable('group_questions_v2',{groupId:text('group_id').notNull(),day:text('day').notNull(),question:integer('question').notNull()},t=>[primaryKey({columns:[t.groupId,t.day]}),uniqueIndex('v2_group_no_repeat').on(t.groupId,t.question),uniqueIndex('v2_group_unique_today').on(t.day,t.question)]);
export const publicQuestionsV2=sqliteTable('public_questions_v2',{player:text('player').notNull(),day:text('day').notNull(),question:integer('question').notNull()},t=>[primaryKey({columns:[t.player,t.day]})]);
export const dilemmaVotesV2=sqliteTable('dilemma_votes_v2',{context:text('context').notNull(),day:text('day').notNull(),player:text('player').notNull(),question:integer('question').notNull(),choice:integer('choice').notNull()},t=>[primaryKey({columns:[t.context,t.day,t.player]})]);

// Everyday catalogue: keep previous votes and exclusion history in their original versions.
export const dilemmaSeenV3=sqliteTable('dilemma_seen_v3',{player:text('player').notNull(),question:integer('question').notNull(),context:text('context').notNull()},t=>[primaryKey({columns:[t.player,t.question]})]);
export const groupQuestionsV3=sqliteTable('group_questions_v3',{groupId:text('group_id').notNull(),day:text('day').notNull(),question:integer('question').notNull()},t=>[primaryKey({columns:[t.groupId,t.day]}),uniqueIndex('v3_group_no_repeat').on(t.groupId,t.question),uniqueIndex('v3_group_unique_today').on(t.day,t.question)]);
export const publicQuestionsV3=sqliteTable('public_questions_v3',{player:text('player').notNull(),day:text('day').notNull(),question:integer('question').notNull()},t=>[primaryKey({columns:[t.player,t.day]})]);
export const dilemmaVotesV3=sqliteTable('dilemma_votes_v3',{context:text('context').notNull(),day:text('day').notNull(),player:text('player').notNull(),question:integer('question').notNull(),choice:integer('choice').notNull()},t=>[primaryKey({columns:[t.context,t.day,t.player]})]);

export const lightningDaily=sqliteTable('lightning_daily',{player:text('player').notNull(),day:text('day').notNull()},t=>[primaryKey({columns:[t.player,t.day]})]);
export const lightningSpends=sqliteTable('lightning_spends',{id:text('id').primaryKey(),player:text('player').notNull(),amount:integer('amount').notNull()});
export const customDilemmas=sqliteTable('custom_dilemmas',{id:text('id').primaryKey(),groupId:text('group_id').notNull(),author:text('author').notNull(),nickname:text('nickname').notNull(),day:text('day').notNull(),createdAt:integer('created_at').notNull(),prompt:text('prompt').notNull(),optionA:text('option_a').notNull(),optionB:text('option_b').notNull()});
export const customVotes=sqliteTable('custom_votes',{dilemmaId:text('dilemma_id').notNull(),player:text('player').notNull(),day:text('day').notNull(),choice:integer('choice').notNull()},t=>[primaryKey({columns:[t.dilemmaId,t.player]})]);
