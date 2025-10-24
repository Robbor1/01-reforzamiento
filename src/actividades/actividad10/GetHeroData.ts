import type { Hero, Owner } from './heroes.data';
import { heroes } from './heroes.data';

// Función flecha para buscar héroe por ID
export const getHeroeByID = (id: number): Hero | undefined => {
    return heroes.find(hero => hero.id === id);
};

// Función flecha para buscar héroes por Owner
export const getHeroeByOwner = (owner: Owner): Hero[] => {
    return heroes.filter(hero => hero.owner === owner);
}