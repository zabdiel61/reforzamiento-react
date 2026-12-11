const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman'
}

const { name, age, key } = person;

// const name = person.name;
// const age = person.age;
// const key = person.key;

console.log({name, age, key});

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({key, name, age, rank}: Hero) => {
    return {
        keyName: key,
        user: {
            name,
            age,
        },
        rank: rank,
    }
}

const context = useContext(person);

console.log(context);

const {rank, keyName, user} = useContext(person);
const {name: userName} = user;

console.log({rank, keyName, userName});