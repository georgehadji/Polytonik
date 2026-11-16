import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { project } from './schema';

export const collections = {
  projects: defineCollection({
    loader: file('src/content/projects.yaml'),
    schema: project,
  }),
};
