let key = document.querySelector("#input_data")
let out = document.querySelector("#out")
let  Submit = document.querySelector("#Submit")
let del = document.querySelector("#delete")
let text = document.querySelector("#d")

Submit.addEventListener("click",()=>{
out.textContent+=key.value
})

del.addEventListener("click",function(){
    key.value = ""
    out.textContent = ""
})


