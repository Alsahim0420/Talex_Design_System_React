# TaleX Design System

Librería React privada para las plataformas de TaleX.

## Instalar desde GitHub

En un proyecto autorizado para leer el repositorio privado:

```bash
npm install git+ssh://git@github.com:ORGANIZACION/REPOSITORIO.git#v0.1.0
```

También puedes usar una URL HTTPS con un token de acceso de GitHub con permiso de lectura al repositorio. No incluyas ese token en `package.json`; configúralo como secreto del entorno o del CI.

## Uso

```tsx
import { Button, Input, colors } from 'talex-design-system'
import 'talex-design-system/styles.css'
```

El script `prepare` genera los archivos de distribución cuando npm instala el repositorio desde Git.
