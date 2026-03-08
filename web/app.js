<<<<<<< HEAD
let calculatedsha256 = null;
let calculatedmd5 = null;

const selectButton = document.getElementById("fileButton");
const fileName = document.getElementById("fileName");

const expectedsha256Input = document.getElementById("expectedsha256");
const expectedmd5Input = document.getElementById("expectedmd5");
const calculatedsha256Element = document.getElementById("calculated_sha256");
const calculatedmd5Element = document.getElementById("calculated_md5");

selectButton.addEventListener("click", async () => {

    calculatedsha256Element.textContent = "sha256 (calculating...)";
    calculatedmd5Element.textContent = "md5 (calculating...)";

    const result = await window.pywebview.api.choose_file();

    if(result.name){

        fileName.textContent = result.name;

        calculatedsha256 = result.sha256;
        calculatedmd5 = result.md5;

        calculatedsha256Element.value = result.sha256;
        calculatedmd5Element.value = result.md5;

        verifyHashes();

    }else{

        calculatedsha256Element.textContent = "sha256 (no file selected)";
        calculatedmd5Element.textContent = "md5 (no file selected)";

    }

});


function verifyHashes(){

    const expectedsha256 = expectedsha256Input.value.trim().toLowerCase();
    const expectedmd5 = expectedmd5Input.value.trim().toLowerCase();
    const calculatedsha256 = calculatedsha256Element.value.trim().toLowerCase();
    const calculatedmd5 = calculatedmd5Element.value.trim().toLowerCase();

    if(!calculatedsha256){
        return;
    }

    if(expectedsha256){

        if(calculatedsha256 === expectedsha256){
            expectedsha256Input.classList.add("hash_valid");
            expectedsha256Input.classList.remove("hash_invalid");
            calculatedsha256Element.classList.add("hash_valid");
            calculatedsha256Element.classList.remove("hash_invalid");
        }
        else{
            expectedsha256Input.classList.add("hash_invalid");
            expectedsha256Input.classList.remove("hash_valid");
            calculatedsha256Element.classList.add("hash_invalid");
            calculatedsha256Element.classList.remove("hash_valid");
        }

    }
    else{
        expectedsha256Input.classList.remove("hash_valid","hash_invalid");
        calculatedsha256Element.classList.remove("hash_valid","hash_invalid");
    }

    if(expectedmd5){

        if(calculatedmd5 === expectedmd5){
            expectedmd5Input.classList.add("hash_valid");
            expectedmd5Input.classList.remove("hash_invalid");
            calculatedmd5Element.classList.add("hash_valid");
            calculatedmd5Element.classList.remove("hash_invalid");
        }
        else{
            expectedmd5Input.classList.add("hash_invalid");
            expectedmd5Input.classList.remove("hash_valid");
            calculatedmd5Element.classList.add("hash_invalid");
            calculatedmd5Element.classList.remove("hash_valid");
        }

    }
    else{
        expectedmd5Input.classList.remove("hash_valid","hash_invalid");
        calculatedmd5Element.classList.remove("hash_valid","hash_invalid");
    }

}


expectedsha256Input.addEventListener("input", verifyHashes);
expectedmd5Input.addEventListener("input", verifyHashes);


document.querySelectorAll(".calculated_hash, .hash_expected").forEach(el => {
    el.addEventListener("wheel", function(e){
        e.preventDefault();

        const target = this.scrollLeft + e.deltaY;
        const start = this.scrollLeft;
        const duration = 150;
        const startTime = performance.now();

        const animate = (time) => {
            const progress = Math.min((time - startTime) / duration, 1);
            this.scrollLeft = start + (target - start) * progress;

            if(progress < 1){
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    });
=======
let calculatedsha256 = null;
let calculatedmd5 = null;

const selectButton = document.getElementById("fileButton");
const fileName = document.getElementById("fileName");

const expectedsha256Input = document.getElementById("expectedsha256");
const expectedmd5Input = document.getElementById("expectedmd5");
const calculatedsha256Element = document.getElementById("calculated_sha256");
const calculatedmd5Element = document.getElementById("calculated_md5");

selectButton.addEventListener("click", async () => {

    calculatedsha256Element.textContent = "sha256 (calculating...)";
    calculatedmd5Element.textContent = "md5 (calculating...)";

    const result = await window.pywebview.api.choose_file();

    if(result.name){

        fileName.textContent = result.name;

        calculatedsha256 = result.sha256;
        calculatedmd5 = result.md5;

        calculatedsha256Element.value = result.sha256;
        calculatedmd5Element.value = result.md5;

        verifyHashes();

    }else{

        calculatedsha256Element.textContent = "sha256 (no file selected)";
        calculatedmd5Element.textContent = "md5 (no file selected)";

    }

});


function verifyHashes(){

    const expectedsha256 = expectedsha256Input.value.trim().toLowerCase();
    const expectedmd5 = expectedmd5Input.value.trim().toLowerCase();
    const calculatedsha256 = calculatedsha256Element.value.trim().toLowerCase();
    const calculatedmd5 = calculatedmd5Element.value.trim().toLowerCase();

    if(!calculatedsha256){
        return;
    }

    if(expectedsha256){

        if(calculatedsha256 === expectedsha256){
            expectedsha256Input.classList.add("hash_valid");
            expectedsha256Input.classList.remove("hash_invalid");
            calculatedsha256Element.classList.add("hash_valid");
            calculatedsha256Element.classList.remove("hash_invalid");
        }
        else{
            expectedsha256Input.classList.add("hash_invalid");
            expectedsha256Input.classList.remove("hash_valid");
            calculatedsha256Element.classList.add("hash_invalid");
            calculatedsha256Element.classList.remove("hash_valid");
        }

    }
    else{
        expectedsha256Input.classList.remove("hash_valid","hash_invalid");
        calculatedsha256Element.classList.remove("hash_valid","hash_invalid");
    }

    if(expectedmd5){

        if(calculatedmd5 === expectedmd5){
            expectedmd5Input.classList.add("hash_valid");
            expectedmd5Input.classList.remove("hash_invalid");
            calculatedmd5Element.classList.add("hash_valid");
            calculatedmd5Element.classList.remove("hash_invalid");
        }
        else{
            expectedmd5Input.classList.add("hash_invalid");
            expectedmd5Input.classList.remove("hash_valid");
            calculatedmd5Element.classList.add("hash_invalid");
            calculatedmd5Element.classList.remove("hash_valid");
        }

    }
    else{
        expectedmd5Input.classList.remove("hash_valid","hash_invalid");
        calculatedmd5Element.classList.remove("hash_valid","hash_invalid");
    }

}


expectedsha256Input.addEventListener("input", verifyHashes);
expectedmd5Input.addEventListener("input", verifyHashes);


document.querySelectorAll(".calculated_hash, .hash_expected").forEach(el => {
    el.addEventListener("wheel", function(e){
        e.preventDefault();

        const target = this.scrollLeft + e.deltaY;
        const start = this.scrollLeft;
        const duration = 150;
        const startTime = performance.now();

        const animate = (time) => {
            const progress = Math.min((time - startTime) / duration, 1);
            this.scrollLeft = start + (target - start) * progress;

            if(progress < 1){
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    });
>>>>>>> b0ee94f23cebc623fb99ce9034116fad72315162
});