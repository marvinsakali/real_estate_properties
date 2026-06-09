import propertiesArr from "./properties/properties.js";

function getProperties(arr){
    
    return arr.map((property) =>{
        const {title, image, description, location, price} = property
        return `    
            <div class="card-item">
                <img src="${image}" alt="">
                <h1>${title}</h1>
                <p>${description}</p>
                <p>${location}</p>
                <p>ksh. ${price}</p>
            </div>     
            
        `

    }).join("")
}


document.getElementById("card-items").innerHTML = getProperties(propertiesArr)