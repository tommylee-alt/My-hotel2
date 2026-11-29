const submissionDialog = document.querySelector("#submission-dialog");
const submissionTitle = document.querySelector("#submission-title");
const submissionMessage = document.querySelector("#submission-message");
const submissionClose = document.querySelector("#submission-close");

submissionClose.addEventListener("click", () => {
    submissionDialog.close();
});

document.querySelectorAll('form[action^="https://formspree.io/"]').forEach((form) => {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        form.setAttribute("aria-busy", "true");

        try {
            let response;
            try {
                response = await fetch(form.action, {
                    method: form.method,
                    body: new FormData(form),
                    headers: { Accept: "application/json" }
                });
            } catch {
                throw new Error("We couldn't reach the form service. Check your connection and try again.");
            }

            if (!response.ok) {
                throw new Error("The form service couldn't accept your submission. Please try again.");
            }

            form.reset();
            submissionTitle.textContent = "Thank you!";
            submissionMessage.textContent = "Your form has been submitted successfully.";
        } catch (error) {
            submissionTitle.textContent = "Submission failed";
            submissionMessage.textContent = error instanceof Error
                ? error.message
                : "We couldn't submit your form. Please try again.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
            form.removeAttribute("aria-busy");
            submissionDialog.showModal();
        }
    });
});
