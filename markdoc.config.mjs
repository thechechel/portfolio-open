import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    video: {
      render: component('./src/components/markdoc/VideoEmbed.astro'),
      attributes: {
        url: { type: String, required: true },
        title: { type: String },
      },
    },
    callout: {
      render: component('./src/components/markdoc/Callout.astro'),
      attributes: {
        type: { type: String, default: 'info' },
        title: { type: String },
      },
    },
  },
});
