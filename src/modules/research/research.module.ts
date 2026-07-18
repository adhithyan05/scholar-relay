import { Module } from '@nitrostack/core';
import { ResearchTools } from './research.tools.js';

@Module({
  name: 'research',
  description: 'Discover and summarize research papers into a bibliography',
  controllers: [ResearchTools]
})
export class ResearchModule {}
