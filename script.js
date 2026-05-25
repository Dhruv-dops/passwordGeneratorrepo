let inputField = document.getElementById("inputField");
let rangefield = document.getElementById("rangefield");
let passlen = document.getElementById("passLen");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");
let icon1 = document.getElementById("icon1");

passlen.textContent = rangefield.value;
rangefield.addEventListener('input' ,()=>{
  passlen.textContent = rangefield.value;
});

genBtn.addEventListener('click', ()=>{
 inputField.value= generatePassword();
});

    let upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lowerCase = "abcdefghijklmnopqrstuvwxyz";
    let numberAll = "0123456789";
    let Symbols = "!@#$%^&*"

function generatePassword(){
    let password ="";
    let allChars="";

    allChars +=  lowercase.checked ? lowerCase : "";
    allChars +=  uppercase.checked ? upperCase : "";
    allChars +=  numbers.checked ? numberAll : "";
    allChars +=  symbols.checked ? Symbols : "";

    if(allChars == 0 || allChars == ""){
        return password;
    }

    let i=1;
    while(i<=rangefield.value){
        password += allChars.charAt(Math.floor(Math.random()* allChars.length));
        i++;
    }

    return password;
}

icon1.addEventListener('click' , ()=>{
    if(inputField.value != "" || inputField.value != 0){
        navigator.clipboard.writeText(inputField.value);
        icon1.innerText = "check";
        icon1.title = "Copied";
    }
    setTimeout(()=>{
        icon1.innerHTML = "content_copy";
        icon1.title = "";
    },2000)
});