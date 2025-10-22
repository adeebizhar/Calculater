console.log("Javascript Connected");

// let display = document.getElementById("display");

// function press(val) {
//     display.value += val;

// }


// function clearDisplay() {
//     display.value = "";
// }

// function delChar() {
//     display.value = display.value.slice(0,-1);
// }

// function calCulate() {
//     let text = display.value;
//     let opt = "+-*/%.";

//     if (text === "") {
//         display.value = "";
//         return;
//     } else if (opt.includes(text[0]) || opt.includes(text[text.lenght -1])) {
//         display.value = "Error"
//         return;
//     } 

//   let  erroeFounf = false;

//   for (let i = 0; i < text.length -1; i++) {
//     if (opt.includes(text[i]) && opt.includes(text[i +1])) {
//         erroeFounf = true;
//         break;
//     }
    
//   }

//   if (erroeFounf) {
//     display.value = "Error";

//   }else{
//     display.value = eval(text)
//   }
// }


// ------- 2nd version!-------


// let display = document.getElementById("display");


//  let  isResultShown = false;

// function press(val) {


//   if (display.value === 'Error') {
//     display.value = "";
//   }

//   if (isResultShown) {
    
//     display.value = "";
//     isResultShown = false;
//   }

//   display.value += val;
// }

// function delChar() {
//   display.value = display.value.slice(0,-1);
// }

// function allClear() {
//   display.value = "";
// }

// function calCulate() {
//  let text = display.value;
//  let opt = "+-/*%.";

//  if (text === "") {
//   display.value = "";
//   return;
//  } else if (opt.includes(text[0]) || opt.includes(text[text.length -1])) {
//   display.value = 'Error';
//   return;
//  } 

//  let isError = false;

//  for (let i = 0; i < text.length -1; i++) {
  
//   if (opt.includes(text[i]) && opt.includes(text[i + 1])) {
//     isError = true;
//     break;
//   } 
//  }

 

//  if (isError) {
//   display.value = 'Error';
  
//  } else {
//   display.value = eval(text);
//   isResultShown = true;
//  }


// }


// -------3rd version----------


let display = document.getElementById("display");


isResultShown = false;

function press(val) {
   
if (display.value === "Error") {
  display.value = "";
  
  
} 

if (isResultShown) {
  if ("+-*/%".includes(val)) {
    isResultShown = false;
  }else{
display.value = "";

isResultShown = false;
  }
}


  display.value += val;
}

function allClear() {
  display.value = "";
 

}

function delChar() {
  
  display.value = display.value.slice(0,-1);
}

function calCulate() {
  let text = display.value;
  let opt = "+/*%.";

  if (text === "") {
    display.value = "";
   
    return;
  } else if(opt.includes(text[0]) || opt.includes(text[text.length -1]) || text[text.length -1] === '-') {
    display.value = "Error";
    
  return;
  }

let erroeFound = false;
let opt1 = "-+/*%."

for (let i = 0; i < text.length -1; i++) {
  
  if (opt1.includes(text[i]) && opt1.includes(text[i + 1])) {
    erroeFound =  true;
  break;
  }
}

if (erroeFound) {
  display.value = "Error";

  isResultShown = false;
} else {
  display.value = eval(text);
  isResultShown = true;
}

}