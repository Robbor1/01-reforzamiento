const characterNames = ['Leonel Messi', 'Cristiano Ronaldo', 'Neymar Jr'];

const [data1, data2, data3] = characterNames;

console.log( {data1, data2, data3} );



const [, , neymar] = characterNames;
console.log( {neymar} );



const returnsArrayFn = () => {
  return ['ABC', 123] as const; // Agregamos const para evitar cambios en el array.
};


// Recuperar datos por invocación a la función
const [letters, numbers] = returnsArrayFn();

console.log(letters, numbers);


const useState = (initialValue: string) => {
    return [
        initialValue,
        (value: string) => console.log(value)
    ] as const;
};

const [name, setName] = useState('Roberto carlos');
console.log(name); // Roberto carlos
setName('Ronaldiño Gaucho'); // Imprime "Ronaldiño Gaucho"