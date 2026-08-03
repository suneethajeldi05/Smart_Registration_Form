//=================================
// GET REQUIRED ELEMENTS
//=================================

let body = document.body;

let homePage = document.getElementById("homePage");
let formPage = document.getElementById("formPage");
let successPage = document.getElementById("successPage");

let startBtn = document.getElementById("startBtn");
let homeBtn = document.getElementById("homeBtn");

let password = document.getElementById("password");
let strength = document.getElementById("strength");

let profile = document.getElementById("profile");
let preview = document.getElementById("preview");

let country = document.getElementById("country");
let state = document.getElementById("state");




//=================================
// THEME SWITCHING
//=================================


function homeTheme(){

    body.style.background =

    "linear-gradient(135deg,#141E30,#243B55,#4FACFE)";

}


function formTheme(){

    body.style.background =

    "linear-gradient(135deg,#6A11CB,#2575FC,#8E2DE2)";

}


function successTheme(){

    body.style.background =

    "linear-gradient(135deg,#11998E,#38EF7D,#56CCF2)";

}



// DEFAULT THEME

homeTheme();





//=================================
// CLIENT SIDE ROUTING
//=================================


// HOME ---> FORM


startBtn.addEventListener("click",function(){


    homePage.style.display="none";

    formPage.style.display="block";

    successPage.style.display="none";


    formTheme();


});




// SUCCESS ---> HOME


homeBtn.addEventListener("click",function(){


    successPage.style.display="none";

    formPage.style.display="none";

    homePage.style.display="block";


    homeTheme();


});






//=================================
// PASSWORD STRENGTH METER
//=================================


