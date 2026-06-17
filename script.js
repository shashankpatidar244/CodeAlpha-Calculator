const display = document.getElementById("display");
const themeBtn = document.getElementById("themeBtn");

function appendValue(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function calculate(){
try{
display.value = eval(display.value);
}
catch{
display.value = "Error";
}
}

// Dark Mode

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
themeBtn.innerHTML="☀️";
localStorage.setItem("theme","dark");
}else{
themeBtn.innerHTML="🌙";
localStorage.setItem("theme","light");
}

});

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark");
themeBtn.innerHTML="☀️";
}

// Keyboard Support

document.addEventListener("keydown",(e)=>{

const key=e.key;

if(
"0123456789+-*/.%".includes(key)
){
appendValue(key);
}

if(key==="Enter"){
calculate();
}

if(key==="Backspace"){
deleteLast();
}

if(key==="Escape"){
clearDisplay();
}

});