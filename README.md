# Mantine Extension Template

This template targets Mantine `10.0.0-alpha.1` and React `^19.2.0`. The extension, documentation website and Storybook share the same Mantine version.

When upgrading Mantine, keep all `@mantine/*` versions in `package.json` and `docs/package.json` identical. Check the peer ranges in `package/package.json` against the minimum versions you support. See the [Mantine 10 migration guide](https://alpha.mantine.dev/guides/9x-to-10x/).

## Get started

1. Click "Use this template" button at the top of the page to create a new repository based on this template.
2. Clone the repository and run `nvm use` to switch to the Node.js version in `.nvmrc`
3. Install dependencies with `corepack yarn`
4. Come up with a name for your extension and replace all occurrences of `mantine-extension-template` with your extension name
5. Update repository links in `package/package.json` and the package details in `docs/data.ts`, then run `yarn` to refresh the workspace links
6. Run `npm run build` to build the extension, then `npm run docs:build` to generate the props data and export the documentation website
7. Run `npm test` to verify the setup
8. All good! Start developing your extension.

## Local development

To develop your extension locally, run the following commands:

- Run `npm run storybook` to start the storybook
- Run `npm run dev` to start the documentation
- To regenerate props documentation, run `npm run docgen`

The documentation imports the built package. After changing the extension, run `npm run build` again. Edit `docs/docs.mdx` for page content, `docs/demos` for live examples and `docs/styles-api` for selectors, CSS variables and modifiers.

## Publishing package

1. Login with your npm account by running `npm login`, if you have 2FA enabled, [generate automation token](https://docs.npmjs.com/creating-and-viewing-access-tokens) and add it to your `~/.npmrc` file
2. Make sure that your package name is unique and does not exist on npm yet
3. Run `npm run release:patch`, `npm run release:minor` or `npm run release:major` to publish new version of your package

## Publish documentation

By default, the documentation is deployed to GitHub Pages. The script to deploy documentation runs automatically when the package is published. In order for
this script to work correctly, you need to make sure that `repository` field in [package/package.json](https://github.com/mantinedev/extension-template/blob/master/package/package.json) points to your repository.

To publish documentation manually, run `npm run docs:deploy`.

## README file of your extension

The release script copies this file to `package/README.md` before publishing. Replace the template instructions with your extension documentation here.
