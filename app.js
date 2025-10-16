console.log("Javascript Connected");

let display = document.getElementById("display");

function press(val) {
    display.value += val;

}


function clearDisplay() {
    display.value = "";
}

function delChar() {
    display.value = display.value.slice(0,-1);
}

function calCulate() {
    let text = display.value;
    let opt = "+-*/%.";

    if (text === "") {
        display.value = "";
        return;
    } else if (opt.includes(text[0]) || opt.includes(text[text.lenght -1])) {
        display.value = "Error"
        return;
    } 

  let  erroeFounf = false;

  for (let i = 0; i < text.length -1; i++) {
    if (opt.includes(text[i]) && opt.includes(text[i +1])) {
        erroeFounf = true;
        break;
    }
    
  }

  if (erroeFounf) {
    display.value = "Error";

  }else{
    display.value = eval(text)
  }
}


    
