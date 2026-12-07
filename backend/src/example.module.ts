import { Module } from '@nestjs/common';
import { ExampleController } from './example.controller';
import { ExampleServiceModule } from './example.service.module';

/**
 * Módulo del ejemplo: registra el controlador del microservicio TCP y
 * reexporta `ExampleService` para los consumidores HTTP.
 */
@Module({
  imports: [ExampleServiceModule],
  controllers: [ExampleController],
  exports: [ExampleServiceModule],
})
export class ExampleModule {}
