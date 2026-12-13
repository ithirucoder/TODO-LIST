let key = document.querySelector("#input_data")
let out = document.querySelector("#out")
let  Submit = document.querySelector("#Submit")
let del = document.querySelector("#delete")
let text = document.querySelector("#d")
Submit.addEventListener("click",()=>{
    if(key.value==""){
        key.placeholder="Enter The Task To add..."
        return
    }
const row =document.createElement("tr")
const check=document.createElement("input")
const but =document.createElement("button")
but.textContent="Remove"
check.type="checkbox"
check.className="checked"
check.className="che"
check.classList.add("check");
const cdata =document.createElement("td")
cdata.appendChild(check)
const data =document.createElement("td")
const dbut=document.createElement("td")
dbut.appendChild(but)
data.textContent=key.value
row.append(cdata,data,dbut)
out.appendChild(row)
key.value=""
})

 