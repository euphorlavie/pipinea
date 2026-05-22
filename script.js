let dialogues = [

    {
        text: "heiiiiiiii yow!",
        avatar: "excited.png"
    },
    {
        text: "i ada pantunnnnn!!!",
        avatar: "excited.png"
    },
    {
        text: "ayu ting ting makan sarden",
        avatar: "smile.png"
    },
    {
        text: "do u think i have forgotten???",
        avatar: "smile.png"
    },
    {
        text: "hope today brings you everything you've been wishing for, bub",
        avatar: "excited.png"
    },
    {
        text: "happy birthday, istrinya heeseungggg!!!",
        avatar: "excited.png"
    },
    
]

let index = 0

function typeText(text) {
    let i = 0
    document.getElementById("text").innerHTML = ""
    let typing = setInterval(function() {
     document.getElementById("text").innerHTML += text[i]
     i++
     if (i >= text.length) {
        clearInterval(typing)
     }
    }, 100)
}

function nextText() {
    let container = document.getElementById("container")
    container.classList.add("fade")

    setTimeout(function () {
        index++

        let music = document.getElementById("music")
        if (index == 3) {
            music.play()
        }

        if (index < dialogues.length) {
            typeText(dialogues[index].text)
            document.getElementById("avatar").src = dialogues[index].avatar

            if (index == dialogues.length - 1) {
                document.getElementById("nextBtn").innerHTML = "claim ur mail ››"
                document.getElementById("nextBtn").onclick = showEnvelope
            }
        }

        container.classList.remove("fade")
    }, 300)
}

typeText(dialogues[0].text)
document.getElementById("avatar").src = dialogues[0].avatar

function showEnvelope() {
    document.querySelector(".container").style.display = "none"
    document.getElementById("nextBtn").style.display = "none"
    const envelope = 
    document.getElementById("envelope");
    envelope.style.display = "block";
    setTimeout(() => {
        envelope.classList.add("show-envelope");
    }, 50)
    setTimeout(() => {
        document.getElementById("paper")
        .classList.add("paper-up")
    setTimeout(() => {
        document.getElementById("openLetterBtn").classList.add("show-open-btn");
    }, 2500)
    }, 1300)
}

document
.getElementById("openLetterBtn")
.addEventListener("click", () => {
    document
    .getElementById("envelope")
    .style.opacity = "0";

    setTimeout(() => {
        document
        .getElementById("letterPage")
        .classList.add("show-letter")
        typeLetter();
    }, 1000);
});
const letterMessage =`
semoogaaaa u mnjadi org sukses, i think u berpotensi jd istri CEO😘. btw, ini web pertama i. jdii msi banya kurangnya🥲. hmss, i gx bisa berkata kata si jujur. eh tp i nemu paragraf, bgoes. hehe.

    Harap demi harap dilangitkan kembali dan semoga demi semoga diucapkan dengan lantang oleh semua penduduk bumi yang menyayangimu.

    Terlahir sebagai manusia yang ceritanya dirangkai dengan hebat oleh Sang penulis semesta. Senang mengenal manusia penuh kejutan sepertimu, yang dibuat tertawa dengan tingkahnya yang tak terduga, yang dibuat kesal dengan seribu keusilannya.

    Alam bersenandung ria dipimpin oleh matahari yang menyorotkan cahaya yang paling indah dengan bentuk bulat sempurna menyambut yang sedang bertambah. Lihatlah bahkan alam pun ikut serta merayakan perayaan hari baikmu, dan tentu saja perayaan tak akan berhenti sampai di sini.

Sekali lagi,
Selamat bertambah usia, bokem😏.
Tulungagung, 23 Mei 2026.`;

function typeLetter() {
    let i = 0;
    const speed = 25;
    const target =
    document.getElementById("letterText");
    const letterBox =
    document.querySelector(".letterBox");
    const foto =
    document.getElementById("letterFoto");


    function typing() {
        if (i < letterMessage.length) {
            target.innerHTML +=
            letterMessage.charAt(i);
            i++;

            setTimeout(typing, speed); 
        }else{
            foto.classList.add("show-foto");
            setTimeout(() => {
            }, 100)
        }
    }
    typing();
}