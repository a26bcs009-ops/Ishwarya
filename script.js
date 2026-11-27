
// Get HTML Elements
const roleInput = document.getElementById("role");
const taskInput = document.getElementById("task");
const contextInput = document.getElementById("context");
const constraintsInput = document.getElementById("constraints");
const formatInput = document.getElementById("format");

const output = document.getElementById("output");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

// Generate Prompt
generateBtn.addEventListener("click", function () {

    // Get Input Values
    const role = roleInput.value.trim();
    const task = taskInput.value.trim();
    const context = contextInput.value.trim();
    const constraints = constraintsInput.value.trim();
    const format = formatInput.value;

    // Check Required Fields
    if (!role || !task) {
        alert("Please fill in at least the Role and Task fields!");
        return;
    }

    // Create Prompt
    let prompt = `ROLE:
${role}

TASK:
${task}

`;

    if (context) {
        prompt += `CONTEXT:
${context}

`;
    }

    if (constraints) {
        prompt += `CONSTRAINTS:
${constraints}

`;
    }

    if (format) {
        prompt += `OUTPUT FORMAT:
Present your answer in ${format} format.

`;
    }

    prompt += `IMPORTANT:
Provide a clear, accurate and beginner-friendly response.
Use suitable examples wherever necessary.`;

    // Display Generated Prompt
    output.textContent = prompt;

});

// Copy Prompt
copyBtn.addEventListener("click", async function () {

    const prompt = output.innerText.trim();

    if (!prompt || prompt === "Your generated prompt will appear here...") {
        alert("Please generate a prompt first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(prompt);
        copyBtn.textContent = "✅ Copied Successfully!";

        setTimeout(function () {
            copyBtn.textContent = "📋 Copy Prompt";
        }, 2000);

    } catch (error) {
        alert("Unable to copy. Please select and copy the prompt manually.");
    }

});

// Clear All
clearBtn.addEventListener("click", function () {

    roleInput.value = "";
    taskInput.value = "";
    contextInput.value = "";
    constraintsInput.value = "";
    formatInput.value = "";

    output.innerHTML =
        '<p class="placeholder">Your generated prompt will appear here...</p>';

    copyBtn.textContent = "📋 Copy Prompt";

});
