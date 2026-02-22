let boxes = document.querySelectorAll(".container div");

function randomcolor() {

    return `rgb(${Math.floor(Math.random() * 256)},
                    ${Math.floor(Math.random() * 256)},
                    ${Math.floor(Math.random() * 256)})`;


}
boxes.forEach(box => {

    box.style.backgroundColor = randomcolor();
});

//Another way

/*

let boxes = document.querySelectorAll(".container div");

boxes.forEach(box => 
 let r = Math.floor(Math.random() * 256);
 let g = Math.floor(Math.random() * 256);
 let b = Math.floor(Math.random() * 256);

 box.style.backgroundColor = `rgb(${r},${g},${b})`;
});

*/