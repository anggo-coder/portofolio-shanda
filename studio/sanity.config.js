import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes/index.js';

const singletonType = 'siteSettings';

export default defineConfig({
  name: 'default',
  title: 'portofolio-shanda',

  projectId: '7qvbux1v',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Konten')
          .items([
            S.listItem()
              .title('Pengaturan Situs')
              .id(singletonType)
              .child(S.document().schemaType(singletonType).documentId(singletonType)),
            S.divider(),
            ...S.documentTypeListItems().filter((item) => item.getId() !== singletonType),
          ]),
    }),
  ],

  document: {
    actions: (previous, context) =>
      context.schemaType === singletonType
        ? previous.filter(({ action }) => action !== 'delete' && action !== 'duplicate')
        : previous,
  },

  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter((template) => template.schemaType !== singletonType),
  },
});
