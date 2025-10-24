victorias=[]
derrotas=[]
// while (victorias==3 || derrotas==0) {

// }

    alert("juguemos piedra papel o tijera.")
let juego=prompt("🪨, 🧻 o ✂️; escoje una opcion")
let maquina=Math.floor(Math.random()* (3 - 1 + 1) + 1)
let rival;
if (maquina==1){
    rival="🪨"
}
else if (maquina==2) {
    rival="🧻"
}
else if (maquina==3) {
    rival="✂️"
}

if (juego=="🪨"){
    if(rival=="🪨"){
        alert("usted ha empatado")
    }else if(rival=="🧻"){
        alert("usted pierde")
        victorias++
    }else if(rival=="✂️"){
        alert("usted gana")
        derrotas++
    }
}