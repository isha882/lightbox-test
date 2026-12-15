const images = [
    {
        src : "https://www.paris-arc-de-triomphe.fr/var/cmn_inter/storage/images/_aliases/article_vignette_webp/2/0/1/9/120389102-1-fre-FR/08054bffdf83-Arc-de-triompche-cote-nord-est-800x800.webp.webp",
        title : "Arc de Triomphe",
        tag : "Place 1"
    },
    {
        src : "https://www.petitfute.com/medias/professionnel/233627/premium/originale/023691-paris-la-basilique-du-sacre-coeur-de-montmartre.jpg",
        title : "sacré-Cœur Basilica",
        tag : "Place 2"
    },
    {
        src : "https://s3.travel-cdn.net/pictures/22891/raw_edited.jpg?rev=7",
        title : "louvre Museum",
        tag : "Place 3"
    },
    {
        src : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScC840iCWVQh7_EyIjuWhLR0oQRZoqn9LFvBREOdkEjQ&s=10",
        title : "notre-Dame de Paris",
        tag : "Place 4"
    },
    {
        src : "https://hips.hearstapps.com/hmg-prod/images/gettyimages-1443023318-659d5cc42bafd.jpg?crop=0.5328094302554027xw:1xh;center,top",
        title : "Rue Cremix",
        tag : "Place 5"
    },
    {
        src : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9-vbJV0lpSElfAS7Jh1uFXR4rh9ejIpoNUV3uOmCWTxWtSC1mr2C-zsu_&s=10",
        title : "Petit Palais",
        tag : "Place 6"
    },
    {
        src : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfNg3CXGIcHPl850sreP6RDiRj4AR9bf2o7kYlzlJcRfLljtz8zNfrKQ4&s=10",
        title : "Medicini Palace",
        tag : "Place 7"
    },
    {
        src : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgACwmB9qqCsVqYHdAIcAiZRbM5WqL35NpL0E74QVPFl55W93JRBV2svA&s=10",
        title : "tuleries Garden",
        tag : "Place 8"
    },
    {
        src : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkIrRgp3Z3w4RpKyn1cYteE6ahcgRlxmM7RIFqxPX_2g&s=10",
        title : "opera garnier",
        tag : "Place 9"
    },
    {
        src : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXqw-dB2WzzKIjzuBbN73cNv5_XxBECc4qWHds4LCK8A&s=10",
        title : "Hotel de ville",
        tag : "Place 10"
    }
]

// document.querySelector(".filter-container").innerHTML = `
    // <article class="card">
    // <img
        // src = "${images[1].src}"
        // alt = "A garden"
        // />
        // <h3 class="card-title">${images[5].title}</h3>
        // <span class="card-tag">${images[5].tag}</span>
    // </article>
    // `

images.forEach((image) => {
    document.querySelector(".filter-container").innerHTML += `
    <article class = "card">
        <img
            src = "${image.src}"
            alt = "A garden"
        />
        ${image.title}
            <h3 class="card-title">${image.title}</h3>
        <span class="card-tag">${image.tag}</span>
    </article>
    `
})

// select and add event listener ("click") to the first article
//const firstArticle = document.querySelector("article");
//firstArticle.addEventListener("click", (event) => {
    //console.log(event.target);
// event is what happends on the page("click"), target is what element was clicked on
// event can be called whatever you want, but target is always target
//}); 

const collectionOfImages = document.querySelectorAll("article");
// collected a list of elemet and looped through each element to add an event listener to each one
collectionOfImages.forEach((Element) => {
    Element.addEventListener("click", (event) => {
        console.log(event.target)
    })
});


