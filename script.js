// BEYOND THE EMERALD CITY
// Website JavaScript


// =====================================
// INTERACTIVE RECOMMENDATIONS BY INTEREST
// =====================================

// Find the interest buttons and recommendation area.
const interestButtons =
    document.querySelectorAll(".interest-item[data-interest]");

const interestResults =
    document.getElementById("interest-results");


// Store recommendations for each interest category.
const recommendations = {

    outdoor: `
        <h3>Explore the Great Outdoors</h3>

        <p>
            Discover scenic lakes, rugged beaches,
            and beautiful island escapes.
        </p>

        <ul>
            <li>
                <a href="lakes-waterfronts.html#lakes">
                    Lake Crescent
                </a>
            </li>

            <li>
                <a href="lakes-waterfronts.html#coast">
                    Ruby Beach
                </a>
            </li>

            <li>
                <a href="islands-ferries.html#islands">
                    Whidbey Island and Deception Pass
                </a>
            </li>
        </ul>
    `,

    music: `
        <h3>Discover Washington's Creative Side</h3>

        <p>
            Explore the birthplace of grunge,
            local music, and vibrant city culture.
        </p>

        <ul>
            <li>
                <a href="culture-history.html#music">
                    Nirvana and Seattle Grunge
                </a>
            </li>

            <li>
                <a href="culture-history.html#music">
                    Kurt Cobain Riverfront Park
                </a>
            </li>

            <li>
                <a href="culture-history.html#museums">
                    Museum of Pop Culture
                </a>
            </li>
        </ul>
    `,

    history: `
        <h3>Step Into the Stories</h3>

        <p>
            Visit famous filming locations and discover
            Western Washington's history.
        </p>

        <ul>
            <li>
                <a href="culture-history.html#film">
                    Twilight Country
                </a>
            </li>

            <li>
                <a href="culture-history.html#film">
                    10 Things I Hate About You
                </a>
            </li>

            <li>
                <a href="culture-history.html#museums">
                    Washington State History Museum
                </a>
            </li>
        </ul>
    `

};


// Run recommendations only on the homepage.
if (interestResults) {

    // Add a click event to each button.
    interestButtons.forEach((button) => {

        button.addEventListener("click", () => {

            // Check whether the button is already selected.
            const alreadyActive =
                button.classList.contains("active");

            // Reset all interest buttons.
            interestButtons.forEach((item) => {

                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");

            });

            // Hide recommendations when the same button is clicked.
            if (alreadyActive) {

                interestResults.hidden = true;
                interestResults.innerHTML = "";
                return;

            }

            // Highlight the selected button.
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Display recommendations for the selected interest.
            interestResults.innerHTML =
                recommendations[button.dataset.interest];

            interestResults.hidden = false;

        });

    });

}


// =====================================
// VISITOR FEEDBACK FORM
// =====================================

// Find the feedback form.
const feedbackForm =
    document.getElementById("feedback-form");

// Find the confirmation message area.
const feedbackConfirmation =
    document.getElementById("feedback-confirmation");


// Run the feedback code only on the Travel Tips page.
if (feedbackForm && feedbackConfirmation) {

    // Run when the visitor submits the form.
    feedbackForm.addEventListener("submit", (event) => {

        // Prevent the browser from sending the form.
        event.preventDefault();

        // Retrieve the visitor's name.
        const visitorName =
            document.getElementById("visitor-name").value.trim();

        // Display a confirmation message.
        feedbackConfirmation.textContent =
            `Thank you, ${visitorName || "visitor"}! You've successfully completed our feedback demonstration. Your response has not been sent or saved by the form. Happy exploring!`;

        // Clear all form fields.
        feedbackForm.reset();

    });


    // Clear the confirmation when a new response is started.
    feedbackForm.addEventListener("input", () => {

        feedbackConfirmation.textContent = "";

    });

}