function displayJoke() {

    let btn = document.getElementById('btn')
    btn.addEventListener('click', () => {
        const jokes = [
                "Why don’t scientists trust atoms? Because they make up everything!",
                "I told my computer I needed a break, and it said: 'No problem, I’ll go to sleep.'",
                "Why did the scarecrow win an award? Because he was outstanding in his field!",
                "Parallel lines have so much in common… it’s a shame they’ll never meet.",
                "Why don’t programmers like nature? Too many bugs.",
                "I asked the librarian if the library had books on paranoia… she whispered, 'They’re right behind you.'",
                "Why did the math book look sad? Because it had too many problems.",
                "I told my WiFi we should see other people… now I’m feeling disconnected.",
                "Why did the bicycle fall over? Because it was two‑tired.",
                "I tried to catch fog yesterday… Mist!",
                "Why don’t skeletons fight each other? They don’t have the guts.",
                "I told my phone it was slow… it froze.",
                "Why did the coffee file a police report? It got mugged.",
                "I asked my dog what’s two minus two… He said nothing.",
                "Why did the tomato blush? Because it saw the salad dressing!"
                    ];
        let randomIndex = Math.floor(Math.random() * jokes.length);
        let joke = jokes[randomIndex]; 
        let jokeContainer = document.querySelector('.jokeContainer');
        let jokeP = document.createElement('p');
        jokeContainer.style.padding = '12px';
        jokeP.innerHTML =  `<p>&#9755; ${joke} 😂😂😂</p>`;
        jokeContainer.appendChild(jokeP);


        let resetBtn = document.getElementById('reset-btn');

        resetBtn.addEventListener('click', () => {

            jokeContainer.innerHTML = ''; 
            jokeContainer.style.padding = '0px';
            jokeContainer.style.margein = '0px';


    })
    })
}


    



displayJoke();





