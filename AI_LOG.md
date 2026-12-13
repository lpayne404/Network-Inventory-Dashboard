### Date & Feature
2026-11-18 — Dashboard markup and project review

### Human Attempt
`human-attemps/01.txt` — The developer saved an initial HTML layout with five controls and one static device placeholder, and asked for formatting feedback and more placeholders. The folder name differs from `human-attempts/` in `AGENTS.md`. `app.js` is empty, so the planning requirement is still open.

### Tool & Mode
OpenAI Codex, IDE workspace, Default collaboration mode

### Prompt
> familiarize yourself with the project files, then check index.html for better formatting options, add a couple more placeholder objects, and make note of any features that should be added before advancing

### Assistance Provided
Reviewed the current HTML and project scope, noted incomplete markup and unconnected controls, and recorded a suggested order for the remaining dashboard work. No application files were edited.

### Outcome
Modified code to put each button on one line. Fixed missing closing tags.

### Verified By
Live server testing

### What I Learned
Don't forget closing tags!

### Date & Feature
2026-11-18 — Static device icon review

### Human Attempt
`human-attemps/02.txt` — The developer reports editing the images to give them transparent backgrounds and observes that they no longer load properly.

### Tool & Mode
OpenAI Codex, IDE workspace, Default collaboration mode

### Prompt
> why are my images not loading properly?

### Assistance Provided
Compared the six image references in `index.html` with the files in `icons/`. The four referenced JPG paths are absent and the corresponding PNG paths exist. This was a read-only review of the application files.

### Outcome
Modified jpg extensions to png

### Verified By
Live server testing

### What I Learned
Remember to check file extensions!

### Date & Feature
2026-11-28 — Cisco-inspired dashboard styling

### Human Attempt
`human-attemps/03.txt` preserves the developer's styling comment and the original body typography and color rule. The planning comment is also present in `style.css`. I wanted a stylesheet that would work well with the free-to-use cisco images already present.

### Tool & Mode
OpenAI Codex, IDE workspace, Default collaboration mode

### Prompt
> familiarize yourself with the project directory especially the AGENTS.md file. then modify the css file to give it more of a cisco-inspired webpage style.

### Assistance Provided
Updated the stylesheet with a navy header, cyan accent, blue controls, visible keyboard focus, and inventory entries that stack on narrow screens. Preserved the saved human attempt and existing HTML and JavaScript.

### Outcome
Implemented current changes devloped by Codex. I want to add a rule in the future that will display `Online` in green and `Offline` in red.

### Verified By
Live server testing

### What I Learned
You can use a `:root` section to make preset colors that fit your website's theme instead of copying the hex value each time.

### Date & Feature
2026-11-28 — Add/Edit dialog starter

### Human Attempt
`human-attemps/04.txt` contains the original HTML with the Add/Edit button and a planning comment about opening a form on click. The developer requested a blank overlay as a starting point.

### Tool & Mode
OpenAI Codex, IDE workspace, Default collaboration mode

### Prompt
> im working on the form for add/edit objects now. i want to implement the HTML form but I am unsure of how to get started. I want to appear overlaying the page on click. make some starter code to make this work but dont build the body of the form. just a blank window will do.

### Assistance Provided
Added a native HTML dialog with a Close button and a placeholder comment for the future form. Connected the controls in JavaScript and styled the panel and backdrop in CSS.

### Outcome
Accepted placeholder code. I will implement the fields for the form to the best of my ability and ask for assistance if I get stuck.

### Verified By
Live server testing

### What I Learned
You can use dialog tags to make pop up boxes.

### Date & Feature
2026-11-30 — Add/Edit dialog tab switching

### Human Attempt
`human-attemps/05.txt` contains the Add and Edit buttons, the Add form, and the planning comment for the second tab. The developer wrote that they made the buttons and were unsure how to switch tabs. The planning comment is also in `index.html`.

### Tool & Mode
OpenAI Codex, IDE workspace, Default collaboration mode

### Prompt
> how can i add a second tab to the form so i can implement the edit function for devices. I have the section for adding devices done.

### Assistance Provided
Provided starter HTML and JavaScript for showing one form at a time in the existing dialog using the `hidden` property. Explained how the developer can test the toggle. Application files were left as written. A chat excerpt is saved in `ai-evidence/05.md`.

### Outcome
I accepted the starter code it gave me and added comments to explain what it added. The next thing will be finishing the edit form and styling it.

### Verified By
Live server testing

### What I Learned
You can use the hidden attribute to tell a browser not to render something. Useful in a case like this where you want to swtich "tabs"

