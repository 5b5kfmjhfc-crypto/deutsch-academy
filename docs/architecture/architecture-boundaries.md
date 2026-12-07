# Architecture Boundaries

## Layers

1. Presentation — UI, routes, layouts and interaction.
2. Application — use cases and ports required by use cases.
3. Domain — framework-independent rules and types.
4. Data Access — concrete repository/database adapters.
5. Content — authored JSON/Markdown packages and schemas.
6. Infrastructure — browser/platform adapters and technical integrations.

## Rules

- Domain has no imports from other application layers or UI/runtime frameworks.
- Application may import Domain and declare ports; it must not import Presentation,
  Data Access or Infrastructure implementations.
- Presentation uses Application use cases/ports and must not import concrete adapters.
- Data Access and Infrastructure implement inward-facing ports.
- `src/app` is the composition root and wires implementations to ports.
- Shared code must not create circular dependencies or become a dumping ground.

The current ESLint restrictions enforce critical import boundaries. Extend them when new
stable layer paths are introduced.
