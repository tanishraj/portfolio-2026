import type { CaseStudy } from './case-studies'

export const uiKitStudy: CaseStudy = {
  kind: 'selected',
  slug: 'blueprint-ui-kit',
  title: 'Building Blueprint, a reusable React UI library',
  summary:
    'I built and published Blueprint to bring consistent component APIs, visual variants and themes into a reusable React library. The work extends beyond individual components: it includes TypeScript declarations, Storybook examples, tests and the package that developers install.',
  meta: 'UI engineering · Independent project',
  company: 'Blueprint UI Kit',
  role: 'Creator and maintainer',
  period: '2026 — ongoing',
  stack: ['react', 'typescript', 'tailwind', 'storybook', 'vite', 'vitest'],
  blurb:
    'A published React component library with typed APIs, shared themes, interactive documentation and a repeatable release workflow.',
  glance: ['Published on npm', 'Typed component APIs', 'Storybook documentation'],
  cover: {
    src: '/images/work/blueprint-ui-kit.webp',
    alt: 'Blueprint UI Kit Storybook showing Button documentation, examples and the component catalogue.',
  },
  tagline: 'A reusable component needs a clear contract as well as a consistent appearance.',
  facts: [
    { label: 'Company', value: 'Independent project · Blueprint UI Kit' },
    { label: 'My role', value: 'Creator and maintainer' },
    { label: 'Product', value: '@tanishraj/ui-kit · React component library' },
    { label: 'Contribution', value: 'Component APIs, themes, documentation, tests and packaging' },
    { label: 'Timeline', value: '2026 — ongoing' },
  ],
  link: { label: 'Storybook', href: 'https://tanishraj.github.io/ui-kit/' },
  problem: [
    'A component can look right on one screen and still be difficult to reuse. Different naming, sizing and state conventions make every integration another small design decision. I built Blueprint around shared conventions so consumers have a consistent starting point for actions, forms, overlays and data display.',
    'My design-system experience also includes my work at Liquidity Group. Blueprint is my independent, publicly available library; this case study focuses on its implementation and distribution.',
  ],
  constraints: [
    'Keep component APIs explicit and typed while supporting native React element props.',
    'Separate shared visual foundations from component-specific variants and interaction state.',
    'Ship JavaScript, type declarations and usable styles together for consumers outside the repository.',
    'Keep examples, tests and release checks alongside the components they describe.',
  ],
  process:
    'I organised the library around shared prop conventions, component-local styles and interactive Storybook examples. The repository checks types, lint and unit tests, and has separate workflows for package publication and Storybook deployment. The public package and documentation make the API available to inspect and try outside the development environment.',
  architecture: [
    'React and TypeScript components use CVA for variants and shared class-merging utilities for styling.',
    'Shared colour foundations, exported theme stylesheets and a ThemeProvider support visual customisation and light or dark mode.',
    'Vite produces ES module and CommonJS builds, with React supplied by the consuming application as a peer dependency.',
    'Storybook documents component usage; Vitest and Testing Library exercise component behaviour in jsdom.',
  ],
  decisions: [
    {
      title: 'Make common controls feel related at the API level',
      body: 'Components share conventions such as size, variant, appearance, disabled and fullWidth where they apply. The Button API extends native button props, so a consumer keeps familiar event handlers and accessibility attributes instead of learning a replacement for the platform API.',
    },
    {
      title: 'Keep visual variants separate from interaction logic',
      body: 'Component style definitions use CVA rather than scattering variant conditions through the render function. Button, for example, derives its disabled state from loading or disabled, while its style definitions handle appearance, size and icon-only layouts.',
    },
    {
      title: 'Use existing interaction libraries where they fit',
      body: 'The kit integrates libraries including react-select, react-day-picker and Floating UI. That keeps specialised interaction foundations reusable while Blueprint supplies its own API conventions, styling and examples. The dependency and bundle costs still need to be considered by consumers.',
    },
    {
      title: 'Treat the installable package as part of the product',
      body: 'The package exports typed JavaScript entry points and explicit CSS and theme paths. Its build also injects styles through JavaScript. This makes the default setup convenient, while leaving stylesheet behaviour, server rendering and bundle composition as important integration checks.',
    },
  ],
  ownership: [
    'Built and published the independent @tanishraj/ui-kit npm package.',
    'Implemented reusable component APIs, variant styles, theme support and shared utilities.',
    'Created interactive Storybook examples for component variants and states.',
    'Added component tests and repository workflows for quality checks, publishing and documentation deployment.',
  ],
  stories: [
    {
      title: 'Represent loading without changing the button’s meaning',
      body: 'Button keeps its content structure while displaying a loading indicator, marks the control aria-busy and disables activation while loading. Its API also accepts native button props and hides decorative icons from assistive technology.',
    },
    {
      title: 'Test overlay behaviour beyond whether it renders',
      body: 'The modal tests cover accessible naming, Escape and overlay dismissal, custom portal containers and keeping body scroll locked during the exit animation. These checks make the component’s intended behaviour explicit, while full keyboard focus management still needs broader validation.',
    },
  ],
  gallery: [
    {
      src: '/images/work/blueprint-ui-kit.webp',
      alt: 'Blueprint Storybook with the Button API, rendered examples and navigation to the rest of the library.',
      placement: 'decisions',
    },
  ],
  outcomes: [
    'Published an installable React library on npm with TypeScript declarations, ES module and CommonJS builds, and exported styles and themes.',
    'Made component usage and variants available in a public Storybook, backed by component tests and CI workflows.',
    'Created a public example of my component-library engineering alongside my design-system experience at Liquidity Group.',
  ],
  lessons: [
    'Accessibility claims need interaction evidence. The next priority is browser-level validation of focus entry, containment and restoration for overlays, alongside the existing naming and dismissal tests.',
    'A successful build does not establish a small consumer bundle. Import-level size checks and server-rendering checks would give consumers stronger evidence about integration costs.',
    'Publication establishes that a library can be installed. Future outcome reporting should distinguish that from verified adoption and measured improvements in delivery time.',
  ],
}
