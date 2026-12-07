import { Module } from '@nestjs/common';
import { ExampleService } from './example.service';

/**
 * Módulo del servicio de ejemplo: encapsula la lógica de dominio y la
 * publica para que otros módulos (y el microservicio TCP) la reutilicen.
 */
@Module({
  providers: [ExampleService],
  exports: [ExampleService],
})
export class ExampleServiceModule {}
