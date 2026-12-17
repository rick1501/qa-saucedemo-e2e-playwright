EJERCICIO 1 - PRUEBA E2E SAUCEDEMO (Playwright + TypeScript)
============================================================
Flujo: login -> agregar 2 productos -> ver carrito -> formulario de compra ->
finalizar hasta "THANK YOU FOR YOUR ORDER".

REQUISITOS
- Node.js 18 o superior
- Git

PASOS DE EJECUCION
1. Clonar el repositorio:
     git clone <URL_DEL_REPOSITORIO>
     cd <carpeta_del_repositorio>
2. Instalar dependencias:
     npm install
3. Instalar el navegador de Playwright:
     npx playwright install chromium
4. Ejecutar la prueba:
     npm test
5. Ver el reporte HTML:
     npm run report
   (tambien en playwright-report/index.html y test-results/results.json)

ESTRUCTURA
- tests/saucedemo.purchase.spec.ts -> prueba E2E
- playwright.config.ts             -> configuracion, reportes, trazas
- conclusiones.txt                 -> hallazgos y conclusiones
