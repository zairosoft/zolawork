import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModuleRegistryEntity } from '@/zolawork/infrastructure/persistence/module-registry.entity';
import { TypeOrmModuleRegistryService } from '@/zolawork/infrastructure/persistence/typeorm-module-registry.service';
import { MODULE_REGISTRY_PORT } from '@/zolawork/registry/module-registry.interface';

@Module({
  imports: [TypeOrmModule.forFeature([ModuleRegistryEntity])],
  providers: [
    TypeOrmModuleRegistryService,
    {
      provide: MODULE_REGISTRY_PORT,
      useExisting: TypeOrmModuleRegistryService,
    },
  ],
  exports: [MODULE_REGISTRY_PORT],
})
export class ModuleRegistryPersistenceModule {}
