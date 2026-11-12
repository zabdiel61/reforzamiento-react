const ironman = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 45,
    address: {
        street: 'Malibu',
        number: 108,
    }
}

const spiderman = structuredClone(ironman);

spiderman.firstName = 'Peter';
spiderman.lastName = 'Parker';
spiderman.address.street = 'New York';
spiderman.address.number = 20;

console.log(ironman, spiderman);