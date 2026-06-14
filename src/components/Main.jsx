import React from "react"
import { useEffect, useRef } from "react"
import { getRecipeFromMistral } from "../ai"
import IngredientList from "./IngredientList"
import ClaudeRecipe from "./ClaudeRecipe"


export default function Main() {

    const [ingredients, setIngredients] = React.useState(["Chicken", "All needed spices", "Corn", "Rice", "Meat", "Oregano"])
    
    const [recipe, setRecipe] = React.useState("")

    const recipeSection = React.useRef(null)
    
    React.useEffect(() => {
        if (recipe !== "" && recipeSection.current !== null) {
            recipeSection.current.scrollIntoView({behavior: "smooth"})
        }
    }, [recipe])

    async function getRecipe() {
        const recipeMarkdown = await getRecipeFromMistral(ingredients)
        setRecipe(recipeMarkdown)
    }


    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")

        setIngredients(
            prevIngredient => (
                [
                    ...prevIngredient,
                    newIngredient
                ]
            )
        )
    }



    return (
        <main>
            <form action={addIngredient} className="add-ingredient-from">
                <input 
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>

            {ingredients.length > 0 && <IngredientList 
                    ref={recipeSection}
                    ingredients={ingredients}
                    getRecipe={getRecipe}
                />
            }

            {recipe && (
                <div>
                    <ClaudeRecipe recipe={recipe} />
                </div>
            )}

        </main>
    )
}

