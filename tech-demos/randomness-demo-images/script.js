let answer = document.getElementById('answer');
let random = document.getElementById('randomImage');

//IGNORE THIS FOR NOW

//fill in with what you know
function makeRandom(){
    let randomNumber = Math.floor(Math.random() * 6) + 1;

    if(randomNumber == 1){

        answer.innerText = 'bad';
        random.src='fruits/pineapple.png';

    }if(randomNumber == 2){

        answer.innerText = 'good';
        random.src='fruits/apple.png';
    }
    if(randomNumber == 3){

        answer.innerText = 'wonderful';
        random.src='fruits/blueberry.png';

    } 
        if(randomNumber == 4){

        answer.innerText = 'cool';
        random.src='fruits/kiwi.png';

    } 
        if(randomNumber == 5){

        answer.innerText = 'terrible';
        random.src='fruits/raspberry.png';

    } 
        if(randomNumber == 6){

        answer.innerText = 'successful';
        random.src='fruits/orange.png';

    } 

}
//make "6" sides to the dice
//wrap in a function called makeRandom()
//style your project (not in this file, remember!)

