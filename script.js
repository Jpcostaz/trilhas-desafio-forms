const emailInput = document.querySelector('#email');
const emailRule = document.querySelector('#email-rule');

const cpfInput = document.querySelector('#cpf');
const cpfRule = document.querySelector('#cpf-rule');

const dataInput = document.querySelector('#dataDeNasc');
const dataRule = document.querySelector('#dataDeNasc-rule');

const telInput = document.querySelector('#telefone');
const telRule = document.querySelector('#telefone-rule')


function validarCpf(cpf){

    //PRIMEIRO DIGITO 
    if(cpf.length !== 11){
        return false;
    }
    if(/^(\d)\1{10}$/.test(cpf)){
        return false;
    }
    let soma = 0;
    for (let i=0; i<9; i++){
        soma += Number(cpf[i]) * (10 - i);
    }
    let resto = soma % 11;
    let primeiroDigito = 0;
    if(resto < 2){
        primeiroDigito = 0;
    } else {
        primeiroDigito = 11 - resto;
    }
    if(primeiroDigito !== Number(cpf[9])){
        return false;
    }


    // SEGUNDO DIGITO

    soma = 0;
    for (let i = 0; i<10; i++){
        soma += Number(cpf[i]) * (11 - i);
    }
    resto = soma % 11;
    let segundoDigito = 0;
    if(resto < 2){
        segundoDigito = 0;
    } else {
        segundoDigito = 11 - resto;
    }
    if(segundoDigito !== Number(cpf[10])){
        return false;
    }
    return true;

}

function validarData(data) {
    const dia = Number(data.substring(0, 2));
    const mes = Number(data.substring(2, 4));
    const ano = Number(data.substring(4, 8));

    const dataInformada = new Date(ano, mes - 1, dia);
    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    const dataExiste =
        dataInformada.getDate() === dia &&
        dataInformada.getMonth() === mes - 1 &&
        dataInformada.getFullYear() === ano;

    return dataExiste && dataInformada <= hoje;
}

function validarTelefone(telefone) {
    const ddds = [
        11, 12, 13, 14, 15, 16, 17, 18, 19,
        21, 22, 24, 27, 28,
        31, 32, 33, 34, 35, 37, 38,
        41, 42, 43, 44, 45, 46, 47, 48, 49,
        51, 53, 54, 55,
        61, 62, 63, 64, 65, 66, 67, 68, 69,
        71, 73, 74, 75, 77, 79,
        81, 82, 83, 84, 85, 86, 87, 88, 89,
        91, 92, 93, 94, 95, 96, 97, 98, 99
    ];
    if (telefone.length !== 10 && telefone.length !== 11) {
        return false;
    }
    const ddd = Number(telefone.substring(0, 2));
    if (!ddds.includes(ddd)) {
        return false;
    }
    return true;
}

emailInput.addEventListener("input", () => {
    const value = emailInput.value;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const emailIsValid = emailRegex.test(value); 
    if(value === ""){
        emailRule.style.display = "none";
    } else {
        emailRule.style.display = "block";
        if (emailIsValid){
            emailRule.textContent='E-mail válido';
            emailRule.classList.add("validRule")
        } else {
            emailRule.classList.remove("validRule")
            emailRule.textContent='Insira um e-mail válido';
        }

    }    
})

cpfInput.addEventListener("input", () => {
    cpfInput.value = cpfInput.value.replace(/\D/g, "").slice(0, 11);
    const value = cpfInput.value;
    const cpfIsValid = validarCpf(value);
    if(value === ""){
        cpfRule.style.display = "none";
    } else {
        cpfRule.style.display = "block";
        if (cpfIsValid){
            cpfRule.textContent='Cpf válido';
            cpfRule.classList.add("validRule")
        } else {
            cpfRule.classList.remove("validRule")
            cpfRule.textContent='Insira um cpf válido';
        }

    }    
})

dataInput.addEventListener("input", () => {
    let value = dataInput.value.replace(/\D/g, "").slice(0, 8);
    if (value.length > 4) {
        value = value.replace(/^(\d{2})(\d{2})(\d+)/, "$1/$2/$3");
    } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d+)/, "$1/$2");
    }
    dataInput.value = value;
    const dataNumerica = value.replace(/\D/g, "");
    const dataIsValid = validarData(dataNumerica);
    if (value === "") {
        dataRule.style.display = "none";
    } else {
        dataRule.style.display = "block";
        if (dataNumerica.length === 8 && dataIsValid) {
            dataRule.textContent = 'Data de nascimento válida';
            dataRule.classList.add("validRule");
        } else {
            dataRule.classList.remove("validRule");
            dataRule.textContent = 'Insira uma data válida';
        }
    }
});

telInput.addEventListener("input", () => {
    telInput.value = telInput.value.replace(/\D/g, "").slice(0, 11);
    const value = telInput.value;
    const telefoneIsValid = validarTelefone(value);
    if (value === "") {
        telRule.style.display = "none";
    } else {
        telRule.style.display = "block";
        if (telefoneIsValid) {
            telRule.textContent = 'Telefone válido';
            telRule.classList.add("validRule");
        } else {
            telRule.classList.remove("validRule");
            telRule.textContent = 'Insira um telefone válido';
        }
    }
});