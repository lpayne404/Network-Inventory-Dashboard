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
