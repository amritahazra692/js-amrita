// function addTwoNumbers(Number1, Number2){
//     // let result = Number1 + Number2;
//     // return result
//     return Number1 + Number2
// }

// const result = addTwoNumbers(25, 90)
// console.log("Result: ", result);

function loginUserMessage(userName){
    if(userName===undefined){
        console.log("Please Enter a Username");
        
        return
    }
    return `${userName} just logged in`
}

//console.log(loginUserMessage("Amrita"));

// console.log(loginUserMessage());

function calculateCartPrice(val_11, val_2, ...num1){
    return num1;
}

// console.log(calculateCartPrice(200, 300, 400, 500, 600));

const user = {
    userName: "Amrita",
    Price: 199
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.userName} and Price is ${anyObject.Price}`);
    
}

// handleObject(user)

// handleObject({
//     userName: "Amrita Hazra",
//     Price: 250
// })

const myNewArray = [100, 200, 300, 400, 500]

function returnSecondValue(getArray){
    return getArray[1]
}
console.log(returnSecondValue(myNewArray));
