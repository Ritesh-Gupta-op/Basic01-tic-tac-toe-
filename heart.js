let m = document.querySelectorAll('.box');
let turnx=true;
let winner=0;
let rbutn=document.getElementById('reset-butn');
let display=document.getElementById('display');
let xscore=0;
let oScore=0;
const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]; 
let msg = () => {
display.innerText=""; 
 };
 
const resetGame = () => {  
    turnx = true;
    winner = 0; 
    m.forEach((box) => {
        box.innerText = '';
        box.disabled = false;
    });
     msg();
}; 
m.forEach((box)=> {
    box.addEventListener('click', () => {  
        if(turnx){
            box.innerText='X';
            turnx=false;        
        } 
        else
        {
         box.innerText="O";
         turnx=true;
        }
        box.disabled=true;
        const checkWinner=(winner) =>{
            display.innerText=`Congrats, the Winner is :${winner}`;
            if (winner === 'X') {
                xscore++;
                document.getElementById('x-val').innerText = xscore;
            }
            else{
                oscore++;
              document.getElementById('o-val').innerText = oscore;
             }
            }

        for(let pattern of winPatterns){
             const [a,b,c] = pattern;
            if(m[a].innerText !== '' && m[b].innerText !== '' && m[c].innerText !== ''){
                if(m[a].innerText === m[b].innerText && m[b].innerText === m[c].innerText){
                    winner = 1;
                    checkWinner(m[a].innerText);
                    
                }
            }
            }
           
    });
});
rbutn.addEventListener('click', resetGame);
    
const disabled = () => {
    m.forEach((box) => {
        box.disabled = true;
    });
    
};
