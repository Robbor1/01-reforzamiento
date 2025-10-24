// Citas dentro de las cadenas

console.log("\n ------ 2. Template String ------ \n\n");

const firstName = 'Roberto';
const lastName = 'Hernández Rivera';

console.log(firstName, '', lastName);

console.log('Roberto \'Es el nombre de alguien\'');

console.log("O'Neal 'Es el apellido de alguien'");


// Backtick o comillas invertidas

const fullName = `${firstName} ${lastName}`;

console.log(fullName);


// Cadenas Multilínea con backtick o comillas inversas

const template = `
    En este espacio se puede agregar cualquier bloque de código

    El nombre completo es: ${firstName} ${lastName}
`

console.log(template);


// Expresiones matemáticas

console.log(`${1 + 1}`);


// Otro ejemplo de sustitución de expresiones

let price = 10;
let IVA = 0.25;
let total = `Total = ${(price * (1 + IVA)).toFixed(2)}`;

console.log(total);


// Generar un template con backtick o comillas invertidas

let header = "Template String";

let html_template = `
    <h2>${header}</h2>
`;
console.log(html_template);


// Otro template de HTML

let tags = ["Template", "JavaScript", "ES6"];

for (const tag of tags) {
    html_template += `
    <p> Lista de string </p>
    <li>${tag}</li>
    `;
}

console.log(html_template);
