// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

const fs = require('node:fs');
const path = require('node:path');

// Each folder in src/app/features is a domain. New features are picked up automatically.
const featuresDir = path.join(__dirname, 'src/app/features');
const features = fs.existsSync(featuresDir)
  ? fs
      .readdirSync(featuresDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
  : [];

/**
 * @param {Array<{ regex: string, message: string }>} patterns
 * @returns {import('eslint').Linter.RulesRecord}
 */
const restrict = (patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
});

const architectureBoundaries = [
  {
    files: ['src/app/shared/**/*.ts'],
    rules: restrict([
      {
        regex: '^(@(core|features)|\\.{1,2}/(.*/)?(core|features))(/|$)',
        message: 'shared must not depend on core or features.',
      },
    ]),
  },
  {
    files: ['src/app/core/**/*.ts'],
    rules: restrict([
      {
        regex: '^(@features|\\.{1,2}/(.*/)?features)(/|$)',
        message: 'core must not depend on features.',
      },
    ]),
  },
  ...features.map((feature) => {
    const others = features.filter((name) => name !== feature);
    const patterns = [
      {
        regex: '^@features(/|$)',
        message: 'Features must not import other features. Compose them in the app shell.',
      },
      {
        regex: '^\\.{1,2}/(.*/)?(core|shared)(/|$)',
        message: 'Use the @core and @shared aliases.',
      },
    ];
    if (others.length > 0) {
      patterns.push({
        regex: `^\\.{1,2}/(.*/)?(${others.join('|')})(/|$)`,
        message: 'Features must not import other features.',
      });
    }
    return { files: [`src/app/features/${feature}/**/*.ts`], rules: restrict(patterns) };
  }),
  {
    files: ['src/app/*.ts'],
    rules: restrict([
      {
        regex: '^@features/[^/]+/.+',
        message: 'Import features only through their public API (index.ts).',
      },
    ]),
  },
];

module.exports = defineConfig([
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      angular.configs.tsRecommended,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/prefer-signals': 'error',
      '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {
      '@angular-eslint/template/prefer-ngsrc': 'error',
      '@angular-eslint/template/prefer-self-closing-tags': 'error',
    },
  },
  ...architectureBoundaries,
]);
