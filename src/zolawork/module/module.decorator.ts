import { SetMetadata } from '@nestjs/common';
import { ZolaworkMigrationConstructor } from '@/zolawork/interfaces/migration.interface';
import { ModuleSeederConstructor } from '@/zolawork/lifecycle/module-seeder.interface';

export const SYSTEM_MODULE_METADATA = Symbol('SYSTEM_MODULE_METADATA');

export type SystemModuleMetadata = {
  name: string;
  version: string;
  installable: boolean;
  description?: string;
  dependencies?: string[];
  migrations?: ZolaworkMigrationConstructor[];
  seeders?: ModuleSeederConstructor[];
};

export function SystemModule(metadata: SystemModuleMetadata): ClassDecorator {
  return SetMetadata(SYSTEM_MODULE_METADATA, metadata);
}
