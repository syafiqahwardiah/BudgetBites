document.querySelectorAll('input[type="password"]').forEach(input => {

    const eyeOpen = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="22" height="22"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="M2 12s3.6-7 10-7
                     10 7 10 7-3.6 7-10 7
                     S2 12 2 12Z"/>

            <circle cx="12" cy="12" r="3"/>
        </svg>
    `;

    const eyeClosed = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="22" height="22"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="M3 3l18 18"/>

            <path d="M10.6 10.7a2 2 0 0 0
                     2.7 2.7"/>

            <path d="M9.9 5.2A11 11 0 0 1
                     12 5c6.4 0 10 7 10 7a13 13
                     0 0 1-2.1 3.1"/>

            <path d="M6.5 6.5C3.6 8.5 2 12
                     2 12s3.6 7 10 7a10 10
                     0 0 0 5.5-1.5"/>
        </svg>
    `;

    // Create or reuse password wrapper
    let wrapper = input.closest(".password-wrapper");

    if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.className = "password-wrapper";

        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);
    }

    // Remove previous Show/Hide button
    wrapper.querySelectorAll(".toggle-password")
        .forEach(button => button.remove());

    // Create eye button
    const button = document.createElement("button");

    button.type = "button";
    button.className = "toggle-password";
    button.innerHTML = eyeOpen;

    button.setAttribute("aria-label", "Show password");
    button.setAttribute("aria-pressed", "false");

    wrapper.appendChild(button);

    // Toggle password visibility
    button.addEventListener("click", () => {

        const isHidden = input.type === "password";

        input.type = isHidden ? "text" : "password";

        button.innerHTML = isHidden
            ? eyeClosed
            : eyeOpen;

        button.setAttribute(
            "aria-label",
            isHidden ? "Hide password" : "Show password"
        );

        button.setAttribute(
            "aria-pressed",
            String(isHidden)
        );
    });
});