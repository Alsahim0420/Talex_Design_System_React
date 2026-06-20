# TaleX Design System

Librería React con tokens y componentes del sistema de diseño TaleX.

## Uso

```tsx
import { Button, Input, colors } from 'talex-design-system'
import 'talex-design-system/styles.css'

export function ProjectForm() {
  return <form><Input placeholder="Nombre del proyecto" /><Button>Crear proyecto</Button></form>
}
```

## Scripts

- `npm run build:web`: genera la librería en `react-web/dist`.
- `npm run pack:web`: crea un tarball instalable para probarla localmente.
- `npm run dev:web`: inicia el catálogo visual de desarrollo.
