

const btns = document.getElementsByClassName('calcBtn');
let str = ''
for (let btn of btns){
    btn.addEventListener('click', (event)=>{
    // if (event.target.value == "."){
    //     if (str.includes(".")){
    //     } else{
    //         str += event.target.value;
    //     }
    // }
    if (event.target.value == "="){
        if (str){
            let calAns = eval(str);
            str = "";
            document.getElementById('calAnswer').textContent = calAns;
            str += calAns;
        } else {
            document.getElementById('calAnswer').textContent = "INPUT NUMBERS FIRST";
        }
    } else {
        str += event.target.value;
        document.getElementById('calAnswer').textContent = str;
        document.getElementById('calAnswer').scrollLeft = document.getElementById('calAnswer').scrollWidth;
    }
    if (event.target.value == "C"){
        str = "";
        document.getElementById('calAnswer').textContent = "";
    }
});
}

