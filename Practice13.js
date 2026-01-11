let square_count; 
let initial_opacity = 0.1; 

function make_divs(square_count = 16){
let container = document.querySelector(".container"); 
container.replaceChildren(); 
container.setAttribute('style' , 'border : 2px solid black; display : flex; flex-wrap : wrap; margin : 0 auto; ')
for(let i = 0; i < square_count ** 2 ; i++){
    let element = document.createElement("div"); 
    element.dataset.interactions = 0; 
    element.setAttribute('style' , `height : 50px; width : 50px;`);
    element.style.flex = `0 0 calc((100%) / ${square_count})`;
    
  
    element.style.backgroundColor = "green"; 
    element.classList.add('div-style-class'); 
    container.appendChild(element); 
}

}


make_divs(); 
add_hover_effect(); 

function add_hover_effect() {

const colors = ["red" , "green" , "blue" , "yellow" , "orange"]; 
let container_divs = document.querySelectorAll(".div-style-class"); 

container_divs.forEach(div => {
    div.addEventListener('mouseenter',(e) => {
        div.style.backgroundColor =   colors[Math.floor(Math.random() * colors.length)]; 
        div.dataset.interactions = Number(div.dataset.interactions) + 1;
        div.style.opacity =  div.dataset.interactions * 0.1; 
    }); 
    div.addEventListener('mouseleave', (e) => {
        div.style.backgroundColor =   green;
        div.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]; 
    })
})
}


let input_box = document.querySelector(".input-cls");

input_box.addEventListener('keydown' , (e) => {

    if(e.key === 'Enter'){
    square_count = Number(input_box.value);
    console.log(square_count); 
    // now the function to make divs again should run after this one 
    make_divs(square_count); 
    add_hover_effect();  
    } 

})
