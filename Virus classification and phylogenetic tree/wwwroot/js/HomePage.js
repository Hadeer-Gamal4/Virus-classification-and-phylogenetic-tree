document.addEventListener('DOMContentLoaded', function () {
    //select element options for similarity level
    const selectElement = document.getElementById('class-level');
    // Clear existing options (if any)  
    selectElement.innerHTML = '';

    // Generate options from 0 to 100 with a step of 5  
    for (let i = 0; i <= 100; i += 5) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `${i}%`;
        selectElement.appendChild(option);
    }

    // Set default value (optional)  
    selectElement.value = 90;
    /*----------------------------------------------------------------------*/

    // user signup trial
    // function updateButton(username) {  
    //     const button = document.querySelector('sigupBtn');
    //     button.textContent = username;
    //     button.style.backgroundColor = 'lightblue'; 
    //     button.style.cursor = 'default'; 
    //     button.removeAttribute('onclick'); 
    // }  

    // //Example usage after login  
    // const loggedInUser = 'JohnDoe';
    // updateButton(loggedInUser);
});

//Redirect to Generate tree page
document.getElementById('Generatebtn').addEventListener('click', function (event) {
    event.preventDefault();
    window.location.href = "/Tree Generation page/GenerateTree.html";
});

