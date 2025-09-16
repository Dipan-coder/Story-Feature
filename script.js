//array of objects

let arr = [
    {dp:"https://img.freepik.com/premium-photo/jai-hind-image-vibrant-india_991410-664.jpg",
        story:""}
]


function renderStories(){
const storiyan = document.querySelector("#storiyan")
let clutter = ""
arr.forEach((elem,idx)=>{
    clutter += `<div class="story">
                <img id="${idx}" src="${elem.dp}" alt="">
                </div>`
})
storiyan.innerHTML = clutter
}

document.addEventListener("DOMContentLoaded",()=>{

const storiyan = document.querySelector("#storiyan")
const fullScreen = document.querySelector("#full-screen")

storiyan.addEventListener("click",(dets)=>{
    fullScreen.style.display = "block"
    let value = arr[dets.target.id].story
    fullScreen.style.backgroundImage = `url(${value})`

    setTimeout(() => {
        fullScreen.style.display = "none"  
    }, 3000);
})


let btn = document.querySelector("#btn")
btn.addEventListener("click",()=>{
    console.log("running")
    let dp = document.querySelector("#dp").value
    let story = document.querySelector("#story").value

    arr.push({dp,story})
    renderStories()
    console.log(arr)
})

renderStories()
})