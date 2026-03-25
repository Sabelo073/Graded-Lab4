let compareBtn = document.getElementById("compare-btn");
let clearBtn = document.getElementById("clear-btn");
let result = document.getElementById("result");
// Adding functionality to the compare button
compareBtn.addEventListener("click", function () {

    // Getting user input from the  textarea
    let input1 = document.getElementById("expected").value;
    let input2 = document.getElementById("actual").value;

    // Checking if user inputs are empty
    if(input1.trim()=="" && input2.trim()==""){
        alert("Please fill in all fields")
        return; 
    }

    // Split inputs into arrays (line by line)
    let expectedInput = input1.split("\n");
    let actualInput = input2.split("\n");

    // Clear previous results
    result.textContent="";

    // Get the longest length between the two inputs
    let maxLength = Math.max(expectedInput.length, actualInput.length);

    // Track if differences exist
    let differences=false;

    let ol=document.createElement("ol");

    result.appendChild(ol); 

    
    if(expectedInput.length !== actualInput.length){
    
        let li=document.createElement("li");

        // This displays the line count differences
        li.textContent=`The line count is different:The expected otput is ${expectedInput.length} lines and your actual output is ${actualInput.length}`;
        result.appendChild(li);

        differences=true;
    }

    // Looping through all the lines
    for(let i = 0; i < maxLength; i++){
        let expected=expectedInput[i];
        let actual=actualInput[i];

        // This compare each line
        if (expected !== actual) {
            let li = document.createElement("li");

            // Showing the  difference message
            li.textContent = `This is the expected output ${i+1}: Expected "${expected}" but your actual output is "${actual}"`;

            // Adding difference to list
            ol.appendChild(li);

            differences=true;
    }}

    
    if(differences){
        let output=document.createElement("p");

        output.textContent="The are differences found";

        ol.appendChild(output);

        // This is changing the result style
        result.classList.remove("nochange");
        result.classList.add("change");

    }else{
        let output=document.createElement("p");

        output.textContent="The are no differences found";

        ol.appendChild(output);

       
        result.classList.remove("change");
        result.classList.add("nochange");

        //output.style.backgroundColor="green";
    }
});

// Adding functionality to the clear button
clearBtn.addEventListener("click", function(){

    // This is clearing both input filds
    document.getElementById("expected").value = "";
    document.getElementById("actual").value = "";

    
    result.textContent="";
});