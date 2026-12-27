import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import { Tree, readProjectConfiguration } from '@nx/devkit';

import { generateAngularLibraryGenerator } from './generator';
import { GenerateAngularLibraryGeneratorSchema } from './schema';

describe('generate-angular-library generator', () => {
  let tree: Tree;
  const options: GenerateAngularLibraryGeneratorSchema = {
    name: 'common-directives',
    domain: 'shared',
    type: 'ui',
  };

  beforeEach(() => {
    tree = createTreeWithEmptyWorkspace();
  });

  it('should run successfully', async () => {
    await generateAngularLibraryGenerator(tree, options);
    const config = readProjectConfiguration(tree, 'shared-ui-common-directives');

    expect(config.root).toBe('libs/shared/ui/common-directives');
    expect(tree.exists('libs/shared/ui/common-directives/src/index.ts')).toBe(true);
  });
});
