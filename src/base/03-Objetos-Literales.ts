console.log('\n ------ 3. Objetos Literales ------ \n\n');

// Crear un objeto literal

const person = {
    firstName: 'Roberto',
    lastName: 'Hernández Rivera',
    age: 23
};


// Imprimir valor de una propiedad de un objeto

console.log(person);
console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);


//Modificar el valor de una propiedad de un objeto

person.firstName = 'Mario';
person.lastName = 'Almada';
person.age = 30;

console.log(person);

// Esto no se puede hacer
/* person = {
    firstName: 'Daniel',
    lastName: 'Espinoza',
    age: 45
};
 */


// Crear un objeto denominado student y que apunte al mismo lugar que person.

const student = person;

console.log(student.firstName);

// Modificar el valor de las propiedades del objeto student
student.firstName = 'Cristiano';
student.lastName = 'Ronaldo';
student.age = 40;
console.log(person, student);


// Crear un objeto diferente a partir del objeto person utilizando el operador spread o ...

const teacher = { ...person, address: {
    postalCode: '83117',
    city: 'Hermosillo'
}};
teacher.firstName = 'Ramon';
teacher.lastName = 'Jordan';
teacher.age = 70;

console.log(person, teacher);


// Crear un objeto a partir del objeto person denominado employee y agregar la propiedad address la cual contiene postalCode y City
// Modifica los datos de employee

const employee = {... person, address: {
    postalCode: '12345',
    city: 'Hermosillo'
}};
employee.firstName = 'Dayana';
employee.lastName = 'Gastelum';
employee.age = 21;

console.log(person, employee);


/*  */

const newTeacher = {...teacher};

newTeacher.address.postalCode = '99999';
console.log(teacher, newTeacher);

const otherTeacher = structuredClone(teacher);
console.log(otherTeacher);