### Date & Feature
2026-11-30 — Add/Edit form styling

### Human Attempt
`human-attemps/06.txt` preserves the developer's starter CSS for both forms and the plan to match the dashboard. The developer noted that the HTML forms were complete and ready for styling.

### Tool & Mode
OpenAI Codex, IDE workspace, Default collaboration mode

### Prompt
> Forms are complete in HTML. Ready to add styling similar to the rest of the page.

### Assistance Provided
Updated `style.css` to share dashboard button styles with the dialog and give both forms consistent labels, spacing, full-width fields, checkbox accents, and keyboard focus outlines. The form rules preserve the existing `hidden` behavior. A chat excerpt is saved in `ai-evidence/06.md`.

### Outcome
Accepted code. It matches the style of the rest of the browser page.

### Verified By
Live server testing

### What I Learned
You can use :is() to search for a specific element

### Date & Feature
2026-11-30 — Inventory display layout

### Human Attempt
`human-attempts/02.txt` preserves the developer's table-based inventory layout and the placeholder planning comment, which is still present in `index.html`. Developer's explanation of the layout change is `human-attemps/07.txt`.

### Tool & Mode
OpenAI Codex, IDE workspace, Default collaboration mode

### Prompt
> how can i use flexbox or grid instead of a table for displaying the inventory?

### Assistance Provided
Explained how to convert the existing inventory cells into a responsive CSS Grid of device cards. Provided a one-card example and identified the table-specific styles to replace. Saved a chat excerpt in `ai-evidence/07.md`.

### Outcome
Implemented suggested code and shrunk sample size to 3 objects per milestone 2's reccomendations

### Verified By
Live server testing

### What I Learned
auto-fit will create as many columns as width available

### Date & Feature
2026-11-30 — Inventory grid formatting

### Human Attempt
`human-attempts/08.txt` preserves the developer's CSS after the grid migration and records the remaining formatting issue. The inventory markup and its planning comments are in `index.html`.

### Tool & Mode
OpenAI Codex, IDE workspace, Default collaboration mode

### Prompt
> need help fixing old formatting after moving to grid.

### Assistance Provided
Updated the heading and button selectors to match the current inventory markup, targeted the Add/Edit button by ID, restored icon sizing and paragraph formatting for device cards, and removed obsolete mobile table rules. Saved a chat excerpt in `ai-evidence/08.md`.

### Outcome
Accepted changes to style.css. Main problem was that the old css was still using #inventory instead of #device-container that it was changed to.

### Verified By
Live server testing

### What I Learned
Remember to change the id's in CSS too.

### Date & Feature
2026-12-12 — Add/Edit form Submit placement

### Human Attempt
`human-attempts/09.txt` preserves the form markup, including a line break after each Online checkbox. The form planning comments are in `index.html`.

### Tool & Mode
OpenAI Codex, IDE workspace, chat explanation and direct edit

### Prompt
> why does submit appear in the same line with the online checkbox

> ok go ahead and add it

### Assistance Provided
Traced the layout to the CSS rule hiding the form line breaks. After the developer approved the change, added `display: block;` to the shared Submit rule in `style.css` so the button starts on its own line in both forms. Saved the exchange in `ai-evidence/09.md`.

### Outcome
Accepted code, the submit button now prints on a separate line

### Verified By
Live server testing

### What I Learned
CSS rules can also affect line spacing rather than just <br> in HTML

### Date & Feature
2026-12-12 — Footer placement

### Human Attempt
`human-attempts/10.txt` preserves the footer planning comment and the empty `footer` rule. The same comment appears in `style.css`.

### Tool & Mode
OpenAI Codex, IDE workspace, chat explanation

### Prompt
> how can i make the footer stay at the bottom of the page?

### Assistance Provided
Suggested adding a viewport minimum height and a column flex layout to `body`, then letting `main` grow to fill unused space above the footer. Recorded the exchange in `ai-evidence/10.md`.

### Outcome
Modified css file to include suggestions

### Verified By
Live server testing

### What I Learned
Minimum height is essential to add to keep things in the correct place.

### Date & Feature
2026-12-12 — Add/Edit form submit logic

### Human Attempt
`human-attempts/11.txt` preserves the developer's dialog controls, planning comments, and started submit listeners. The comments describe adding a device or updating an existing device, then refreshing the display.

### Tool & Mode
OpenAI Codex, IDE chat, pseudocode guidance

### Prompt
> make me some pseudocode to help me get started on the add and edit form implementation

