let btnTurnCoin = document.querySelector(".btnTurn");
let coin =  document.querySelector(".faceImage");
let FaceCoin = ["heads","tails"];



btnTurnCoin.addEventListener('click',()=>{
    coin.classList.add("animationCoin");
    const nameFace = document.querySelector(".faceIcon");
    nameFace.innerHTML = "XXXX";
    let randomFaceOfCoin = Math.floor(Math.random()*2);
    console.log(FaceCoin[randomFaceOfCoin]);
     setTimeout(()=>{
      coin.innerHTML=` <img class="faceImage " src="images/${FaceCoin[randomFaceOfCoin]}.svg" alt=" coin">`;
        coin.classList.remove("animationCoin");
        nameFace.innerHTML = `${FaceCoin[randomFaceOfCoin]}`;
        
    },1000)

})

coin.addEventListener('click',()=>{
    coin.classList.add("animationCoin");
    const nameFace = document.querySelector(".faceIcon");
    nameFace.innerHTML = "XXXX";
    let randomFaceOfCoin = Math.floor(Math.random()*2);
    console.log(randomFaceOfCoin+1);
    setTimeout(()=>{
        coin.innerHTML=` <img class="faceImage " src="images/${FaceCoin[randomFaceOfCoin]}.svg" alt=" coin">`;
        coin.classList.remove("animationCoin");
        nameFace.innerHTML = `${FaceCoin[randomFaceOfCoin]}`;
        
    },1000)
})