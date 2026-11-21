# Coding style

Always use arrow functions when writing or rewriting JavaScript and TypeScript functions in this project, including React components, hooks, helpers, event handlers, and callbacks.

Use built-in Tailwind utility values for sizing, typography, spacing, colors, and layout. Avoid arbitrary bracketed values and custom utility classes.

For page components that accept route props, use the global Next.js `PageProps` type with the URL path, for example `PageProps<"/ticket/[ticketId]">`. Parallel slots use the URL of their parent route.

For a single prop, write its type inline on the destructured parameter, for example `({ hero }: { hero: Movie })`. For multiple props, declare a separate named type, such as `ShowtimePickerType`, above the component. Use that type on the destructured parameter. Keep shared UI primitives in components/ui outside feature refactors.

Define callbacks as named arrow functions before passing them to JSX props or other functions.
