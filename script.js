const profileGrid = document.getElementById('profile-grid');
const loadingContainer = document.querySelector('.loading-container');

// This array will hold our master list of employees once they load (Crucial for the search later!)
let employees = [];

// 1. THE RENDERER (Takes an array of employees and draws them)
const renderEmployees = (employeesToRender) => {
    // Clear the grid first
    profileGrid.innerHTML = '';

    employeesToRender.forEach((emp) => {
        const card = document.createElement('article');
        card.className = 'profile-card';

        // We inject the HTML and use the real data from the API
        card.innerHTML = `
            <div class="card-header">
                <div class="avatar-container">
                    <!-- JSONPlaceholder doesn't have images, so we use a random avatar for each user using their ID! -->
                    <img src="https://i.pravatar.cc/150?img=${emp.id}" alt="${emp.name}" class="avatar">
                </div>
                <div class="status-badge">
                    <span class="status-dot"></span>
                    Available
                </div>
            </div>
            
            <div class="card-body">
                <h2 class="employee-name">${emp.name}</h2>
                <p class="employee-title">${emp.company.catchPhrase}</p>
                <span class="department-tag">${emp.company.name}</span>
            </div>
            
            <div class="card-footer">
                <div class="contact-row">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    <a href="mailto:${emp.email}">${emp.email.toLowerCase()}</a>
                </div>
                <div class="contact-row">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${emp.address.city}
                </div>
            </div>
        `;
        profileGrid.appendChild(card);
    });
};

const fetchEmployees = async () => {

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users`);

        const data = await response.json();

        employees = data;

        loadingContainer.style.display = 'none';

        renderEmployees(employees);
    }

    catch {
        loadingContainer.style.display = 'none';

        profileGrid.innerText = `Failed to load directory. Please try again later.`;
        profileGrid.style.color = `red`;
        profileGrid.style.marginTop = `16px`
    }
}

fetchEmployees();

const searchBar = document.getElementById('search-bar');

searchBar.addEventListener('input' , (event) => {

    const searchTerm = event.target.value.toLowerCase();

    const filteredEmployees = employees.filter((emp) => {
        return emp.name.toLowerCase().includes(searchTerm);
    });

    renderEmployees(filteredEmployees);
})




/*
It works! You have successfully built a live-updating, API-driven, searchable Employee Directory.
But I want to point out a "Happy Accident" in your code.
You wrote this block to handle the case where the search bar is empty:
code
JavaScript
let nameMatch = false;

if(searchTerm.length === ``) { // checking a number against a string
    nameMatch = true;
} else {
    return emp.name.toLowerCase().includes(searchTerm);
}
Because searchTerm.length is a Number (like 0), and you compared it to an empty string (` `), that if statement actually evaluated to false every single time.
So, why did the search bar still work when you cleared it?
Because JavaScript has a built-in safety net: Every string on the internet "includes" an empty string.
If you run "Leanne Graham".includes(""), JavaScript says true.
Because of that, when the search bar is empty (searchTerm is ""), the else block runs, checks includes(""), returns true for every single employee, and draws all 10 of them on the screen!
The Pro "Refactor"
Because includes("") is always true, you don't need the if/else block at all. You can write the entire search listener in just a few lines of code:
code
JavaScript
searchBar.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase();

    // The entire filter is just this one line!
    const filteredEmployees = employees.filter((emp) => {
        return emp.name.toLowerCase().includes(searchTerm);
    });

    renderEmployees(filteredEmployees);
});
Isn't that beautiful? JavaScript's built-in methods are so smart that they handle the empty state for you automatically.

*/