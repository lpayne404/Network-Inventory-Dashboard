## Codex Analysis

### Pros

Codex's most helpful feature was assisting me whenever I was stuck with implementing a feature. Over time, it improved at shaping its reponses to be more like a tutor, explaining the code it provided me, instead of just providing me with the code. It was also useful that I could automate so of the documentation using the `AGENTS.md` file. Although, I did always make sure it was correct before saving changes.

### Cons

Most of the time the code Codex provided me was correct. There were a couple times I had to modify it to fit the project guidelines. For example, Codex at first implemented error messaging using alert(), so I had to change it to in-line error messaging. It also didn't flag security flaws immediately like my original render function that used innerHTML (it did eventually catch this).

### What I Could Write Now

I was already quite sufficient at writing HTML, but the main takeaway is learning how to make pop up boxes with <dialog>, and implementing forms inside of them. For CSS my incoming skill was much more sparse. I knew how to set color and font details, but was not great at formatting with flexbox or grid. I now could style a page with a grid that dynamically changes like in my project. In JS, I did implement quite a bit of code without AI help but there were a couple sections I got stuck on. The input validation functions were pretty simple to make, but I was confused on how to implement them into the submit event listeners. Codex helped me with that part. I think the biggest thing I learned was how to read fields after a form submits and either flag errors or update a list and show changes on the page.

## Accessibility Evaluation

### Wave

Check `screenshots/wave_screenshot.png`. I found no major errors, so I did not feel the need to correct anything

### Lighthouse

Check `screenshots/lighthouse_screenshot.png`. Again no major errors, so nothing needed to be fixed.

### Keyboard Test and User Analysis

Each field is accessible using only the keyboard. The first 4 buttons guide the user to click to sort which set of devices they want to see, and the fifth button allows users to add or edit devices. When the form pops up, there is a button on top to close it, and two buttons right below it to switch between the add and edit tab. Each field has a label, and the edit fields will automatically update based on which device you are editing. There is a different colored submit button at the bottom of the form when users are done. Error messages appear right above the submit button and give helpful insight to the problem with the input. It also automatically focuses on the field where the error was detected.

### Other Insights

To complete the web app, I'd add another tab in the dialog window to remove devices, and further input validation to make sure no devices have the same name or IP address. Some other optional features could be:
 - More device options
 - Persistent storage with MySQL
 - An API to automatically retrieve networking information from an actual network
 - A way to manage network devices from this portal
 - A feature to make a network topology diagram based on information about which device is connected to which