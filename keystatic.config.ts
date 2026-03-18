import { config, fields, collection, singleton } from '@keystatic/core';
import { wrapper, inline } from '@keystatic/core/content-components';

export default config({
  storage: {
    kind: 'local',
  },
  collections: {
    projects: collection({
      label: 'Projetos',
      slugField: 'title',
      path: 'src/content/projects/*/',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Título' } }),
        excerpt: fields.text({
          label: 'Resumo',
          multiline: true,
          description: 'Breve descrição do projeto para a lista',
        }),
        featuredImage: fields.image({
          label: 'Imagem de destaque',
          directory: 'public/images/projects',
          publicPath: '/images/projects/',
        }),
        publishedAt: fields.date({
          label: 'Data de publicação',
        }),
        attachments: fields.array(
          fields.file({
            label: 'Arquivo',
            directory: 'public/files/projects',
            publicPath: '/files/projects/',
          }),
          { label: 'Anexos', description: 'PDFs e outros documentos do projeto' }
        ),
        password: fields.text({
          label: 'Senha de acesso',
          description: 'Deixe em branco para não proteger o projeto com senha',
        }),
        content: fields.markdoc({
          label: 'Conteúdo',
          options: {
            image: {
              directory: 'public/images/projects',
              publicPath: '/images/projects/',
              transformFilename: (originalFilename) => {
                const ext = originalFilename.split('.').pop() || 'png';
                return `img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;
              },
            },
          },
          components: {
            callout: wrapper({
              label: 'Callout',
              schema: {
                type: fields.text({
                  label: 'Tipo',
                  defaultValue: 'info',
                  description: 'info, tip, warning ou note',
                }),
                title: fields.text({ label: 'Título' }),
                content: fields.child({
                  kind: 'block',
                  placeholder: 'Conteúdo do callout...',
                  formatting: { inlineMarks: 'inherit', softBreaks: 'inherit' },
                  links: 'inherit',
                }),
              },
            }),
            video: inline({
              label: 'Video',
              schema: {
                url: fields.text({ label: 'URL', description: 'YouTube ou Vimeo URL' }),
                title: fields.text({ label: 'Título', description: 'Opcional' }),
              },
            }),
          },
        }),
      },
      columns: ['title', 'publishedAt'],
    }),
  },
  singletons: {
    profile: singleton({
      label: 'Perfil',
      path: 'src/content/profile/',
      format: { contentField: 'bio' },
      schema: {
        name: fields.text({ label: 'Nome' }),
        title: fields.text({
          label: 'Cargo / Título profissional',
        }),
        avatar: fields.image({
          label: 'Foto',
          directory: 'public/images/profile',
          publicPath: '/images/profile/',
        }),
        bio: fields.markdoc({
          label: 'Resumo profissional',
          options: {
            image: {
              directory: 'public/images/profile',
              publicPath: '/images/profile/',
            },
          },
        }),
        email: fields.text({ label: 'E-mail' }),
        whatsapp: fields.text({
          label: 'WhatsApp',
          description: 'Número com DDI, ex: 5511999999999',
        }),
        linkedin: fields.text({
          label: 'LinkedIn',
          description: 'URL completa com https:// (ex: https://linkedin.com/in/seu-perfil)',
        }),
        github: fields.text({
          label: 'GitHub',
          description: 'URL completa com https:// (ex: https://github.com/seu-usuario)',
        }),
        resumeUrl: fields.file({
          label: 'Currículo (PDF)',
          description: 'Faça upload do arquivo PDF do seu currículo',
          directory: 'public/files/profile',
          publicPath: '/files/profile/',
        }),
        workHistory: fields.array(
          fields.object({
            role: fields.text({ label: 'Cargo' }),
            period: fields.text({
              label: 'Período',
              description: 'Ex: jan 2024 - now',
            }),
            company: fields.text({ label: 'Empresa' }),
            companyUrl: fields.url({
              label: 'Site da empresa',
              description: 'Opcional. Use URL completa com https:// (ex: https://empresa.com)',
              validation: { isRequired: false },
            }),
            description: fields.text({
              label: 'Descrição',
              multiline: true,
            }),
            companyLogo: fields.image({
              label: 'Logo da empresa',
              description: 'Thumbnail 40×40px',
              directory: 'public/images/companies',
              publicPath: '/images/companies/',
            }),
            iconColor: fields.text({
              label: 'Cor do ícone (fallback)',
              description: 'Usado quando não há logo. Hex, ex: #ff5724',
            }),
          }),
          {
            label: 'Histórico profissional',
            itemLabel: (props) =>
              `${props.fields.role.value} @ ${props.fields.company.value}`,
          }
        ),
      },
    }),
  },
});
