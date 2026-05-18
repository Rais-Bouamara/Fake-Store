fetch('https://fakestoreapi.com/products')
    .then(response => response.json())

    .then(data => {
        console.log(data);
        AfficheUtilisateur(data)
    });




function AfficheUtilisateur(tableauArticles) {

    tableauArticles.forEach(Article => {

        let ArticleCard = `
<div class="flex space-between card large45">

    <div>
     <img src="${Article.image}" alt="" class="br15 large30">
    </div>
    

    <div class="large50">
        <h2>${Article.title}</h2>
        <p>${Article.description}</p>
        <i class="ph-fill ph-star black"></i>
        <i class="ph-fill ph-star black"></i>
        <i class="ph-fill ph-star black"></i>
        <i class="ph-fill ph-star black"></i>
        <i class="ph-fill ph-star black"></i>
    </div>

    <p class="btn-black large30">${Article.price} €</p>

</div>

    `
        document.querySelector("#article-container").innerHTML += ArticleCard;
    });

}