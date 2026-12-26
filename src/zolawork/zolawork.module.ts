import { Global, Module } from '@nestjs/common';
import { APP_GUARD, DiscoveryModule } from '@nestjs/core';
import { EVENT_BUS_PORT } from '@/zolawork/interfaces/event-bus.interface';
import { HOOK_PORT } from '@/zolawork/interfaces/hook.interface';
import { EventBusService } from '@/zolawork/events/event-bus.service';
import { HookService } from '@/zolawork/events/hook.service';
import { ModuleRegistryPersistenceModule } from '@/zolawork/infrastructure/persistence/module-registry-persistence.module';
import { ModuleLifecycleService } from '@/zolawork/lifecycle/module.lifecycle';
import { ModuleSeedingService } from '@/zolawork/lifecycle/module-seeding.service';
import { SystemModuleExplorer } from '@/zolawork/module/module.explorer';
import { ModuleEnabledGuard } from '@/zolawork/module/module-enabled.guard';
import { ModuleRegistrySynchronizer } from '@/zolawork/registry/module-registry-synchronizer.service';

@Global()
@Module({
  imports: [DiscoveryModule, ModuleRegistryPersistenceModule],
  providers: [
    EventBusService,
    HookService,
    {
      provide: EVENT_BUS_PORT,
      useExisting: EventBusService,
    },
    {
      provide: HOOK_PORT,
      useExisting: HookService,
    },
    SystemModuleExplorer,
    ModuleRegistrySynchronizer,
    ModuleLifecycleService,
    ModuleSeedingService,
    {
      provide: APP_GUARD,
      useClass: ModuleEnabledGuard,
    },
  ],
  exports: [
    EVENT_BUS_PORT,
    HOOK_PORT,
    ModuleRegistryPersistenceModule,
    ModuleLifecycleService,
  ],
})
export class ZolaworkModule {}
