const btn=document.getElementById("btn");
const sun=document.getElementById("sun");
const moon=document.getElementById("moon");
const darkBtn=document.getElementById("dark-btn");
const input=document.getElementById("input");
const ul=document.getElementById("ul");

darkBtn.addEventListener("click",()=>{
    if(!document.body.classList.contains("qoravoy")){
        sun.style.display="block";
        moon.style.display="none";
    }else{
        sun.style.display="none";
        moon.style.display="block";
    }
    document.body.classList.toggle("qoravoy");
});
btn.addEventListener("click",()=>{
 if(input.value.trim().length<1){
    alert("bror narsa yozing");
 }else{
    addTodo();
 }
});
function   addTodo(){
    const li=document.createElement("li");
     li.innerHTML=`<div class="left" > 
     <input type="checkbox" class="check" onclick='completed(this)' >
     <h2>${input.value}<h2>
     </div>
     <div class="right">
     <button class="edit-btn" onclick="editTodo(this)"><i class="fa-solid fa-pen"></i><button>
     <button class="delete-btn" onclick="deleteTodo(this)"><i class="fa-solid fa-trash"></i><button>
     </div>`;
     ul.appendChild(li);
     input.value="";
}
function completed(e){
    console.log(e);
    
    if(e.checked==true){
        e.parentNode.children[1].style.textDecoration = "line-through";
    }else{
        e.parentNode.children[1].style.textDecoration = "none";
    }
}
function  deleteTodo(e){
    ul.removeChild(e.parentNode.parentNode)
    
}
function editTodo(e){
    input.value=e.parentNode.parentNode.children[0].children[1].textContent
    ul.removeChild(e.parentNode.parentNode);
    
}
input.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        if(input.value.trim().length<1){
            alert("bror narsa yozing");
         }else{
            addTodo();
         }
    }
})