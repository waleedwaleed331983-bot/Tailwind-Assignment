let main = document.querySelector("#main")

let imgs = document.querySelectorAll("#little")

for (let i = 0; i < imgs.length; i++) {
    imgs[i].addEventListener("click" , function(e){
        main.src = e.target.src
    })
}