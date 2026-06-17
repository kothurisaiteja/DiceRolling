function Roll(){
const numofdice=document.getElementById("Nodice").value;
const DiceResult=document.getElementById("res");
const DiceImages=document.getElementById("diceImages");
const values=[];
const images=[];
if (numofdice < 1 || numofdice > 10) {
    DiceResult.textContent = "Please enter a value between 1 and 10";
    DiceImages.innerHTML = "";
    return;
}
for(let i=0;i<numofdice;i++){
    const value=Math.floor(Math.random()*6+1);
    values.push(value);
    images.push(`<img src="dice/${value}.png">`)
}
DiceImages.innerHTML = images.join("");
DiceResult.textContent=`🎲 You rolled:${values.join(",")}`;

}