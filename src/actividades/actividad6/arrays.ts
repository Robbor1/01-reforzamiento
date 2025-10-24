// Crear array
console.log('\n ------ Crear array ------ \n\n');
const myArray: number[] = [1, 2, 3, 4, 5];

for (const myNumber of myArray) {
    console.log(myNumber, 'Algo de texto');
}

// Agregar datos al final del array
myArray.push(6);
myArray.push(7);
// Agregar datos al inicio del array
myArray.unshift(0);

myArray.slice(0,5)

for (const myNumber of myArray) {
    console.log(myNumber, 'Agregar nuevos datos al array');
}


// Obtener los elementos de un array o copia completa de un array

const myArray2 = [...myArray];
console.log(myArray, myArray2);

myArray2.push(9);
myArray2.push(10);

console.log(myArray, myArray2);


// Declarar array de tipo

const numberA: number[] =[1, 2, 3];
const numberB: Array<number> = [4, 5, 6];

console.log(numberA, numberB);



// Declarar array de string y mixto

const tags: string[] = ['FrontEnd', 'BackEnd', 'TypeScript', 'Node', 'JavaScript'];
const mixed: Array<number | string> = [1, '2', 'tres', 4];

console.log(tags, mixed);


// Patron de inmutabilidad

const base: ReadonlyArray<number> = [30, 20, 10, 40, 60, 50]; 
const sortedCopy = [...base].sort((a, b) => a - b);

console.log(base);
console.log(sortedCopy);

const addedCopy = [...base, 70, 80, 90];
console.log("Agregar datos al array base: ", addedCopy);

const filtered = base.filter(n => n > 20)
console.log("Array filtrando numeros mayores que 20: ",filtered);
