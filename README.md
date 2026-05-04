# CreesienteApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.9.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

1. Descripción del Proyecto
Agrega una breve introducción al principio del archivo para que la gente sepa de qué trata el software sin tener que leer el código.

# Creesiente
Plataforma de conexión neuropsicológica bilingüe (ESP/ENG) diseñada para la comunidad de Monterrey. Permite buscar terapeutas especializados por zonas (San Pedro, Cumbres, etc.) y gestionar perfiles de forma local y segura.

2. Funcionalidades Implementadas
Es buena idea listar lo que ya lograste con los prompts anteriores:

Autenticación Nativa: Registro y Login funcional utilizando LocalStorage.

Multi-idioma: Soporte completo para Español e Inglés con cambio dinámico.

Buscador de Terapeutas: Filtros por especialidad (como Terapia Cognitivo Conductual) y ubicación geográfica.

Diseño Responsivo: Interfaz optimizada con una paleta de colores azules para transmitir confianza clínica.

3. Notas de Persistencia (Importante)
Dado que estamos usando una base de datos local, es muy profesional advertir esto en el README:

⚠️ Nota sobre los Datos:
Este proyecto utiliza LocalStorage para la gestión de usuarios en esta etapa de desarrollo. Los datos de registro son privados de cada navegador y no se sincronizan entre diferentes dispositivos.
