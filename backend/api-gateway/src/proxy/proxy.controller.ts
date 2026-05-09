import { All, Controller, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { ProxyService } from './proxy.service';
import services from './../config/services.config';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Public } from '../auth/public.decorator';

@Controller()
export class ProxyController {
  constructor(private readonly proxyService: ProxyService) {}

  @Public()
  @All('auth/*')
  async proxyAuth(@Req() req: Request) {
    return this.forwardRequest(services.auth, 'auth', req);
  }

  @UseGuards(JwtAuthGuard)
  @All('users/*')
  async proxyUsers(@Req() req: Request) {
    return this.forwardRequest(services.users, 'users', req);
  }

  @UseGuards(JwtAuthGuard)
  @All('courses/*')
  async proxyCourses(@Req() req: Request) {
    return this.forwardRequest(services.courses, 'courses', req);
  }

  private forwardRequest(baseUrl: string, servicePrefix: string, req: Request) {
    const incomingUrl = req.originalUrl ?? req.url;
    const pathAndQuery = incomingUrl.replace(new RegExp(`^/${servicePrefix}`), '');
    const normalizedPath = pathAndQuery.startsWith('/') ? pathAndQuery : `/${pathAndQuery}`;
    const targetUrl = new URL(
      normalizedPath,
      baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`,
    ).toString();

    return this.proxyService.forwardRequest(
      req.method,
      targetUrl,
      req.body,
      req.headers,
    );
  }
}
