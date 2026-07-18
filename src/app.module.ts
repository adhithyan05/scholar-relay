import { McpApp, Module, ConfigModule } from '@nitrostack/core';
import { ResearchModule } from './modules/research/research.module.js';
import { IntegrityModule } from './modules/integrity/integrity.module.js';
import { SystemHealthCheck } from './health/system.health.js';

/**
 * Root Application Module
 *
 * Bootstraps the Scholar Relay MCP server: discover papers, summarize them,
 * and check draft citations against the bibliography.
 */
@McpApp({
  module: AppModule,
  server: {
    name: 'scholar-relay',
    version: '1.0.0'
  },
  logging: {
    level: 'info'
  }
})
@Module({
  name: 'app',
  description: 'Root application module',
  imports: [
    ConfigModule.forRoot(),
    ResearchModule,
    IntegrityModule
  ],
  providers: [
    // Health Checks
    SystemHealthCheck,
  ]
})
export class AppModule {}
