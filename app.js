let boxes = document.querySelectorAll(".box");
let resbtn = document.querySelectorAll("#reset");

let turnO = true;

const winpatters = [[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }
        else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
       checkwiner();
    })
});

const checkwiner = () =>{
    for( let pattern of winpatters){
        let pos1 =boxes[pattern[0]].innerText;
        let pos2 =boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                alert("winner :"   + " "+  pos1);
            }
        }


    }
};

resbtn[0].addEventListener("click" , () =>{
    boxes.forEach((box)=>{
        box.innerText = "";
        box.disabled=false;
    });
    turno=true;
});