password.addEventListener("input",function(){


    let value = password.value;



    // EMPTY


    if(value.length===0){

        strength.innerText="";

    }


    // WEAK


    else if(value.length<6){

        strength.innerText=

        "Weak Password";

        strength.style.color=

        "darkred";

    }



    // STRONG


    else if(

        value.length>=8 &&

        value.match(/[A-Z]/) &&

        value.match(/[a-z]/) &&

        value.match(/[0-9]/) &&

        value.match(/[@#$%^&*!]/)

    ){


        strength.innerText=

        "Strong Password";


        strength.style.color=

        "limegreen";


    }



    // MEDIUM


    else{


        strength.innerText=

        "Medium Password";


        strength.style.color=

        "orange";


    }



});






//=================================
// PROFILE PREVIEW
//=================================



profile.addEventListener("change",function(){


    let file = profile.files[0];


    if(file){


        preview.src=

        URL.createObjectURL(file);


        preview.style.display=

        "block";


    }


    else{

        preview.style.display=

        "none";

    }



});







//=================================
// COUNTRY ---> STATE
//=================================



country.addEventListener("change",function(){



    state.innerHTML="";


    let options=[];




    if(country.value==="India"){


        options=[

            "Andhra Pradesh",
            "Telangana",
            "Tamil Nadu",
            "Karnataka",
            "Kerala"

        ];


    }



    else if(country.value==="USA"){


        options=[

            "Texas",
            "California",
            "New York"

        ];


    }




    else if(country.value==="UK"){


        options=[

            "London",
            "Manchester",
            "Liverpool"

        ];


    }



    else{


        options=[

            "Select State"

        ];


    }




    for(let i=0;i<options.length;i++){


        let option =

        document.createElement("option");


        option.text=

        options[i];


        option.value=

        options[i];


        state.appendChild(option);


    }



});






//=================================
// PREVENT FUTURE DOB
//=================================



let currentDate = new Date();


let maxDate =

currentDate.toISOString().split("T")[0];


document.getElementById("dob")
.max=maxDate;

//=================================
// FORM VALIDATION
//=================================

let form = document.getElementById("registrationForm");


form.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;


    //=========================
    // NAME VALIDATION
    //=========================

    let name = document.getElementById("name")
        .value.trim();


    if (
        name.length < 3 ||
        !/^[A-Za-z ]+$/.test(name)
    ) {

        document.getElementById("nameError")
            .innerText = "Please enter a valid name.";

        isValid = false;

    }

    else {

        document.getElementById("nameError")
            .innerText = "";

    }



    //=========================
    // EMAIL VALIDATION
    //=========================

    let email = document.getElementById("email")
        .value.trim();


    if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email)
    ) {

        document.getElementById("emailError")
            .innerText = "Please enter a valid email.";

        isValid = false;

    }

    else {

        document.getElementById("emailError")
            .innerText = "";

    }



    //=========================
    // PHONE VALIDATION
    //=========================

    let phone = document.getElementById("phone")
        .value.trim();


    if (!/^[0-9]{10}$/.test(phone)) {

        document.getElementById("phoneError")
            .innerText = "Phone number must contain 10 digits.";

        isValid = false;

    }

    else {

        document.getElementById("phoneError")
            .innerText = "";

    }



    //=========================
    // PASSWORD VALIDATION
    //=========================

    let pass =
        document.getElementById("password")
            .value;


    if (

        !/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$%^&*!]).{8,}$/
            .test(pass)

    ) {

        document.getElementById("passwordError")
            .innerText =
            "Password must contain 8 characters, uppercase, lowercase, number and special symbol.";

        isValid = false;

    }

    else {

        document.getElementById("passwordError")
            .innerText = "";

    }



    //=========================
    // CONFIRM PASSWORD
    //=========================

    let confirmPassword =

        document.getElementById("confirmPassword")
            .value;


    if (pass !== confirmPassword) {

        document.getElementById("confirmError")
            .innerText =
            "Passwords do not match.";

        isValid = false;

    }

    else {

        document.getElementById("confirmError")
            .innerText = "";

    }




    //=========================
    // AGE VALIDATION
    //=========================

    let dob =
        document.getElementById("dob")
            .value;


    let birthDate =
        new Date(dob);


    let presentDate =
        new Date();


    let age =

        presentDate.getFullYear()
        -
        birthDate.getFullYear();



    let monthDifference =

        presentDate.getMonth()
        -
        birthDate.getMonth();



    if (

        monthDifference < 0 ||

        (
            monthDifference === 0 &&
            presentDate.getDate()
            <
            birthDate.getDate()
        )

    ) {

        age--;

    }


    if (age < 18) {

        document.getElementById("dobError")
            .innerText =
            "Age must be 18+.";

        isValid = false;

    }

    else {

        document.getElementById("dobError")
            .innerText = "";

    }




    //=========================
    // GENDER VALIDATION
    //=========================

    let gender =

        document.querySelector(

            'input[name="gender"]:checked'

        );


    if (!gender) {

        document.getElementById("genderError")
            .innerText =
            "Please select your gender.";

        isValid = false;

    }

    else {

        document.getElementById("genderError")
            .innerText = "";

    }




    //=========================
    // SKILLS VALIDATION
    //=========================

    let skills =

        document.querySelectorAll(

            'input[name="skills"]:checked'

        );


    if (skills.length < 2) {

        document.getElementById("skillsError")
            .innerText =
            "Please select atleast 2 skills.";

        isValid = false;

    }

    else {

        document.getElementById("skillsError")
            .innerText = "";

    }




    //=========================
    // COUNTRY VALIDATION
    //=========================

    if (country.value === "") {

        document.getElementById("countryError")
            .innerText =
            "Please select your country.";

        isValid = false;

    }

    else {

        document.getElementById("countryError")
            .innerText = "";

    }



    //=========================
    // STATE VALIDATION
    //=========================

    if (

        state.value === "" ||

        state.value === "Select State"

    ) {

        document.getElementById("stateError")
            .innerText =
            "Please select your state.";

        isValid = false;

    }

    else {

        document.getElementById("stateError")
            .innerText = "";

    }




    //=========================
    // TERMS VALIDATION
    //=========================

    let terms =
        document.getElementById("terms");


    if (!terms.checked) {

        document.getElementById("termsError")
            .innerText =
            "Please accept Terms & Conditions.";

        isValid = false;

    }

    else {

        document.getElementById("termsError")
            .innerText = "";

    }




    //==================================
    // SUCCESS PAGE
    //==================================

    if (isValid) {


        let selectedSkills = [];


        skills.forEach(function (skill) {

            selectedSkills.push(skill.value);

        });


        // FORM --> SUCCESS

        formPage.style.display = "none";

        successPage.style.display = "block";


        successTheme();



        //==============================
        // SUCCESS PHOTO
        //==============================


        let successPhoto =

            document.getElementById("successPhoto");


        if (profile.files[0]) {

            successPhoto.src =

                URL.createObjectURL(

                    profile.files[0]

                );


            successPhoto.style.display =

                "block";

        }

        else {

            successPhoto.style.display =

                "none";

        }



        //==============================
        // SUCCESS DETAILS
        //==============================

        document.getElementById("successDetails")
            .innerHTML = `

            <h2>
            Welcome ${name} 🎉
            </h2>

            <p>
            <b>Email :</b>
            ${email}
            </p>

            <p>
            <b>Phone :</b>
            ${phone}
            </p>

            <p>
            <b>Country :</b>
            ${country.value}
            </p>

            <p>
            <b>State :</b>
            ${state.value}
            </p>

            <p>
            <b>Gender :</b>
            ${gender.value}
            </p>

            <p>
            <b>Skills :</b>
            ${selectedSkills.join(", ")}
            </p>

            <p>
            Thank You For Joining Our Platform.
            </p>

            `;



        //==============================
        // RESET FORM
        //==============================


        form.reset();

        preview.style.display = "none";

        strength.innerText = "";

    }

});