let key = document.querySelector("#input_data")
let out = document.querySelector("#out")
let  Submit = document.querySelector("#Submit")

Submit.addEventListener("click",()=>{
out.textContent+=key.value
})


