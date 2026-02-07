let searchBtn =document.querySelector('.searchBtn')
let addItemArea = document.querySelector('.addItemArea')
let detailItemArea = document.querySelector('.detailItemArea')


searchBtn.addEventListener("click" , function(){
    detailItemArea.innerHTML = ``;
    let searchInput =document.querySelector('.searchInput').value
    console.log(searchInput);
    
    fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchInput}`)
           .then(function(result){
               return   result.json()
           })
           .then(function(result){
            console.log(result)
            let { recipes } = result.data;
            console.log(recipes);
            let recipeTitles  =    recipes.map(function(recipe){
             return `<div class="itemCard" id= "${recipe.id}"onClick= detailItemAreaHandler(this)>
                <div class="image">
                <img src="${recipe.image_url}" alt="">
                </div> 
                <div class="itemText">
                    <h3 class="title" style = 'color: #F0B4BC;'>${recipe.title}</h3>
                    <div class="discription" >${recipe.publisher}</div>
                    </div>
            </div> `
             }).join('')
             addItemArea.innerHTML = recipeTitles
             console.log(recipeTitles)
            
           })
           .catch(function(err){
               console.log(err);
             
            })
})
function detailItemAreaHandler(ele) {
    console.log(ele.id);
    fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${ele.id}`)
        .then(result => result.json())
        .then(result => {
            let { recipe } = result.data;
            let { image_url, servings, cooking_time, ingredients } = recipe;
            console.log(recipe);

            let detailItemAreaUi = ingredients.map(function detail(result) {
                return `<li> <i class="fa-solid fa-check"></i> ${result.quantity || ''} ${result.unit || ''} ${result.description}</li>`;
            }).join('');

            detailItemArea.innerHTML = `
                <div class="detailItemAreaImg">
                    <img src="${image_url}" alt="">
                </div>
                <div class="timeArea">
                    <div class="minutes"><i class="fa-regular fa-clock" style="color: #FAC088; font-size: 19px;"></i> ${cooking_time} MINUTES</div>
                    <div class="servings"><i class="fa-solid fa-people-group" style="color: #FAC088; font-size: 19px;"></i> ${servings} SERVINGS</div>
                </div>
                <div class="recipe">
                    <h1>RECIPE INGREDIENT</h1>
                    <ul class="recipeList">
                        ${detailItemAreaUi}
                    </ul>
                </div>`;

            // ✅ Scroll into view for small screens
            if (window.innerWidth <= 1125) {
                detailItemArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        })
        .catch(err => console.log(err));
}
if (window.innerWidth <= 1125) {
    detailItemArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
