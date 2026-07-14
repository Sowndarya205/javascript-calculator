let screen = document.getElementById("screen");

let buttons = document.querySelectorAll("button");


buttons.forEach(function(button){

    button.addEventListener("click", function(){
         console.log(button.innerText);
          let value = button.innerText;
          if(value === "C"){
            screen.value = "";
           }
           else if (value=="DEL"){
            screen.value = screen.value.slice(0,-1);
           }
           else if(value === "="){
            try{
                 screen.value = eval(screen.value);
             }

              catch{
                  screen.value = "Error";
                }
             }
              else{
                screen.value += value;
            }
    });

});