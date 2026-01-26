import { generateId } from './utils/generateId.ts';

for (let i = 0; i < 20; i++) {
    console.log(`'${generateId()}': '',`);
}
