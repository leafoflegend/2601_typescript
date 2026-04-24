interface AnyObject {
    [key: string | number | symbol]: any;
}

interface GetRequestBody {
    user: string;
    count: number;
}

const isGetRequestBody = (requestBody: AnyObject): requestBody is GetRequestBody => {
    if (requestBody.user
        && typeof requestBody.user === 'string'
        && requestBody.count
        && typeof requestBody.count === 'number'
    ) {
        return true;
    }

    return false;
}

const get = (request: { body: unknown }) => {
    if (request.body && typeof request.body === 'object') {
        if (isGetRequestBody(request.body)) {
            if (request.body.user) {
                // do the thing.
            }
        }
    }
}



type AddTwoNumbers = (a: number, b: number) => number;
const addTwoNumbers: AddTwoNumbers = (a, b) => {
    return a + b;
};

// console.log(addTwoNumbers(2, 2));

interface Dog {
    bark: boolean;
    woof: () => void;
    name: string;
}

interface Elephant {
    name: string;
    drinkWater: () => void;
    size: number;
}

const chipAnimal = <A extends AnyObject>(animal: A): A & { chipped: boolean } => {
    const chippedAnimal: A & { chipped: boolean } = {
        ...animal,
        chipped: true,
    };

    return chippedAnimal;
};

const winston: Dog = {
    name: 'Winston',
    woof: () => console.log('Woof!'),
    bark: true,
};

const chippedWinston = chipAnimal(winston);
