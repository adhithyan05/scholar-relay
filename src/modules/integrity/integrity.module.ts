import { Module } from '@nitrostack/core';
import { IntegrityTools } from './integrity.tools.js';

@Module({
  name: 'integrity',
  description: 'Check draft claims against the bibliography and produce a citation report',
  controllers: [IntegrityTools]
})
export class IntegrityModule {}
