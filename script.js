// DOM merepresentasikan semua yang ada di html dalam bentuk tree

// ======================
// Query Selector
// ======================

// const h1 = document.querySelector("#judul")
// console.log(h1)

// const box = document.querySelector(".box")
// console.log(box)


// ======================
// Event
// ======================

const tombolPeringatan = document.querySelector("#peringatan")
console.log(tombolPeringatan)

// Lakukan kejadian
// addEventListener( kejadian, aksi )
let angka = 0
tombolPeringatan.addEventListener("click", () => {
    console.log("Tombol Ditekan!", angka + 1)
    angka += 1
})


// ======================
// InnerText & InnerHTML
// ======================

// innerText
const ubahText = document.querySelector("#ubahTextBtn")
const h1 = document.querySelector("#judul")

ubahText.addEventListener("click", () => {
    h1.innerText = "Ini materi Java Script"
})


// innerHTML
const ubahHTML = document.querySelector("#ubahHtmlBtn")
const box1 = document.querySelector("#box1")

ubahHTML.addEventListener("click", () => {
    console.log(box1.innerHTML)
    box1.innerHTML = `
    <h3>Textnya sudah berubah ✍️</h3>
    <a href="https://www.google.com">Link google</a>
    `
})


const ubahStyle = document.querySelector("#ubahBox3")
const box3 = document.querySelector("#box3")

ubahStyle.addEventListener("click", () => {
    box3.innerHTML = `
    <h1>Nama</h1>`
})


// Manipulasi class
const overlayBtn = document.querySelector("#showOverlayBtn")
const overlay = document.querySelector("#overlay")
const tutup = document.querySelector("#closeOverlayBtn")

overlayBtn.addEventListener("click", () => {
    overlay.classList.add("active")
})

tutup.addEventListener("click", () => {
    overlay.classList.remove("active")
})