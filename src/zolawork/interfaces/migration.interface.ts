export type MigrationScope = 'platform' | 'module';

export interface MigrationExecutor {
  query<T = unknown>(statement: string, parameters?: unknown[]): Promise<T>;
}

export interface ZolaworkMigration {
  readonly name: string;
  readonly timestamp: number;
  readonly checksum: string;
  readonly transaction?: boolean;
  up(executor: MigrationExecutor): Promise<void>;
  down?(executor: MigrationExecutor): Promise<void>;
}

export type ZolaworkMigrationConstructor = new () => ZolaworkMigration;

export type MigrationStatus = {
  name: string;
  timestamp: number;
  applied: boolean;
  executedAt?: Date;
};

export interface MigrationPort {
  migrateModule(
    moduleName: string,
    migrations: ZolaworkMigrationConstructor[],
  ): Promise<string[]>;
  status(
    scope: MigrationScope,
    moduleName: string | null,
    migrations: ZolaworkMigrationConstructor[],
  ): Promise<MigrationStatus[]>;
  revertLast(
    scope: MigrationScope,
    moduleName: string | null,
    migrations: ZolaworkMigrationConstructor[],
  ): Promise<string | null>;
}

export const MIGRATION_PORT = Symbol('MIGRATION_PORT');
