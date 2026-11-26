interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address: Address;
}

interface Address {
    street: string;
    number: number;
}


const ironman: Person = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 45,
    address: {
        street: 'Malibu Point',
        number: 108,
    }
}

const spiderman = structuredClone(ironman);
//const spiderman = ironman;
//const spiderman = { ...ironman 

spiderman.firstName = 'Peter';
spiderman.lastName = 'Parker';
spiderman.address.street = 'New York';
spiderman.address.number = 20;

console.log(ironman, spiderman);