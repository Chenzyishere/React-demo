import { recipes } from "./data.js";

function Recipe({ id, name, ingredients }) {
  return (
    <>
      <h2>{name}</h2>
      <ul>
        {ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
    </>
  );
}
export default function RecipeList() {
  return (
    <div>
      <h1>菜谱</h1>
      <ul>
        {recipes.map((recipe) =>(
            <li key={recipe.id}>
                <Recipe {...recipe} key={recipe.id}/>
            </li>
        ))}
      </ul>
    </div>
  );
}
