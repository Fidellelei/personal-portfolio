// Variables to store the page data
var siteName = "Fidel Chepkurui";
var githubUrl = "https://github.com/Fidellelei";

// Array of skills
var skills = ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "VS Code", "CSS Grid", "Flexbox"];

// Array of projects
var projects = [
  { name: "JavaScript Calculator", description: "A functional calculator built with JavaScript." },
  { name: "Personal Portfolio", description: "A personal website built with HTML and CSS." }
];

// Function to greet the user in the console
function greetVisitor() {
  var message = "Welcome to " + siteName + "'s portfolio!";
  console.log(message);
}

// Function to display skills count
function showSkillsCount() {
  var count = skills.length;
  console.log("Total skills: " + count);
}

// Function to display project names
function showProjects() {
  var i = 0;
  while (i < projects.length) {
    console.log("Project " + (i + 1) + ": " + projects[i].name);
    i = i + 1;
  }
}

// Function to highlight nav link when clicked
function highlightLink(clickedLink) {
  var navLinks = document.querySelectorAll('.nav-links a');
  var i = 0;
  while (i < navLinks.length) {
    navLinks[i].style.color = '';
    i = i + 1;
  }
  clickedLink.style.color = '#6ee7b7';
}

// Run functions when page loads
greetVisitor();
showSkillsCount();
showProjects();

// Add click events to nav links
var navLinks = document.querySelectorAll('.nav-links a');
var i = 0;
while (i < navLinks.length) {
  navLinks[i].addEventListener('click', function() {
    highlightLink(this);
  });
  i = i + 1;
}