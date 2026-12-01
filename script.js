let jobList = document.getElementById("jobList");
let jobForm = document.getElementById("jobForm");

let jobTitle = document.getElementById("jobTitle");
let department = document.getElementById("department");
let locationInput = document.getElementById("location");
let salary = document.getElementById("salary");

let selectedRow = null;

// Load saved jobs
let savedJobs = localStorage.getItem("jobs");

if (savedJobs !== null) {
    jobList.innerHTML = savedJobs;
}

// Save jobs to localStorage
function saveJobs() {
    localStorage.setItem("jobs", jobList.innerHTML);
}

// Add or Update Job
jobForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (selectedRow === null) {

        let row = jobList.insertRow();

        row.insertCell(0).textContent = jobTitle.value;
        row.insertCell(1).textContent = department.value;
        row.insertCell(2).textContent = locationInput.value;
        row.insertCell(3).textContent = salary.value;

        row.insertCell(4).innerHTML = `
            <button class="edit-btn" onclick="editJob(this)">
                Edit
            </button>

            <button class="delete-btn" onclick="deleteJob(this)">
                Delete
            </button>
        `;

    } else {

        selectedRow.cells[0].textContent = jobTitle.value;
        selectedRow.cells[1].textContent = department.value;
        selectedRow.cells[2].textContent = locationInput.value;
        selectedRow.cells[3].textContent = salary.value;

        selectedRow = null;
    }

    saveJobs();
    jobForm.reset();

});

// Edit Job
function editJob(button) {

    selectedRow = button.closest("tr");

    jobTitle.value = selectedRow.cells[0].textContent;
    department.value = selectedRow.cells[1].textContent;
    locationInput.value = selectedRow.cells[2].textContent;
    salary.value = selectedRow.cells[3].textContent;

}

// Delete Job
function deleteJob(button) {

    if (confirm("Are you sure you want to delete this job?")) {

        let row = button.closest("tr");

        if (selectedRow === row) {
            selectedRow = null;
            jobForm.reset();
        }

        row.remove();

        saveJobs();

    }

}