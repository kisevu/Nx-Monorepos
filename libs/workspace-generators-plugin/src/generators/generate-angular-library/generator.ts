import { Tree } from '@nx/devkit';
import { libraryGenerator } from '@nx/angular/generators';
import { GenerateAngularLibraryGeneratorSchema } from './schema';

const TYPES = ['ui', 'data-access', 'feature', 'util'];
export async function generateAngularLibraryGenerator(
  tree: Tree,
  options: GenerateAngularLibraryGeneratorSchema,
  type: string
) {
  /*
    Our generated libraries will now be buildable, use standalone components, have on-push
    change detectionn, use SCSS style, have tags, have import path, and have a directory
    structure configured by default.

    Options we want to expose can be found in schema.json and schema.d.ts files.
   */

  if (options.type === 'all') {
    for (const type of TYPES) {
      await generateAngularLibraryGenerator(tree, options, type);
    }
  } else {
    await generateAngularLibraryGenerator(tree, options, options.type);
  }

  const path = `libs/${options.domain}/${options.type}/${options.type}/${options.name}/src`;

  tree.delete(`${path}/lib/${options.name}`);
  tree.write(`${path}/index.ts`, '');
}

export default generateAngularLibraryGenerator;
