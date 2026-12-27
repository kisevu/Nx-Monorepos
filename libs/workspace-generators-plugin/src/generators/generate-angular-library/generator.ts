import { Tree } from '@nx/devkit';
import { libraryGenerator } from '@nx/angular/generators';
import { GenerateAngularLibraryGeneratorSchema } from './schema';

const TYPES = ['ui', 'data-access', 'feature', 'util'];
export async function generateAngularLibraryGenerator(
  tree: Tree,
  options: GenerateAngularLibraryGeneratorSchema
) {
  const types = options.type === 'all' ? TYPES : [options.type];

  for (const type of types) {
    await libraryGenerator(tree, {
      name: options.name,
      directory: `${options.domain}/${type}`,
      buildable: true,
      standalone: true,
      style: 'scss',
      linter: 'eslint',
      unitTestRunner: 'jest',
      tags: `domain:${options.domain},type:${type}`,
    });
  }
}

export default generateAngularLibraryGenerator;
