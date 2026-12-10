let gioco = false;
let Arr_tentativi = [];
let tentativi = 7;
tentativi = parseInt(tentativi);
let numero;
numero = Math.random() * 100;
numero = parseInt(numero);
console.log(numero);

function mostraIstruzioni() {
    let paragrafo;
    paragrafo = document.getElementById("Istruzioni");

    paragrafo.classList.toggle("NascondiIstruzioni");
}

function gioca() {
    let paragrafo;
    paragrafo = document.getElementById("DivGame");
    paragrafo.classList.toggle("NascondiParagrafo");

    if (gioco == false) {
        gioco = true;


    } else {
        gioco = false;
    }
    console.log("stato gioco: " + gioco);
}


function scrivi() {
    let suggerimenti;
    let numeri_inseriti;
    let input;
    let tentativi_output;
    numero = parseInt(numero);


    if (gioco == true) {
        input = document.getElementById("PosizioneForm").value;
        input = parseInt(input);
        suggerimenti = document.getElementById("Suggerimenti");
        tentativi--;

        if (tentativi != 0) {
            if (Arr_tentativi.includes(input) == false) {
                Arr_tentativi.push(input);

                if (input == numero) {
                    //vinto
                    suggerimenti.innerHTML = "VINCITORE";
                    let pos;
                    pos = document.getElementById("Pos")
                    pos.classList.remove("NascondiVincitore");
                } else if (input < numero) {
                    suggerimenti.innerHTML = "il numero che cerchi è più grande";
                } else {
                    suggerimenti.innerHTML = "il numero che cerchi è più piccolo";
                }
            }else{
                alert("Numero già inserito");
            }
        } else {

            console.log("TENTATIVI ESAURITI");
            let pos1;
            pos1 = document.getElementById("Pos1")
            pos1.classList.remove("NascondiPerdita");
            suggerimenti.innerHTML = "il numero era : " + numero;
        }
        numeri_inseriti = document.getElementById("NumeriInseriti");
        numeri_inseriti.innerHTML = Arr_tentativi;
    }

    tentativi_output = document.getElementById("TentativiRimasti");
    tentativi_output.innerHTML = tentativi;
}