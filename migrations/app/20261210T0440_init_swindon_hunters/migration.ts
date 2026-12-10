#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/bc7091c5a2fde2fe2131e1a1c1cfe59f0290de973e09413e86da4953021d4ff1/contract';
import endContract from '../../snapshots/bc7091c5a2fde2fe2131e1a1c1cfe59f0290de973e09413e86da4953021d4ff1/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
  unique,
} from '@prisma/orm-mysql/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        table: 'Availability',
        columns: [
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('matchDate', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('note', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('status', "enum('AVAILABLE','MAYBE','UNAVAILABLE')", {
            notNull: true,
            default: lit('AVAILABLE'),
            codecRef: {
              codecId: 'mysql/enum@1',
              typeParams: { values: ['AVAILABLE', 'MAYBE', 'UNAVAILABLE'] },
            },
          }),
          col('updatedAt', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['matchDate', 'userId'], { name: 'Availability_matchDate_userId_key' }),
        ],
      }),
      this.createTable({
        table: 'EventItem',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('description', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('eventDate', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('location', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('title', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'JoinInquiry',
        columns: [
          col('createdAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('email', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('experience', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('name', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('phone', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('playingRole', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'Match',
        columns: [
          col('groundName', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('matchDate', 'datetime(3)', {
            notNull: true,
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('matchReport', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('opponent', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('published', 'tinyint(1)', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'mysql/boolean@1' },
          }),
          col('resultText', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('squadJson', 'json', { codecRef: { codecId: 'mysql/json@1' } }),
          col('teamId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('venue', "enum('HOME','AWAY')", {
            notNull: true,
            default: lit('HOME'),
            codecRef: { codecId: 'mysql/enum@1', typeParams: { values: ['HOME', 'AWAY'] } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'PlayerMatchStat',
        columns: [
          col('ballsFaced', 'int', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('catches', 'int', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('matchId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('notOut', 'tinyint(1)', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'mysql/boolean@1' },
          }),
          col('oversBowled', 'double', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'mysql/double@1' },
          }),
          col('runsConceded', 'int', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('runsScored', 'int', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'mysql/int@1' },
          }),
          col('userId', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('wicketsTaken', 'int', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'mysql/int@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['matchId', 'userId'], { name: 'PlayerMatchStat_matchId_userId_key' }),
        ],
      }),
      this.createTable({
        table: 'Team',
        columns: [
          col('description', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('divisionName', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('name', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('slug', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          unique(['name'], { name: 'Team_name_key' }),
          unique(['slug'], { name: 'Team_slug_key' }),
        ],
      }),
      this.createTable({
        table: 'User',
        columns: [
          col('battingStyle', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('bowlingStyle', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('createdAt', 'datetime(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'mysql/datetime@1', typeParams: { precision: 3 } },
          }),
          col('email', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('id', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('name', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('passwordHash', 'varchar(191)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('playingRole', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('primaryTeam', 'varchar(191)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 191 } },
          }),
          col('role', "enum('PLAYER','CAPTAIN','ADMIN')", {
            notNull: true,
            default: lit('PLAYER'),
            codecRef: {
              codecId: 'mysql/enum@1',
              typeParams: { values: ['PLAYER', 'CAPTAIN', 'ADMIN'] },
            },
          }),
        ],
        constraints: [primaryKey(['id']), unique(['email'], { name: 'User_email_key' })],
      }),
      this.createIndex({
        table: 'Availability',
        index: 'Availability_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({ table: 'Match', index: 'Match_teamId_idx_f2b72ab3', columns: ['teamId'] }),
      this.createIndex({
        table: 'PlayerMatchStat',
        index: 'PlayerMatchStat_matchId_idx_4caf5ecc',
        columns: ['matchId'],
      }),
      this.createIndex({
        table: 'PlayerMatchStat',
        index: 'PlayerMatchStat_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        table: 'Availability',
        name: 'Availability_userId_fkey',
        columns: ['userId'],
        references: { table: 'User', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'Match',
        name: 'Match_teamId_fkey',
        columns: ['teamId'],
        references: { table: 'Team', columns: ['id'] },
      }),
      this.addForeignKey({
        table: 'PlayerMatchStat',
        name: 'PlayerMatchStat_matchId_fkey',
        columns: ['matchId'],
        references: { table: 'Match', columns: ['id'] },
        onDelete: 'cascade',
      }),
      this.addForeignKey({
        table: 'PlayerMatchStat',
        name: 'PlayerMatchStat_userId_fkey',
        columns: ['userId'],
        references: { table: 'User', columns: ['id'] },
        onDelete: 'cascade',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
