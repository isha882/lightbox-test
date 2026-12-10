const images = [
    {
        src : "https://images.pexels.com/photos/30716179/pexels-photo-30716179.jpeg",
        title : "A view of a city",
        tag : "Landscape"
    },
    {
        src : "https://images.pexels.com/photos/41037311/pexels-photo-41037311.jpeg?_gl=1*1ort2t9*_ga*MTI2MzYzMzk1NS4xNzk2MTE2NDEx*_ga_8JE65Q40S6*czE3OTY3NDI1MzAkbzIkZzEkdDE3OTY3NDI3MDMkajUyJGwwJGgw",
        title : "Autumn Forest Foliage",
        tag : "Nature"
    },
    {
        src : "https://images.pexels.com/photos/16744351/pexels-photo-16744351.jpeg",
        title : "Wooden Forest Footbridge",
        tag : "Nature"
    },
    {
        src : "https://images.pexels.com/photos/41054672/pexels-photo-41054672.jpeg?_gl=1*ojptbd*_ga*MTI2MzYzMzk1NS4xNzk2MTE2NDEx*_ga_8JE65Q40S6*czE3OTY3NDI1MzAkbzIkZzEkdDE3OTY3NDI4MTAkajQ0JGwwJGgw",
        title : "Dachshund in Autumn Leaves</h3>",
        tag : "Animals"
    },
    {
        src : "https://images.pexels.com/photos/40611619/pexels-photo-40611619.jpeg",
        title : "Vibrant Street Market",
        tag : "Travel"
    },
    {
        src : "https://images.pexels.com/photos/35434882/pexels-photo-35434882.jpeg",
        title : "Christmas Market Carousel",
        tag : "Holiday"
    },
    {
        src : "https://images.pexels.com/photos/34358547/pexels-photo-34358547.jpeg",
        title : "Rustic Red Barn Window",
        tag : "Architecture"
    },
    {
        src : "https://images.pexels.com/photos/40843027/pexels-photo-40843027.jpeg",
        title : "Bee on Lavender Blooms",
        tag : "Wildlife"
    },
    {
        src : "https://images.pexels.com/photos/34850172/pexels-photo-34850172.jpeg",
        title : "Aerial Marshland Patterns",
        tag : "Landscape"
    },
    {
        src : "https://images.pexels.com/photos/39549733/pexels-photo-39549733.jpeg",
        title : "Rain-Kissed Red Apples",
        tag : "Nature"
    }
]

console.log(images)
document.querySelector(".filter-container").innerHTML = `
    <article class="card">
    <img
        src = "${images[5].src}"
        alt = "A view of a city"
        />
        <h3 class="card-title">${images[5].title}</h3>
        <span class="card-tag">${images[5].tag}</span>
    </article>