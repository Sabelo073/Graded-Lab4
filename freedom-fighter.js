let actions = document.getElementById("actions");
let favorites = document.getElementById("favorites");
let mainContainer = document.getElementById("pics");

// Creating elements for feedback and the remaining counter
let selectionCount = 0;
let feedback = document.createElement("p");
let counter = document.createElement("p");

mainContainer.parentElement.insertBefore(feedback, mainContainer.nextSibling);
mainContainer.parentElement.insertBefore(counter, feedback.nextSibling);


//This tracks the selection of images
let images = document.querySelectorAll("#pics img");
let totalImages = images.length;

images.forEach((img, index) => {
    img.dataset.originalIndex = index;
    img.dataset.selected = "false"; 
});


 
// Preparing the  images
images.forEach(img => {
    //making the images to have the same size 
    img.style.height = "150px"; 
     img.style.margin = "5px";      
    img.style.width = "150px";
   

    // Adding functionality when ckicking an image
    img.addEventListener("click", function() {
    // Moving image  to favorites
        if (img.dataset.selected === "false") {
            favorites.appendChild(img);
            img.dataset.selected = "true";
            img.style.borderRadius = "4px";
            selectionCount++;
            

            // Feedback
            feedback.textContent = `This is the selected image as favorite:${selectionCount}`;

            // Creating the log action list when image is moved to favourites
            let li = document.createElement("li");
            li.textContent = `You moved ${img.src} to favorites`;
            actions.appendChild(li);

        } 
        // Reverting the image back to original position
        else if (img.dataset.selected === "true") {
            let originalIndex = parseInt(img.dataset.originalIndex);
            let galleryChildren = Array.from(mainContainer.children);

          
            let inserted = false;
            for (let i = 0; i < galleryChildren.length; i++) {
                if (parseInt(galleryChildren[i].dataset.originalIndex) > originalIndex) {
                    mainContainer.insertBefore(img, galleryChildren[i]);
                    inserted = true;
                    break;
                }
            }
            if (!inserted){ 
                mainContainer.appendChild(img)
            };

            img.dataset.selected = "false";
            selectionCount--;

            // This is the feedback
            feedback.textContent = `Image removed from favourites`;

            // Creating log when removing image from favourites
            let li = document.createElement("li");
            li.textContent = `Reverted ${img.src} back to the main list`;
            actions.appendChild(li);
        }

        
        let remaining = totalImages - selectionCount;
        counter.textContent = ` The number of remaining images to select is: ${remaining}`;

        // Final message if all selected
        if (remaining === 0){
            feedback.textContent = "All images have been selected!";
        };
            
            //feedback.textContent = "All images have been selected!";
    });

// Styling the containers
[mainContainer, favorites].forEach(container => {
    container.style.flexWrap = "wrap";
    container.style.gap = "8px";
    container.style.display = "flex";
});

favorites.style.padding = "4px";
favorites.style.border = "1px solid #e1d9d9";
favorites.style.marginTop = "8px";
favorites.style.borderRadius = "4px";
favorites.style.minHeight = "130px";


actions.style.paddingLeft = "20px";
actions.style.marginTop = "10px";

});