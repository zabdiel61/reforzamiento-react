function greet(name: string): string {
    return `Hello, ${name}!`;
}

const greet2 = (name: string): string => `Hello, ${name}!`;

const message = greet('World');
const message2 = greet2('TypeScript');
console.log(message, message2);


function getUser() {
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