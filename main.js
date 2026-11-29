const counter = document.getElementById("name");
const charCount = document.getElementById("charCount")


counter.addEventListener("input", ()=>{
    charCount.textContent = counter.value.length;
})



function showAlert(){
    alert("clicked me after 1st commit!!!!!!!!")
}