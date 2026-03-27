function imc() {
    let name = document.getElementById('name').value;
    let height = parseFloat(document.getElementById('height').value);
    let weight = parseFloat(document.getElementById('weight').value);

    let output = document.getElementById('output');

    let cm = height/100;
    let classification = '';

    if (!name || !height || !weight) {
        output.innerHTML = 'Ocorreu um erro. Digite seu nome, altura e peso.';
    } else {

        let calc = weight / (cm **2);

    if (calc < 18.5) {
        classification = 'você está a baixo do peso.';
    } else {
        if (calc < 25) {
            classification = 'você está com o peso normal.';
        } else {
            classification = 'você está acima do peso.';
        }
    }

    output.innerHTML = name + ' seu IMC é ' + calc.toFixed(2) + ' e ' + classification;
    }
}