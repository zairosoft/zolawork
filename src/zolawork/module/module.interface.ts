import { ZolaworkMigrationConstructor } from '@/zolawork/interfaces/migration.interface';
import { HookPort } from '@/zolawork/interfaces/hook.interface';
import { CachePort } from '@/zolawork/infrastructure/cache/cache.interface';
import { ModuleSeederConstructor } from '@/zolawork/lifecycle/module-seeder.interface';

export type ModuleLifecycleContext = {
  cacheService: CachePort;
  hookService: HookPort;
};

export interface SystemModuleLifecycle {
  install(context: ModuleLifecycleContext): Promise<void>;
  uninstall(context: ModuleLifecycleContext): Promise<void>;
  upgrade(context: ModuleLifecycleContext, fromVersion?: string): Promise<void>;
}

export interface DiscoveredSystemModule {
  metadata: {
    name: string;
    version: string;
    installable: boolean;
    description?: string;
    dependencies: string[];
    migrations: ZolaworkMigrationConstructor[];
    seeders: ModuleSeederConstructor[];
  };
  instance: SystemModuleLifecycle;
}
