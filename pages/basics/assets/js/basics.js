const body = document.body;
console.log("✅ JS is loaded");

const grandparent = document.querySelector('.grandparent');
const parentAll = Array.from(document.getElementsByClassName('parent'));
//const parent2 = document.getElementById('parent');

let i = 1; 
for (p of parentAll){
    if (i == 1){
        p.firstElementChild.remove(); //may also use .children[0] for specific position
    }
    const child = document.createElement('div');
    child.classList.add('child');
    child.innerText = `newly created child ${i}`; 
    p.append(child);
    i++;
}

console.log('Creating new grandparent and cloning the parent and its child');

const newGrand = document.createElement('div');
newGrand.append('new 2 GRANDPARENT');
newGrand.className = 'grandparent';
body.append(newGrand);

for (let p of parentAll) {
    p.addEventListener('mouseover', ()=>{
        p.style.backgroundColor = "red";
    })
const parentclone = p.cloneNode(true);
newGrand.append(parentclone);
}
