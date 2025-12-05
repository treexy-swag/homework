//Задание 1
const containsChar = (str, letter) => {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            return true;
        }
    }
    return false;
}
console.log(containsChar('hello', 'e'));


//Задание 2
const reverse = (str) => {
    let reversed  = '';
    for (let i= str.length - 1; i >= 0; i--){
        reversed += str[i];
    }
    return reversed;
}

//Задание 3 
const  wordsToRegister = (str) => {
    let result = '';
    for (let i = 0; i < str.length; i++){
        if (i % 2 ===0){
            result += str[i].toLowerCase();
        } else {
            result += str[i].toUpperCase();
        }
    }
    return result;
}

//Задание 4
const sumOfDigitsInString = (str) => {
    let sum = 0;
    
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (/\d/.test(char)) {
            sum += parseInt(char);
        }
    }
    
    return sum;
};

//Задание 5
const checkChars = (str, what, onWhat) =>{
    if (!str.includes(what)) {
        return 'Error';
    }

    return str.replace(what, onWhat);
}

