let addMenu;
let editOn = false;
let deleteOn;

function addFood(event){
    event.stopPropagation();
    if(addMenu){
        return;
    }
    addMenu = document.createElement("img");
    addMenu.src = "images/Add_Food.png";
    addMenu.classList.add("add-food-img");
    const target = document.getElementById("addIcon");
    target.innerHTML = "";
    target.appendChild(addMenu);
}

function editFood(event){
    event.stopPropagation();
    editOn = true;
    const editSpans = document.querySelectorAll(".right-edit");
    editSpans.forEach(span => {
        const icon = document.createElement("img");
        icon.src = "images/editNicon.png";
        icon.classList.add("right-edit");
        span.innerHTML = "";
        span.appendChild(icon);
    });
}

function deleteFood(event){
    event.stopPropagation();
    const allFoodBoxes = document.querySelectorAll(".food-box");
    allFoodBoxes.forEach(box => {
        // Prevent adding duplicates
        if (!box.querySelector(".delete-icon")) {
            const icon = document.createElement("img");
            icon.src = "images/Remove.png";
            icon.classList.add("delete-icon");
            box.appendChild(icon);
        }
    });
    deleteOn = true;
}

document.addEventListener("click", function() {
        if(addMenu){
            addMenu.remove();
            addMenu = null;
        }
        if(editOn){
            document.getElementsByTagName("span")[4].innerHTML = "";
            document.getElementsByTagName("span")[5].innerHTML = "";
            document.getElementsByTagName("span")[6].innerHTML = "";
            document.getElementsByTagName("span")[7].innerHTML = "";
            editOn = false;
        }
        if(deleteOn){
            document.querySelectorAll(".delete-icon").forEach(icon => {
                icon.remove();
            });
        }
    }
);
