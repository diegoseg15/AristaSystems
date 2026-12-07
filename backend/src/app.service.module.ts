import { Global, Module } from '@nestjs/common';
import { AppService } from './app.service';

/**
 * Módulo global que expone el bus de mensajes (`AppService`) a todos los
 * módulos de la aplicación sin crear dependencias circulares.
 */
@Global()
@Module({
  providers: [AppService],
  exports: [AppService],
})
export class AppServiceModule {}
