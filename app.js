let medioNavbar = document.getElementById("medioNavbar");
let bars = document.getElementById("bars");
let close =document.getElementById("close");
let loader = document.getElementById("loader");
let holImg1 = document.getElementById("holImg1");
let holImg2 = document.getElementById("holImg2");
let holImg3 = document.getElementById("holImg3");
let holImg4 = document.getElementById("holImg4");
let holImg5 = document.getElementById("holImg5");
let holImg6 = document.getElementById("holImg6");
let holImg7 = document.getElementById("holImg7");
let closeImg1 = document.getElementById("closeImg1");
let closeImg2 = document.getElementById("closeImg2");
let closeImg3 = document.getElementById("closeImg3");
let closeImg4 = document.getElementById("closeImg4");
let closeImg5 = document.getElementById("closeImg5");
let closeImg6 = document.getElementById("closeImg6");
let closeImg7 = document.getElementById("closeImg7");
let closeImg8 = document.getElementById("closeImg8");
let closeImg9 = document.getElementById("closeImg9");
let sliderTrack = document.getElementById("sliderTrack");
let secondSwiper = document.getElementById("secondSwiper");
let closeSwiper =document.getElementById("closeSwiper");
let secondSwiperIn =document.getElementById("secondSwiperIn");
let secondSwiperImg = document.getElementById("secondSwiperImg")
let tugma =document.getElementById("salom");
let rasmlar =document.getElementById("ora");

let navbar = document.getElementById("navbar")
window.addEventListener("DOMContentLoaded" , function(){
    loader.classList.add("loder");
})
bars.addEventListener("click" , function(){
    medioNavbar.style.top="0";
})
close.addEventListener("click" , function(){
    medioNavbar.style.top="-200vh";
})
const languageSelect = document.getElementById("languageSelect");
const selectedLanguage = document.getElementById("selectedLanguage");

languageSelect.addEventListener("change", function() {
    selectedLanguage.value = this.value;
});
function opnenHolImg1(){
    holImg1.style.top="0";
}
closeImg1.addEventListener("click" , function(){
    holImg1.style.top="-150%";
})
function opnenHolImg2(){
    holImg2.style.top="0";
}
closeImg2.addEventListener("click" , function(){
    holImg2.style.top="-150%";
})
function opnenHolImg3(){
    holImg3.style.top="0";
}
closeImg3.addEventListener("click" , function(){
    holImg3.style.top="-150%";
})
function opnenHolImg4(){
    holImg4.style.top="0";
}
closeImg4.addEventListener("click" , function(){
    holImg4.style.top="-150%";
})
function opnenHolImg5(){
    holImg5.style.top="0";
}
closeImg5.addEventListener("click" , function(){
    holImg5.style.top="-150%";
})
function opnenHolImg6(){
    holImg6.style.top="0";
}
closeImg6.addEventListener("click" , function(){
    holImg6.style.top="-150%";
})
function opnenHolImg7(){
    holImg7.style.top="0";
}
window.addEventListener("scroll" , function(){
    if(window.scrollY > 100){
        navbar.classList.add("scrollNavbar")
    }else{
        navbar.classList.remove("scrollNavbar")
    }
})
secondSwiperImg.addEventListener("click" , function(){
    secondSwiperIn.style.top="0";
})
closeSwiper.addEventListener("click" , function(){
    secondSwiperIn.style.top="-170vh";
})
rasmlar.style.display ="none";
tugma.addEventListener("click", function(){
    if (rasmlar.style.display === "flex"){
        rasmlar.style.display = "none";
        tugma.textContent = "Ko'proq ko'rish";
    } else {
        rasmlar.style.display = "flex";
        tugma.textContent = "Yopish";
    }
});
function cl1() {
    holImg2.style.top="-170vh";
}
function cl2() {
    holImg3.style.top="-170vh";
}function cl3() {
    holImg4.style.top="-170vh";
}function cl4() {
    holImg5.style.top="-170vh";
}function cl5() {
    holImg6.style.top="-170vh";
}function cl6() {
    holImg7.style.top="-170vh";
}function cl0() {
    holImg1.style.top="-170vh";
}
function openSecSwiper(){
    secondSwiperIn.style.top="0";
}
function closeSecSwiper(){
    secondSwiperIn.style.top="-170vh";
}




// add options block



