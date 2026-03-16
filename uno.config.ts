import {defineConfig} from 'unocss'

export default defineConfig({
  rules: [
    [
      'prose',
      {
        'max-width': '65ch',
        'font-size': '1rem',
        'line-height': '1.75',
      },
    ],
  ],
  shortcuts: [
    {
      prose: 'text-gray-700 leading-relaxed',
      'hover-secondary-dark': 'hover:text-[#544230]',
      'hover-primary-dark': 'hover:text-[#c7bb9f]',
    },
  ],
  theme: {
    colors: {
      // add custom color palette here
    },
  },
  preflights: [
    {
      getCSS: () => `
        .prose h1,
        .prose h2,
        .prose h3,
        .prose h4,
        .prose h5,
        .prose h6 {
          font-weight: 700;
          margin-top: 2em;
          margin-bottom: 1em;
          line-height: 1.25;
        }
        
        .prose h1 {
          font-size: 2.25em;
          margin-top: 0;
        }
        
        .prose h2 {
          font-size: 1.875em;
          margin-top: 1.5em;
        }
        
        .prose h3 {
          font-size: 1.5em;
        }
        
        .prose p {
          margin-top: 1.25em;
          margin-bottom: 1.25em;
        }
        
        .prose strong {
          font-weight: 600;
        }
        
        .prose ul, .prose ol {
          margin-top: 1.25em;
          margin-bottom: 1.25em;
          padding-left: 1.625em;
        }
        
        .prose ul {
          list-style-type: disc;
        }
        
        .prose ol {
          list-style-type: decimal;
        }
        
        .prose li {
          margin-top: 0.5em;
          margin-bottom: 0.5em;
        }
      `,
    },
  ],
})
