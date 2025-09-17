let filterButtons = document.querySelectorAll(".filter-nav a");

console.log(filterButtons);

const petPromise = await fetch(
  "https://learnwebcode.github.io/pet-adoption-data/pets.json"
);

let allPets = await petPromise.json();

console.log(allPets);

let dayNow = new Date();

let animals = document.querySelector(".animals");

// Managing active link

filterButtons.forEach((button) => {
  button.addEventListener("click", manageButtons);
  button.addEventListener("click", manageCards);
});

function manageButtons() {
  filterButtons.forEach((btn) => {
    btn.classList.remove("active");
  });
  this.classList.add("active");
}

function manageCards() {
 
  const category = this.dataset.cat;
  let filteredPets =
    category === "all"
      ? allPets
      : allPets.filter((pet) => pet.species === category);

  renderCards(filteredPets);
}



function renderCards(petArray){

  // Clearing all old Cards
  animals.innerHTML = "";
  
  
  // Looping in pets


petArray.forEach((pet) => {


  let animalCard = document.createElement("div");

  animalCard.className = "animal-card";
  const wrapper = document.createElement("div");
  wrapper.className = "animal-card-text";
  let header = document.createElement("h3");
  header.textContent = `${pet.name}`;
  let small = document.createElement("small");
  let spanOne = document.createElement("span");
  spanOne.className = "age";
  spanOne.textContent = `${dayNow.getFullYear() - pet.birthYear} Years old`;
  let spanTwo = document.createElement("span");

  spanTwo.className = "species";

  spanTwo.textContent = `${pet.species}`;

  small.appendChild(spanOne);
  small.appendChild(spanTwo);

  let description = document.createElement("p");

  description.textContent = `${pet.description}`;

  let link = document.createElement("a");

  link.href = `${pet.photo}`;

  link.className = "primary-btn";

  link.textContent = `adopt ${pet.name}`;

  link.target = "__blank";

  let photo = document.createElement("div");

  photo.className = "animal-card-photo";

  let img = document.createElement("img");

  img.src = `${pet.photo}`;

  img.alt = `A ${pet.species} names ${pet.name}`;

  photo.appendChild(img);

  wrapper.appendChild(header);
  wrapper.appendChild(small);
  wrapper.appendChild(description);
  wrapper.appendChild(link);

  animalCard.appendChild(wrapper);

  animalCard.appendChild(photo);

  animals.appendChild(animalCard);
});
}

renderCards(allPets)
  




/*
  <div class="animal-card-text">
          <h3>Meowsalot</h3>
          <small>
            <span class="age">3 Yeard old </span> -
            <span class="species">Cat</span></small
          >
          <p>
            Meowsalot is a talkative friend that loves to play and is great with
            children. He is looking for a forever home today!
          </p>
          <a href="#" class="primary-btn"> Adopt Meowsalot</a> 
       
        <div class="animal-card-photo">
          <img
            src="https://learnwebcode.github.io/pet-adoption-data/photos/meowsalot.webp"
            alt="A cat named Meowsalot"
          />
        </div>
      </div>
*/
