// ELEMENTS

const form = document.getElementById("mortgageForm");

const amount = document.getElementById("amount");
const term = document.getElementById("term");
const rate = document.getElementById("rate");

const mortgageTypes = document.querySelectorAll(
    'input[name="type"]'
);

const emptyState = document.getElementById("emptyState");
const resultsState = document.getElementById("resultsState");

const monthlyRepayment =
document.getElementById("monthlyRepayment");

const totalRepayment =
document.getElementById("totalRepayment");

const clearBtn =
document.getElementById("clearBtn");

// FORMAT INPUT WITH COMMAS

function formatNumberInput(value) {

    // Remove everything except digits
    value = value.replace(/\D/g, "");

    if (value === "") return "";

    return Number(value).toLocaleString("en-GB");

}

// FORMAT MORTGAGE AMOUNT AS USER TYPES

amount.addEventListener("input", function () {

    amount.addEventListener("input", function(){

    this.value = formatNumberInput(this.value);

});

});

// SHOW ERROR

function showError(input){
    const field = input.closest(".field");
    field.classList.add("error");

}

// REMOVE ERROR

function removeError(input){
    const field = input.closest(".field");
    field.classList.remove("error");

}

// FORMAT MONEY

function formatCurrency(value){

    return "£" + value.toLocaleString("en-GB",{

        minimumFractionDigits:2,

        maximumFractionDigits:2

    });

}

// VALIDATE FORM

function validateForm(){

    let valid = true;

    removeError(amount);
    removeError(term);
    removeError(rate);

    document
        .querySelector(".radio-group")
        .closest(".field")
        .classList.remove("error");

    // Amount

    if(amount.value.replace(/,/g,"").trim()===""){

        showError(amount);

        valid = false;

    }

    // Term

    if(term.value.trim()===""){

        showError(term);

        valid = false;

    }

    // Rate

    if(rate.value.trim()===""){

        showError(rate);

        valid = false;

    }

    // Mortgage Type

    const mortgageType =
    document.querySelector(
        'input[name="type"]:checked'
    );

    const radioField =
    document
        .querySelector(".radio-group")
        .closest(".field");

    if(mortgageType===null){

        radioField.classList.add("error");

        valid = false;

    }else{

        radioField.classList.remove("error");

    }

    return valid;

}

// CALCULATE

function calculateMortgage(){

    const principal = Number(
    amount.value.replace(/,/g, "")
);

    const years = Number(term.value);

    const annualRate = Number(rate.value);

    const monthlyRate = annualRate / 100 / 12;

    const totalMonths = years * 12;

    const mortgageType =
    document.querySelector(
        'input[name="type"]:checked'
    ).value;

    let monthlyPayment;

    let totalPayment;

    // Repayment Mortgage

    if(mortgageType==="repayment"){

        monthlyPayment =

        principal *

        (

            monthlyRate *

            Math.pow(1 + monthlyRate,totalMonths)

        )

        /

        (

            Math.pow(1 + monthlyRate,totalMonths)-1

        );

        totalPayment =
        monthlyPayment * totalMonths;

    }

    // Interest Only

    else{

        monthlyPayment =
        principal * monthlyRate;

        totalPayment =
        principal + (monthlyPayment * totalMonths);

    }

    monthlyRepayment.textContent =
    formatCurrency(monthlyPayment);

    totalRepayment.textContent =
    formatCurrency(totalPayment);

    emptyState.classList.add("hidden");

    resultsState.classList.remove("hidden");

}

// SUBMIT

form.addEventListener("submit",function(e){

    e.preventDefault();

    if(validateForm()){

        calculateMortgage();

    }

});

// CLEAR BUTTON

clearBtn.addEventListener("click",function(){

    form.reset();

    document.querySelectorAll(".field")
    .forEach(field=>removeError(field));

    resultsState.classList.add("hidden");

    emptyState.classList.remove("hidden");

});

// REMOVE ERROR ON INPUT

[amount, term, rate].forEach(input=>{

    input.addEventListener("input",()=>{
        removeError(input);
    });

});

// REMOVE RADIO ERROR

mortgageTypes.forEach(radio=>{

    radio.addEventListener("change",()=>{

            document
            .querySelector(".radio-group")
            .closest(".field")
            .classList.remove("error");

    });

});