### Assistance Provided
Outlined reading form values, creating a device, populating the Edit dropdown, pre-filling fields, and updating the selected device. Explained safe text rendering and refreshing the current view after saving. Saved an excerpt in `ai-evidence/11.md`.

### Outcome
Started working on implementing form submission

### Verified By
Live server testing

### What I Learned
Codex can give pseudocode to help you code things on your own.

### Date & Feature
2026-12-12 — Add form input review

### Human Attempt
`human-attempts/11.txt` preserves the original Add/Edit setup and submit-handler plan. The current `app.js` adds field lookups and an initial attempt to read Add form values. A saved path for that newer revision is `human-attemps/12.txt`.

### Tool & Mode
OpenAI Codex, IDE chat, code review

### Prompt
> am i on the right track?

### Assistance Provided
Reviewed the Add form handler and explained how to prevent default submission, read form values and checkbox state, and check the values before saving a device. Saved an excerpt in `ai-evidence/12.md`.

### Outcome
Code is written but website is nonresponsive

### Verified By
Website is currently non-reponsive so I will have to fix it in the next prompt.

### What I Learned
Use .value and .checked to read form input.

### Date & Feature
2026-12-12 — Add and Edit form debugging and implementation

### Human Attempt
`human-attempts/13.txt` preserves the Add handler that reads and logs fields and the Edit planning comments. `human-attempts/12.txt` also preserves the initial Edit submit listener. The developer reported that the website was unresponsive.

### Tool & Mode
OpenAI Codex, IDE workspace, code review and paste-ready implementation

### Prompt
> the website is unresponsive with the current version. let me know what i need to fix and provide me with the full code for the add and edit forms rather than just pseudocode, so I can annotate it.

### Assistance Provided
Identified the default Add submission, incorrect device-type selector, missing device save, and incomplete Edit flow. Saved full JavaScript with integration instructions in `ai-evidence/13.md`, including text-only rendering and refreshing the All view after a save. Application files were left for the developer to edit and annotate.

### Outcome
I think the webpage was just unresponsive because of an live server issue. It is now working again and I implemented all the fixes suggested by Codex. Each function is annotated. One thing it did correctly catch for me is to replace my current render function with one that uses textContent instead of innerHTML

### Verified By
Live server testing

### What I Learned
replaceChildren() will clear items in a list. Using textContent instead of InnerHTML is important because InnerHTML can allow code injection!

### Date & Feature
2026-12-13 — IPv4 address validation

### Human Attempt
`human-attempts/14.txt` contains checkIP with comments planning to trim whitespace and check four parts from 0 through 255, plus an unfinished comparison.

### Tool & Mode
OpenAI Codex, IDE chat, explanation and code example

### Prompt
> how can i validate an IPv4 address?

### Assistance Provided
Explained the placeholder comparison and suggested split, every, a decimal pattern rejecting leading zeros, and a numeric upper bound. Saved examples in `ai-evidence/14.md`. Left app.js unchanged.

### Outcome
Implemented code suggested and added comments to explain code.

### Verified By
Live server testing with console.log()

### What I Learned
You can use .split() to separate a string

### Date & Feature
2026-12-13 — Add and Edit form validation

### Human Attempt
`human-attempts/15.txt` contains the submit handlers and validators with comments describing the checks.

### Tool & Mode
OpenAI Codex, IDE chat, guidance and example

### Prompt
> so how do i start implementing these input validations into the forms?

### Assistance Provided
Explained early returns before saving, field feedback, trimming and testing. Saved guidance in `ai-evidence/15.md`. No application changes.

### Outcome
Implemented suggested code for each check. Each check follows the same pattern. Also made sure to trim user input before appending.

### Verified By
Live server testing with adding/editing sample devices

### What I Learned
.focus() will focus the user on a specific input field. return if the check fails so that the rest of the event listener will not run.

### Date & Feature
2026-12-13 — Inline Add and Edit validation messages

### Human Attempt
`human-attempts/16.txt` shows both handlers using alerts, focus and early returns. The developer's comment describes reporting a failed check, focusing the field and stopping submission.

### Tool & Mode
OpenAI Codex, IDE chat, guidance and example

### Prompt
> how can i change the error messages to appear on page instead of using alert()?

### Assistance Provided
Explained how to display and clear messages inside each form using textContent and role="alert". Saved guidance in `ai-evidence/16.md`. No application changes.

### Outcome
Added a new field in index.html. Added styling in style.css. Added suggested code in app.js. Mainly changing alert() to error.textContent

### Verified By
Live server testing with sample objects

### What I Learned
You can use an HTML paragraph to display error messages instead of just using alert().
