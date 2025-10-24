console.log('\n ------ Fase 1. De concatenación a Template String ------ \n\n');

const nombre = 'Roberto';
const curso = 'JS/TS';
const msg1 = `Hola, ${nombre}. Bienvenido al curso de ${curso}`;
const msg2 = `Hoy es ${new Date().toLocaleDateString()}`;

console.log(msg1, msg2);


console.log('\n ------ Fase 2. Interpolación de expresiones ------ \n\n');

const a = 7, b = 5;
const etiqueta = (n) => (n % 2 === 0 ? 'par' : 'impar');

console.log(`${a} es ${etiqueta(a)}; ${b} es ${etiqueta(b)}; total -> ${a} + ${b} = ${a + b}`);


console.log('\n ------ Fase 3. Multilínea y legibilidad ------ \n\n');

const ayuda = `
Comandos ùtiles:
    - npm run dev
    - npm run build
    - npm run preview
`;

console.log(ayuda.trim());

console.log('\n ------ Fase 4. Template para HTML ------ \n\n');

export function renderFase4TemplateHtml() {
    const alumno = {nombre: 'Ana', avance: 85, tema: 'Template String' };

    const tarjeta = `
    <article class="card">
        <h2>${alumno.nombre}</h2>
        <p>Tema: <strong>${alumno.tema}</strong></p>
        <p>Avance: ${alumno.avance}%</p>
    </article>
    `;

    return tarjeta;
}

console.log('\n ------ Fase 5. Formateo básico de números y fechas ------ \n\n');

const precio = 1234.5;
const mxn = new Intl.NumberFormat('es-Mx', { style: 'currency', currency: 'MXN' }).format(precio);
const hoy = new Intl.DateTimeFormat('es-Mx', { dateStyle: 'medium' }).format(new Date());

console.log(`Total: ${mxn} | Fecha: ${hoy}`);


console.log('\n ------ Fase 5. Formateo básico de números y fechas ------ \n\n');

export function MiniReto() {
    const reporte = {
    curso: 'JS/TS Bases',
    unidad: 1,
    temas: ['Variables', 'Template Strings', 'Funciones'],
    completado: 0.4
}

    const templateHtmlReporte = `
    <section>
        <h3>Curso: ${reporte.curso} (Unidad ${reporte.unidad})</h3>
        <p>Temas: ${reporte.temas.join(', ')}</p>
        <p>Progreso: ${Math.round(reporte.completado * 100)}%</p>
    </section>
    `;

    return templateHtmlReporte;
}