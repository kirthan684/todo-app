const inputBox = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// 1. Load data from storage when the page opens
loadData();

function addTask() {
    const taskText = inputBox.value;
    if (taskText === "") {
        alert("You must write something!");
        return;
    }

    createTaskElement(taskText); // Helper function created below
    saveData(); // Save to storage

    inputBox.value = "";
}

// Helper function to create the HTML for a task
function createTaskElement(text) {
    const li = document.createElement("li");
    li.innerText = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.style.backgroundColor = "#ff4d4d";
    deleteBtn.style.marginLeft = "10px";
    
    // Delete logic
    deleteBtn.addEventListener("click", function() {
        li.remove();
        saveData(); // Update storage after deleting
    });

    // Cross-out logic
    li.addEventListener("click", function() {
        li.classList.toggle("completed");
        // Note: We aren't saving the "crossed out" state in this simple version, 
        // just the text.
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

addBtn.addEventListener("click", addTask);

inputBox.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// --- NEW FUNCTIONS BELOW ---

// Function to SAVE everything in the list to the browser
function saveData() {
    const tasks = [];
    // Loop through every list item and grab the text
    const allLi = taskList.querySelectorAll("li");
    
    allLi.forEach(function(li) {
        // We use split to remove the "X" text from the button
        let text = li.innerText.replace("X", "").trim(); 
        tasks.push(text);
    });

    // Convert the array to a string and save it
    localStorage.setItem("myTodoList", JSON.stringify(tasks));
}

// Function to LOAD data when page starts
function loadData() {
    // Get the data back
    const storedData = localStorage.getItem("myTodoList");
    
    if (storedData) {
        // Convert string back to array
        const tasks = JSON.parse(storedData);
        
        // Create the list items again
        tasks.forEach(function(taskText) {
            createTaskElement(taskText);
        });
    }
}