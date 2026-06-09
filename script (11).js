let currentUser = null;
let currentChallengeIndex = 0;
let completedChallenges = [];

const challenges = [
    {
        title: "Hello, World!",
        instructions: "Write a function that returns the string 'Hello, World!'.",
        starterCode: "function greet() {\n  // Write your code here\n}",
        solution: "function greet() {\n  return 'Hello, World!';\n}",
        test: (code) => code.includes("Hello, World!")
    },
    {
        title: "Sum Two Numbers",
        instructions: "Create a function that takes two numbers and returns their sum.",
        starterCode: "function add(a, b) {\n  // Your code here\n}",
        solution: "function add(a, b) {\n  return a + b;\n}",
        test: (code) => code.includes("return") && code.includes("+")
    },
    {
        title: "Even or Odd",
        instructions: "Write a function that returns 'Even' if number is even, otherwise 'Odd'.",
        starterCode: "function checkEvenOdd(num) {\n  // Your code here\n}",
        solution: "function checkEvenOdd(num) {\n  return num % 2 === 0 ? 'Even' : 'Odd';\n}",
        test: (code) => code.includes("% 2")
    }
];

function navigateTo(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    
    if (section === 'lessons') renderLessons();
    if (section === 'progress') renderProgress();
}

function renderLessons() {
    const container = document.getElementById('lessons-list');
    container.innerHTML = challenges.map((ch, index) => `
        <div onclick="startChallenge(${index})" class="challenge-card bg-white p-8 rounded-3xl shadow cursor-pointer">
            <div class="flex justify-between">
                <h3 class="font-semibold text-xl">${ch.title}</h3>
                ${completedChallenges.includes(index) ? '<span class="text-green-500">✓ Completed</span>' : ''}
            </div>
            <p class="text-gray-500 mt-3 line-clamp-2">${ch.instructions}</p>
        </div>
    `).join('');
}

function startChallenge(index) {
    currentChallengeIndex = index;
    const ch = challenges[index];
    
    document.getElementById('challenge-title').textContent = ch.title;
    document.getElementById('instructions').textContent = ch.instructions;
    document.getElementById('code-editor').value = ch.starterCode;
    document.getElementById('example').innerHTML = `<strong>Example:</strong><br><code>${ch.solution}</code>`;
    
    navigateTo('editor');
}

function runCode() {
    const code = document.getElementById('code-editor').value;
    const outputDiv = document.getElementById('output');
    const ch = challenges[currentChallengeIndex];
    
    outputDiv.textContent = "Running...";
    
    setTimeout(() => {
        if (ch.test(code)) {
            outputDiv.innerHTML = `<span class="text-green-400">✅ Correct! Great job!</span>`;
            if (!completedChallenges.includes(currentChallengeIndex)) {
                completedChallenges.push(currentChallengeIndex);
            }
        } else {
            outputDiv.innerHTML = `<span class="text-red-400">❌ Not quite. Try again!</span>`;
        }
    }, 800);
}

function getHint() {
    alert("Hint: " + challenges[currentChallengeIndex].solution.substring(0, 40) + "...");
}

function nextChallenge() {
    if (currentChallengeIndex < challenges.length - 1) {
        startChallenge(currentChallengeIndex + 1);
    } else {
        alert("🎉 Congratulations! You've completed all challenges.");
    }
}

function prevChallenge() {
    if (currentChallengeIndex > 0) {
        startChallenge(currentChallengeIndex - 1);
    }
}

function renderProgress() {
    document.getElementById('progress-percentage').textContent = Math.round((completedChallenges.length / challenges.length) * 100);
    document.getElementById('badges-count').textContent = completedChallenges.length;
    
    const container = document.getElementById('completed-list');
    container.innerHTML = completedChallenges.length ? 
        completedChallenges.map(i => `
            <div class="flex justify-between items-center bg-gray-50 p-5 rounded-2xl">
                <span class="font-medium">${challenges[i].title}</span>
                <span class="text-green-500">Completed</span>
            </div>
        `).join('') : 
        `<p class="text-gray-500">Complete some challenges to see your progress here!</p>`;
}

// Auth
function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function showSignupModal() {
    alert("🎉 Account created successfully! Welcome to Grasshopper.");
    currentUser = "Student";
    document.getElementById('auth-buttons').innerHTML = `<span class="text-green-600 font-medium">Hi, Student!</span>`;
    navigateTo('lessons');
}

function login() {
    currentUser = "Student";
    document.getElementById('auth-buttons').innerHTML = `<span class="text-green-600 font-medium">Hi, Student!</span>`;
    closeModals();
    navigateTo('lessons');
}

function closeModals() {
    document.getElementById('login-modal').classList.add('hidden');
    document.getElementById('login-modal').classList.remove('flex');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    navigateTo('home');
});