function tanla() {
    // Get the selected value from the dropdown
    let selectedCourse = document.getElementById("curses").value;

    // Get the course blocks by their IDs
    let english = document.getElementById("english");
    let iELTS = document.getElementById("IELTS");
    let cefr = document.getElementById("cefr");
    let tkt = document.getElementById("tkt");
    let multilevel = document.getElementById("multilevel");
    let rusTili = document.getElementById("rusTili");
    let topik = document.getElementById("topik");
    let math = document.getElementById("math");
    let aptis = document.getElementById("aptis");
    let prezidentMaktabi = document.getElementById("prezidentMaktabi");

    // Hide all blocks first
    english.style.display = "none";
     iELTS.style.display = "none";
     cefr.style.display = "none";
     tkt.style.display = "none";
     multilevel.style.display="none";
     rusTili.style.display="none";
     topik.style.display="none";
     math.style.display="none";
     aptis.style.display = "none";
     prezidentMaktabi.style.display = "none";

    // Show the selected course block based on the value

    
    if (selectedCourse === "Variant 1") {         
        english.style.display = "block";     
    } else if (selectedCourse === "Variant 2") {                 
        iELTS.style.display = "block";     
    }else if (selectedCourse === "Variant 3") {               
            cefr.style.display = "block";     
    }else if (selectedCourse === "Variant 4") {     
                tkt.style.display = "block";     
    }
    else if (selectedCourse === "Variant 5") {        
                 multilevel.style.display = "block";    
    }else if (selectedCourse === "Variant 6") {      
          rusTili.style.display = "block";     
    }else if (selectedCourse === "Variant 7") {  
        topik.style.display = "block";       
    } else if (selectedCourse === "Variant 8") { 
            math.style.display = "block";     
    }else if (selectedCourse === "Variant 9") {         
           aptis.style.display = "block";     
    }
    else if (selectedCourse === "Variant 10"){  
         prezidentMaktabi.style.display = "block";     
    } 
    else if (selectedCourse === "Variant 0"){            
             english.style.display = "block";             
             math.style.display = "block";             
             iELTS.style.display = "block";               
             cefr.style.display = "block";             
             tkt.style.display = "block";             
             multilevel.style.display = "block";             
             rusTili.style.display = "block";             
             topik.style.display = "block";             
             math.style.display = "block";             
             aptis.style.display = "block";             
             prezidentMaktabi.style.display = "block";     
}  
}

// add another link date to connect
// hello

let openn =document.getElementById("salom");
let rasmlar2 =document.getElementById("ora");

rasmlar2.style.display ="none";

openn.addEventListener("click", function(){
    if (rasmlar2.style.display ==="flex") {
        rasmlar2.style.display ="none";
        openn.textContent ="Ko'proq ko'rish"
    } else {
        rasmlar2.style.display ="flex";
        openn.textContent ="yopish";
    }
})



let openn2 =document.getElementById("salom2");
let rasmlar3 =document.getElementById("ora2");
rasmlar3.style.display ="none";

openn2.addEventListener("click", function(){
    if (rasmlar3.style.display ==="flex") {
        rasmlar3.style.display ="none";
        openn2.textContent ="Ko'proq ko'rish"
    } else {
        rasmlar3.style.display ="flex";
        openn2.textContent ="yopish";
    }
})

let openn3 =document.getElementById("salom3");
let rasmlar4 =document.getElementById("ora3");
rasmlar4.style.display ="none";

openn3.addEventListener("click", function(){
    if (rasmlar4.style.display ==="flex") {
        rasmlar4.style.display ="none";
        openn3.textContent ="Ko'proq ko'rish"
    } else {
        rasmlar4.style.display ="flex";
        openn3.textContent ="yopish";
    }
})



function submitForm(event) {
    event.preventDefault();
    const now =new Date();
    const formattedDateTime = now.toLocaleDateString();

  
    const formData = {
      name: document.querySelector('input[name="name"]').value,
      surname: document.querySelector('input[name="surname"]').value,
      phone: document.querySelector('input[name="phone"]').value,
      choice: document.querySelector('select[name="choice"]').value,
      submittedAt: formattedDateTime
    };
  
    fetch("https://script.google.com/macros/s/AKfycby1FGvHlCU2OdAueUhPsY2OsC6MaOgeXeEti0uQEEg7a5Os0xFNLZqahbF7D-HVTeYSpg/exec", {
      method: "POST",
      mode: "no-cors", // foydalanuvchidan xabar bo‘lmaydi, lekin jo‘natiladi
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
    .then(response => {
      console.log("Form submitted");
      alert("sizga tez orada aloqaga chiqishadi");
      window.location.href ="/login.html";
      
    })
    .catch(error => {
      console.error("Error submitting form:", error);
    });
  }

  let send  =document.getElementById("sendd");

  send.addEventListener("click", function(){
    send.style.backgroundColor ="red";
  })