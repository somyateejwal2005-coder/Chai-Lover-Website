// LIGHT / DARK MODE
function toggleMode(){
    document.body.classList.toggle('dark-mode');
}

// FILTER BY MOOD
function filterMood(mood){
    const cards = document.querySelectorAll('.card');
    cards.forEach(card=>{
        if(mood==='all'){ card.style.display='block'; }
        else{ card.style.display = card.classList.contains(mood) ? 'block':'none'; }
    });
}

// ADD TO CART
function addToCart(item){
    alert(item + " added to cart! (fake cart)");
}

// QUOTES POPUP
function showQuote(quote){
    const popup = document.getElementById('quotePopup');
    document.getElementById('quoteText').innerText = quote;
    popup.style.display='block';
}
function closeQuote(){
    document.getElementById('quotePopup').style.display='none';
}

// CONTACT FORM
function submitForm(e){
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    e.target.reset();
}

// SLIDESHOW
let slideIndex = 0;
function showSlides(){
    let slides = document.getElementsByClassName("slides");
    for(let i=0;i<slides.length;i++){ slides[i].style.display="none"; }
    slideIndex++;
    if(slideIndex > slides.length){ slideIndex=1; }
    slides[slideIndex-1].style.display="block";
    setTimeout(showSlides, 3000); // change every 3 seconds
}
showSlides();
