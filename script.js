const choiceWord =document.querySelector('#choiceWord');
const randomWord= document.querySelector('#randomWord');
const btnStart=document.querySelector('#btn-start');
const input =document.querySelector('#input');
const modal=document.querySelector('.modal');
const closeModal=document.querySelector('#close');
const initializeGame=document.querySelector('#initialize-game');
const gameArea= document.querySelector('#game-area');
const lives=document.querySelector('#lives');
const score=document.querySelector('#score');
const quiz=document.querySelector('#quiz');
const letters=document.querySelector('#letters');
const toggle = document.getElementById('toggle-dark');

let word='';
const myWords=['javascript', 'visual studio', 'index', 'function'];

const game={
    solution:'',
    quizContainer:[],
    total: '',
    lives:6
};

choiceWord.addEventListener('change', updateVisibility);
randomWord.addEventListener('change', updateVisibility);

function updateVisibility() {
    input.style.display = choiceWord.checked ? 'block' : 'none';
}

btnStart.addEventListener('click', startGame);

function startGame(){

    if(choiceWord.checked){
        checkWord();
    }else if(randomWord.checked){
        getRandomWord();
    }else{
        showModal('Attenzione!', 'Scegli una delle opzioni per iniziare a giocare.')
    }
}

function checkWord(){
    word = input.value.trim();
    if(word === ''){
        showModal('Attenzione!', 'Scegli una parola per iniziare a giocare.')
    }else if(!/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(word)) {
        showModal("Errore", "Sono presenti numeri o simboli");
        return;
    }else{
        initializeGame.style.display= 'none';
        gameArea.style.display='block';
        word = input.value.toUpperCase();
        buildGame();
    }
}

function getRandomWord(){
    initializeGame.style.display = 'none';
    gameArea.style.display = 'block'; 
    word= myWords[Math.floor(Math.random()*myWords.length)].toUpperCase();
    
    buildGame();
}

function buildGame(){

    resetHangman();
    quiz.innerHTML ='';
    game.quizContainer = [];
    game.total = 0;
    game.lives = 6;
    game.solution=word.split('');
    game.solution.forEach(letter=>{
        let div =document.createElement('div');
        div.textContent='-';
        div.classList.add('box-quiz');
        quiz.append(div);
        game.quizContainer.push(div)
        if(letter == ' ') {
            div.style.border = 'none';
            div.style.backgroundColor= 'transparent';
            div.style.boxShadow= 'none';
            div.textContent = '';
        } else {
            game.total++;
        }
    })
    keyboard();

}

function keyboard(){
    letters.innerHTML = '';
    for(let i = 0; i < 26; i++) {
        let char = String.fromCharCode(65 + i);
        let div = document.createElement('div');
        div.textContent = char;
        div.classList.add('box');
        div.addEventListener('click', () => {
        let check = checkLetter(char);
        check ? div.classList.add('box-correct') : div.classList.add('box-wrong');
    })
        letters.append(div);
    }
    updateScore()
}

function checkLetter(letter){
    let lettersMatch=false;
    game.solution.forEach((e,index)=>{
        if(e === letter){
            lettersMatch =true;
            game.quizContainer[index].textContent=letter;
            game.total --;
        }    
    })
    if(!lettersMatch){
        game.lives--;
        drawHangman();
    }
    updateScore()
    return lettersMatch; 
}

function drawHangman() {
    const parts = [
        document.getElementById('head'),
        document.getElementById('body'),
        document.getElementById('arm-left'),
        document.getElementById('arm-right'),
        document.getElementById('leg-left'),
        document.getElementById('leg-right')
    ];

    const wrongAttempts = 6 - game.lives;

    if(parts[wrongAttempts - 1]) {
        parts[wrongAttempts - 1].style.display = 'block';
    }
}

function updateScore(){
  lives.textContent = `Vite rimaste: ${game.lives}`;
  score.textContent = `Lettere rimaste: ${game.total}`;
  if(game.lives <= 0) {
    setTimeout(() => {
        showModal('Hai perso!', '&#128531; &#128531; &#128531;');
        clear();
    }, 300); 
  }
  if(game.total <= 0) {
    showModal('Hai vinto!', '&#128525; &#128525; &#128525;');
    clear();
  }
}

function clear(){
    gameArea.style.display = 'none';
    initializeGame.style.display = 'flex';
    input.value='';
}

function resetHangman() {
    const parts = document.querySelectorAll('.part');
    parts.forEach(p => p.style.display = 'none');
}

function showModal(title, text){
    modal.style.display='flex';
    document.getElementById('modal-title').innerHTML = title;
    document.getElementById('modal-text').innerHTML = text;
}

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});  

if(localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    toggle.checked = true;
}

toggle.addEventListener('change', () => {
    if(toggle.checked) {
        document.body.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
});