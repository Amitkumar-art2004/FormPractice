let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");
let main = document.querySelector("main");

form.addEventListener("submit", function(dets){
    dets.preventDefault();

    let card = document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    let imgDiv = document.createElement("div");
    imgDiv.classList.add("img");

    let img = document.createElement("img");
    img.setAttribute("src", inputs[0].value);

    let text = document.createElement("div");
    text.classList.add("text");

    let h2 = document.createElement("h2");
    h2.textContent = inputs[1].value;

    let h4 = document.createElement("h4");
    h4.textContent = inputs[2].value;

    let p = document.createElement("p");
    p.textContent = inputs[3].value;

    text.appendChild(h2);
    text.appendChild(h4);
    text.appendChild(p);

    imgDiv.appendChild(img);

    profile.appendChild(imgDiv);
    profile.appendChild(text);

    card.appendChild(profile);

    main.appendChild(card);
    inputs.forEach(function(ent){
    if(ent.type !== "submit"){
        ent.value = ""
    }
   })
});















// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("main");
// form.addEventListener("submit", function(dets){
//     dets.preventDefault();
    
//     let card =  document.createElement("div")
//     card.classList.add("main .card")
//     let profile =  document.createElement("div")
//     profile.classList.add("main .card .profile")
//     let imgDiv =  document.createElement("div")
//     imgDiv.classList.add("main .card .profile .img")
//     let img =  document.createElement("img")
//     img.classList.add("main .card .profile .img img")
//     img.setAttribute("src",inputs[0].value)
//     let text =  document.createElement("div")
//     text.classList.add("main .card .text")
//     let h2 =  document.createElement("h2")
//     h2.classList.add("main .card .profile  h2")
//     h2.textContent = inputs[1].value;
//     let h4 =  document.createElement("h4")
//     h4.classList.add("main .card .profile h4")
//     h4.textContent = inputs[2].value;
//     let p =  document.createElement("p")
//     p.classList.add("main .card .profile p")
//     p.textContent = inputs[3].value;
//     text.appendChild(h2)
//     text.appendChild(h4)
//     text.appendChild(p)
//     imgDiv.append(img)
//     profile.appendChild(imgDiv)
//     profile.appendChild(text)
//     card.appendChild(profile)
//     main.appendChild(card)

// })