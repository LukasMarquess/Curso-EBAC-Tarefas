const form = document.querySelector('form');

function ae(a,b){
    return Number(b)>Number(a);
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const campA = document.getElementById("Campo A");
    const campB = document.getElementById("Campo B");

    if(Number(campB.value)>Number(campA.value)){
        document.querySelector('.sucess').style.display = 'inline-block';
        document.querySelector('.erro-A').style.display = 'none';
        campA.style=' ';
        campA.value = '';
        campB.value = '';
    }
    else{
        document.querySelector('.erro-A').style.display = 'inline-block';
        document.querySelector('.sucess').style = '';
        campA.style.border = '2px solid red';
    }

});