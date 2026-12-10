function greet(name: string): string {
    return `Hello, ${name}!`;
}

const greet2 = (name: string): string => `Hello, ${name}!`;

const message = greet('World');
const message2 = greet2('TypeScript');

console.log(message, message2);

interface User {
    uid: string;
    username: string;
}

function getUser(): User {
    return {
        uid: 'ABC123',
        username: 'john_doe'
    };
}

const getUser2 = () => ({
    uid: 'ABC123',
    username: 'john_doe'
});

const user = getUser();
const user2 = getUser2();
console.log(user, user2);

const myNumbers: number[] = [1, 2, 3, 4, 5];

myNumbers.forEach(function (value) {
        console.log({value});
})

myNumbers.forEach((value) =>{
    console.log({value});
});

myNumbers.forEach(console.log);