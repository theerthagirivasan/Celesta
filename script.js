document.getElementById("play-celesta");
document.getElementById("A").style.display="none";
document.getElementById("C").style.display="none";
document.getElementById("D").style.display="none";
document.getElementById("F").style.display="none";
document.getElementById("G").style.display="none";
document.getElementById("a").style.display="none";
document.getElementById("c").style.display="none";
document.getElementById("d").style.display="none";
document.getElementById("f").style.display="none";
document.getElementById("g").style.display="none";

//ClickHere
function ClickHere(){
    document.getElementById("play-celesta").style.display="none";
    document.getElementById("A").style.display="block";
    document.getElementById("C").style.display="block";
    document.getElementById("D").style.display="block";
    document.getElementById("F").style.display="block";
    document.getElementById("G").style.display="block";

    const audioId=document.getElementById("Clickaud");
    audioId.currentTime=0;
    audioId.play();
}

//Audio Section
function A(){
    const audioId=document.getElementById("Aaud");
     audioId.currentTime=0;
    audioId.play();
}
function C(){
    const audioId=document.getElementById("Caud");
     audioId.currentTime=0;
    audioId.play();
}
function D(){
    const audioId=document.getElementById("Daud");
     audioId.currentTime=0;
    audioId.play();
}
function F(){
    const audioId=document.getElementById("Faud");
     audioId.currentTime=0;
    audioId.play();
}
function G(){
    const audioId=document.getElementById("Gaud");
     audioId.currentTime=0;
    audioId.play();
}


//KeyEventListener
document.addEventListener('keydown', function(e){
    const keys=e.key.toUpperCase();
    if(keys==='A'){
        A().currentTime=0;
    }
    if(keys==='C'){
        C().currentTime=0;
    }
    if(keys==='D'){
        D().currentTime=0;
    }
    if(keys==='F'){
        F().currentTime=0;
    }
    if(keys==='G'){
        G().currentTime=0;
    }
})