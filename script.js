var text = document.querySelector("h5")
var addFriend = document.querySelector("#add")
var removeFriend = document.querySelector("#remove")

addFriend.addEventListener("click",function(){
    text.innerHTML = "Hurray!! You are now Friends"
    text.style.color = "green"
})

removeFriend.addEventListener("click",function(){
    text.innerHTML = "Stranger"
    text.style.color = "red"

})