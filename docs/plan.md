# Mundial Hoy — Resumen técnico

## Funcionalidades principales

* Partidos del día según la zona horaria del dispositivo.
* Calendario completo del Mundial.
* Cuadro real desde la ronda de 32 hasta la final.
* Simulador de clasificación de los 12 grupos.
* Cálculo de los ocho mejores terceros.
* Generación automática de los cruces oficiales.
* Simulación de ganadores hasta campeón y tercer puesto.
* Persistencia de predicciones mediante `localStorage`.
* Funcionamiento con un JSON local cuando la API externa falle.

## Stack seleccionado

* Vite.
* TypeScript.
* HTML semántico.
* CSS nativo.
* `Date` e `Intl` para zonas horarias.
* `fetch` para peticiones.
* Vitest para probar el motor del torneo.
* Una única función serverless opcional para proteger claves y normalizar datos.

## Dependencias

Producción:

```text
0 dependencias frontend en runtime
```

Desarrollo:

```text
vite
typescript
vitest
```

## Orden de ejecución

```text
1. Modelo de dominio y snapshot local
2. Gestión de fechas y zonas horarias
3. Página de partidos de hoy
4. Calendario completo
5. Cuadro de eliminatorias
6. Asignación de los mejores terceros
7. Simulador
8. Persistencia local
9. Integración con el proveedor
10. Accesibilidad, pruebas y despliegue
```
