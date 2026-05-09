import { Module } from '@nestjs/common';
import { ProxyController } from './proxy/proxy.controller';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { ProxyService } from './proxy/proxy.service';
import { ConfigModule } from '@nestjs/config';  

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    })],
  controllers: [ProxyController],
  providers: [ProxyService, JwtAuthGuard],
})
export class AppModule {}
