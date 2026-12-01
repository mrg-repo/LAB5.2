# Lab 5.2: Interactive User Registration Form

## Reflection Questions

**1. How did `event.preventDefault()` help in handling form submission?**

By default, submitting a form sent the data and reloaded the page. That would have wiped out my error messages before the user ever saw them. Calling `event.preventDefault()` at the top of my submit listener stopped that, so my JavaScript could run a final check on every field first. If something was wrong, errors were shown and the cursor was placed in the first invalid field. If everything passed, a success alert was displayed, the username was saved to localStorage, and the form was reset, all without the page refreshing.

**2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?**

HTML5 attributes set the rules. I used `required`, `type="email"`, `minlength`, and `pattern` so the browser knew what counted as valid. JavaScript decided what the user saw. Through the Constraint Validation API, I read each field's `validity` state (`valueMissing`, `tooShort`, `typeMismatch`, `patternMismatch`) and turned it into a clear message in the `<span>` under the specific field. I used both because they covered different things. The attributes handled the standard checks, while JavaScript handled what HTML could not do, like checking that Confirm Password matched Password and showing my own messages instead of the browser's pop-up messages.

**3. Explain how you used `localStorage` to persist and retrieve the username. What are the limitations of `localStorage` for storing sensitive data?**

After a successful registration, I saved the username with `localStorage.setItem("username", usernameInput.value)`. When the page loaded, a `load` listener called `localStorage.getItem("username")`. If something came back, it filled in the Username field, so a returning user didn't have to type it again.

I found that the limitation of `localStorage` is that anything stored in it is stored as plain text in the browser. Any JavaScript running on the same site can read that plain text, which makes that information vulnerable to hackers. For this reason, sensitive info such as passwords or payment info shouldn't be stored in localStorage.

**4. Describe a challenge you faced in implementing the real-time validation and how you solved it.**

My first version had each field's checks written directly inside its `input` listener. That worked while typing, but it wouldn't have worked on submit. If someone clicked Register without touching a field, that field's checks would never run, so no error message would show up. There was also a gap with Confirm Password. If I matched the passwords and then changed Password, Confirm still looked valid. I solved both by moving each field's checks into a named function (`validateUsername`, `validateEmail`, `validatePassword`, `validateConfirmPassword`). The `input` listeners called those functions while the user typed, and the submit listener called all four again before deciding whether the form was valid.

**5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?**

To make the error messages user-friendly, I focused on two things: what they said and when they showed up. Each message told the user exactly what to fix, like "Username must be at least 3 characters." The messages showed up as the user typed and went away once the field was valid. No error messages showed when the page first loaded. When Register was clicked, every invalid field showed its message and the cursor moved to the first one.