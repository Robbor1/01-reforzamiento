import { getHeroeByID, getHeroeByOwner } from './GetHeroData';
import { Owner } from './heroes.data';

// Pruebas e impresión en consola
console.log('Heroe:', getHeroeByID(2));
console.log('Heroes de DC:', getHeroeByOwner(Owner.DC));
console.log('Heroes de Marvel:', getHeroeByOwner(Owner.Marvel));  