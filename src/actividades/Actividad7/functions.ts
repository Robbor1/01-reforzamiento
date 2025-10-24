// Fase 1. Crear una nueva función

/* const person = () => {} */

function greet(name: string): string {
    return `Hola ${name}`;
}

const saludo = greet('Rob');
console.log(saludo);

// Función con arrow functions

function getUser() {
    return{
        uid: 'ABC-123',
        username: 'elprofesor'
    }
}

const user = getUser();
console.log(user);

// Convertir funcion en arrow function
const getUser2 = () => {
    return{
        uid: 'ABC-123',
        username: 'elprofesor'
    };
}

const user2 = getUser2();
console.log(user2);


// Fase 3. Return implícito

const getStudent = () => ({
    uid: 'ABC-123',
    username: 'Pancho Perez'
});

const student = getStudent();
console.log(student);


// Fase 4. JavaScript Callbacks

const myNumber: number[] = [2, 3, 4, 5, 6];

myNumber.forEach((value) => {
    console.log({ value });
});


// Fase 5. Parámetros: opcionales, por defecto, rest y "named params"

function greet3(name: string, title?: string): string {
    return title ? `Hello, ${title} ${name}` : `Hello, ${name}`
}

function padLeft(text: string, count: number = 2, char: string = ' '): string {
    return char.repeat(count) + text;
}

function average(...values: number[]): number {
    return values.length ? values.reduce((a, b) => a+b, 0)/values.length : 0;
}

type FormatOpts = { upper?: boolean; trim?: boolean; prefix?: string};

function formatText(text: string, { upper=false, trim=true, prefix='' }: FormatOpts = {}): string {
    const cleaned = trim ? text.trim() : text;
    const core = upper ? cleaned.toUpperCase() : cleaned;
    return `${prefix}${core}`;
}


console.log(greet3('Rob'), greet3('Rob', 'Alumno'));
console.log(padLeft('TS', 3, '-'), average(10, 20, 30));
console.log(formatText(' hello ', { upper:true, prefix:'>'}));


