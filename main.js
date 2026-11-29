const counter = document.getElementById("name");
const charCount = document.getElementById("charCount")


counter.addEventListener("input", ()=>{
    charCount.textContent = counter.value.length;
})