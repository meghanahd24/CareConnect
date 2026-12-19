
// ===================================
// LEARNING SECTION
// ===================================


function showTip(topic) {

    let message = "";

    if (topic === "whatsapp") {
        message = `
            <div class="tutorial-illustration">💬 📱</div>
            <h3>How to Use WhatsApp</h3>
            <p><b>Step 1:</b> Open WhatsApp on your phone.</p>
            <p><b>Step 2:</b> Select the contact you want to message.</p>
            <p><b>Step 3:</b> Tap the message box.</p>
            <p><b>Step 4:</b> Type your message.</p>
            <p><b>Step 5:</b> Press the send button.</p>
            <p><b>Tip:</b> Use the camera icon to share photos.</p>
        `;
    }

    else if (topic === "maps") {
        message = `
            <div class="tutorial-illustration">📍 🗺️</div>
            <h3>How to Use Google Maps</h3>
            <p><b>Step 1:</b> Open Google Maps.</p>
            <p><b>Step 2:</b> Enter your destination.</p>
            <p><b>Step 3:</b> Press Directions.</p>
            <p><b>Step 4:</b> Select your travel method.</p>
            <p><b>Step 5:</b> Follow the directions.</p>
        `;
    }

    else if (topic === "services") {
        message = `
            <div class="tutorial-illustration">🏦 💻</div>
            <h3>How to Use Online Services</h3>
            <p><b>Step 1:</b> Open the official website.</p>
            <p><b>Step 2:</b> Read the instructions.</p>
            <p><b>Step 3:</b> Enter the required information.</p>
            <p><b>Step 4:</b> Check your details.</p>
            <p><b>Step 5:</b> Submit the form if everything is correct.</p>
            <p><b>Safety:</b> Never share your OTP or password.</p>
        `;
    }

    else if (topic === "video") {
        message = `
            <div class="tutorial-illustration">📹 👨‍👩‍👧</div>
            <h3>How to Make a Video Call</h3>
            <p><b>Step 1:</b> Open WhatsApp.</p>
            <p><b>Step 2:</b> Select a contact.</p>
            <p><b>Step 3:</b> Press the video camera icon.</p>
            <p><b>Step 4:</b> Wait for the person to answer.</p>
            <p><b>Step 5:</b> Press the end-call button when finished.</p>
        `;
    }

    const tipBox = document.getElementById("tip-box");

    if (tipBox) {
        tipBox.innerHTML = message;
        tipBox.style.display = "block";
    }
}




// ===================================
// FEEDBACK FORM
// ===================================

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;

        document.getElementById("feedbackMessage").innerText =
            "Thank you, " + name + "! Your feedback has been recorded on this page.";

        feedbackForm.reset();

    });

}


// ===================================
// DIGITAL SAFETY QUIZ
// ===================================

const quizForm = document.getElementById("quizForm");

if (quizForm) {

    quizForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let score = 0;

        const answers = [
            {
                question: 1,
                correct: "No",
                correctValue: "correct",
                explanation: "Never share your OTP with anyone."
            },
            {
                question: 2,
                correct: "Avoid clicking them",
                correctValue: "correct",
                explanation: "Suspicious links may lead to unsafe websites."
            },
            {
                question: 3,
                correct: "Yes",
                correctValue: "correct",
                explanation: "Strong passwords help protect your accounts."
            },
            {
                question: 4,
                correct: "End the call and contact your bank through its official number",
                correctValue: "correct",
                explanation: "Never share banking details with unknown callers."
            }
        ];

        let resultHTML = "";

        for (let item of answers) {

            let selected = document.querySelector(
                'input[name="q' + item.question + '"]:checked'
            );

            if (!selected) {
                resultHTML = "Please answer all questions before submitting.";
                document.getElementById("quizResult").innerHTML = resultHTML;
                return;
            }

            if (selected.value === item.correctValue) {

                score++;

                resultHTML += `
                    <div class="answer-correct">
                        <h3>Question ${item.question}: Correct!</h3>
                        <p>${item.explanation}</p>
                    </div>
                `;

            } else {

                resultHTML += `
                    <div class="answer-wrong">
                        <h3>Question ${item.question}: Wrong!</h3>
                        <p><b>Correct answer:</b> ${item.correct}</p>
                        <p>${item.explanation}</p>
                    </div>
                `;
            }

        }

        resultHTML = `
            <h2>Your Score: ${score} / ${answers.length}</h2>
            <h3>Answer Review</h3>
            ${resultHTML}
        `;

        document.getElementById("quizResult").innerHTML = resultHTML;

    });

}


// ===================================
// READ ALOUD FEATURE
// ===================================


function readInstructions() {
    const tipBox = document.getElementById("tip-box");

    if (!tipBox) return;

    // Clone the instructions so the original display is unchanged
    const textContent = tipBox.cloneNode(true);

    // Remove decorative illustrations before reading
    textContent.querySelectorAll(".tutorial-illustration").forEach(icon => {
        icon.remove();
    });

    const text = textContent.innerText;

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 0.85;

    speechSynthesis.speak(speech);
}



// STOP READING

function stopReading() {
    window.speechSynthesis.cancel();
}
