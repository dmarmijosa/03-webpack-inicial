# Webpack configurado

![JavaScript](https://img.shields.io/badge/JavaScript-ES-F7DF1E?logo=javascript&logoColor=white)
![Webpack 5](https://img.shields.io/badge/Webpack-5-1C78C0?logo=webpack&logoColor=white)
![Babel 7](https://img.shields.io/badge/Babel-7-F9DC3E?logo=babel&logoColor=white)

Ejercicio didáctico de Webpack: una página con el logotipo original, un saludo generado desde JavaScript y estilos globales y de componente.

## Ejecutar localmente

Requiere Node.js 22.18+ (rama 22 LTS) o Node.js 24+; probado con Node.js 24.

```bash
npm ci
npm start
```

Abre http://127.0.0.1:8080/ en el navegador. El servidor de desarrollo se limita al equipo local.

```bash
npm run build:dev  # compila en modo desarrollo
npm run build      # genera la versión minificada en dist/
npm test           # comprueba ambos modos, limpieza y recursos emitidos
```

## Configuración

Una configuración compartida usa HTML como entrada, CSS nativo, módulos de recursos de Webpack 5 para imágenes y Babel 7 para JavaScript en ambos modos. La compilación de producción añade huellas de contenido a los nombres de JS, CSS e imágenes; el HTML generado referencia esos archivos automáticamente.

No se necesita `file-loader`, `copy-webpack-plugin`, `html-loader` ni los antiguos plugins de extracción de CSS. Los recursos originales se mantienen; `dist/` y `node_modules/` son generados y no se versionan.

Documentación: [HTML nativo](https://webpack.js.org/guides/native-html/) y [Asset Modules](https://webpack.js.org/guides/asset-modules/).
