// Fase 1. Crear un objeto denominado person
/* const person = {
    name: 'Tony Stark',
    age: '42',
    key: 'Ironman' 
}

console.log(person); */

// Crear una interface denominado Hero
interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string; 
}

const person: Hero = {
    name: 'Tony Stark',
    age: 42,
    key: 'Ironman' 
}

// Fase 2. Desestructuración del objeto person
const { name, age, key } = person;
console.log(name, age, key);

// Fase 3. Crear alias a cada uno de los elementos desestructurados
const { name: nameHero, age: ageHero, key: keyHero } = person;
console.log(nameHero, ageHero, keyHero);

// Fase 4. Trabajar con funciones, objetos, interfaces y desestructuración
/* const useContext = (hero: Hero) => {
  const { name, age, key, rank } = hero;
  return {
    keyName: key,
    user: {
      name: name,
      age: age,
    },
    rank: rank
  }
}   */
const useContext = ({ name, age, key, rank }: Hero) => {
  return {
    keyName: key,
    user: {
      name,
      age
    },
    rank: rank
  }
}

const context = useContext(person);
console.log(context);

const { keyName, user, rank } = useContext(person);
console.log(keyName, user, rank);

const { name: nameH, age: ageH } = user;
console.log(nameH, ageH);