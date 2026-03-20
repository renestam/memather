export const getEmojiNumber = (num: number) => {
    let emojis = '';
    const numString = num.toString();
    
    for (let i = 0; i < numString.length; i++) {
        switch (numString[i]) {
            case '0': emojis += '0️⃣'; break;
            case '1': emojis += '1️⃣'; break;
            case '2': emojis += '2️⃣'; break;
            case '3': emojis += '3️⃣'; break;
            case '4': emojis += '4️⃣'; break;
            case '5': emojis += '5️⃣'; break;
            case '6': emojis += '6️⃣'; break;
            case '7': emojis += '7️⃣'; break;
            case '8': emojis += '8️⃣'; break;
            case '9': emojis += '9️⃣'; break;
        }
    }
    return emojis;
};
