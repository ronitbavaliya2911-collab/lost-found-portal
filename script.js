function saveLost(e){
e.preventDefault()

// getting values
let name = document.getElementById("name1").value
let item = document.getElementById("item1").value
let place = document.getElementById("place1").value
let contact = document.getElementById("contact1").value
if(!/^[0-9]{10}$/.test(contact)){
let m = document.getElementById("msg")
m.style.color = "red"
m.innerText = "enter valid 10 digit number"
return
}

// simple check
if(name=="" || item=="" || place=="" || contact==""){
let m = document.getElementById("msg")
m.style.color = "red"
m.innerText = "please fill all fields"
return
}

// getting old data
let data = JSON.parse(localStorage.getItem("data")) || []

// adding new data
data.push({
name: name,
item: item,
place: place,
contact: contact,
type: "lost"
})

// saving again
localStorage.setItem("data", JSON.stringify(data))

let m = document.getElementById("msg")
m.style.color = "green"
m.innerText = "data saved"
}
function saveFound(e){
e.preventDefault()

let name = document.getElementById("name2").value
let item = document.getElementById("item2").value
let place = document.getElementById("place2").value
let contact = document.getElementById("contact2").value
if(!/^[0-9]{10}$/.test(contact)){
let m = document.getElementById("msg")
m.style.color = "red"
m.innerText = "enter valid 10 digit number"
return
}
// check empty
if(name=="" || item=="" || place=="" || contact==""){
let m = document.getElementById("msg")
m.style.color = "red"
m.innerText = "please fill all fields"
return
}


let data = JSON.parse(localStorage.getItem("data")) || []

data.push({
name: name,
item: item,
place: place,
contact: contact,
type: "found"
})

localStorage.setItem("data", JSON.stringify(data))

let m = document.getElementById("msg")
m.style.color = "green"
m.innerText = "data saved"

}
function showData(){

let data = JSON.parse(localStorage.getItem("data")) || []

let table = document.getElementById("table")

data.forEach((d,index)=>{
let row = table.insertRow()

row.insertCell(0).innerHTML = d.name
row.insertCell(1).innerHTML = d.item
row.insertCell(2).innerHTML = d.place
row.insertCell(3).innerHTML = d.contact
row.insertCell(4).innerHTML = d.type

// return button
let btn = document.createElement("button")
btn.innerText = "Returned"

btn.onclick = function(){

let m = document.getElementById("msg")

m.style.color = "green"
m.innerText = "item marked as returned"

let newData = JSON.parse(localStorage.getItem("data")) || []

newData = newData.filter(item => 
!(item.name === d.name &&
  item.item === d.item &&
  item.place === d.place &&
  item.contact === d.contact &&
  item.type === d.type)
)

localStorage.setItem("data", JSON.stringify(newData))

setTimeout(()=>{
location.reload()
},1000)

}

row.insertCell(5).appendChild(btn)

})

}
