function upDate(previewPic){
    const cont = document.getElementById("image");
    cont.style.backgroundImage = "url('" + previewPic.src + "')";
    cont.innerHTML = previewPic.alt;
}

// --- Ciclo con TAB usando FOR ---
document.addEventListener("keydown", function(event){
    if(event.key === "Tab"){
        event.preventDefault(); 

        const previews = document.querySelectorAll(".preview");
        const cont = document.getElementById("image");

        // Encontrar cuál imagen está actualmente activa
        let currentIndex = -1;

        for(let i = 0; i < previews.length; i++){
            if(cont.style.backgroundImage.includes(previews[i].src)){
                currentIndex = i;
                break;
            }
        }

        // PASAR A LA SIGUIENTE
        let nextIndex = currentIndex + 1;

        // Si ya no hay más imágenes, reinicia al fondo morado
        if(nextIndex >= previews.length){
            cont.style.backgroundImage = "";
            cont.innerHTML = "Pasa el mouse por una imagen de abajo para verla aquí.";
            return;
        }

        // Mostrar la siguiente usando el ciclo
        cont.style.backgroundImage = "url('" + previews[nextIndex].src + "')";
        cont.innerHTML = previews[nextIndex].alt;
    }
});