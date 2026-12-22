import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories:
    process.env.STORYBOOK_SCOPE === 'emporium'
      ? ['../src/emporium/**/*.stories.tsx']
      : ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  framework: '@storybook/react-vite',
  staticDirs: [
    { from: '../public/emporium', to: '/emporium' },
    { from: '../public/fonts', to: '/fonts' },
  ],
  core: { disableTelemetry: true },
  viteFinal: (viteConfig) => ({
    ...viteConfig,
    plugins: viteConfig.plugins?.filter(
      (plugin) => !(plugin && 'name' in plugin && plugin.name === 'route-meta'),
    ),
  }),
}

export default config
