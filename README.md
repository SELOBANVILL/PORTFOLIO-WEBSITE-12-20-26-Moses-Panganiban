# Moses Panganiban — Portfolio

Personal portfolio of **Moses Anghelo V. Panganiban**, BS Computer Science student at CIIT.
Live site: [https://selobanvill.github.io/Personal_portfolio_website/](https://selobanvill.github.io/PORTFOLIO-WEBSITE-12-20-26-Moses-Panganiban/)

A dark, maroon-accented static site built with plain HTML, CSS, and JavaScript and hosted on GitHub Pages.

## Pages
- `index.html`: hero, featured project, hobbies, intro / mission / vision
- `About.html`: biography, skills, education, résumé download
- `Portfolio.html`: filterable project gallery; each card opens a detail popup with screenshots
- `Experience.html`: work, hackathon, and leadership timeline
- `Achievements.html`: honors, certificates, and badges (click to enlarge)
- `Contact.html`: email and social links

## Structure
- `Assets/Style.css`: all styles
- `Assets/Script.js`: interactions and the project details shown in each popup (`PROJECTS` object)
- `Assets/Images/`: photos, screenshots, and certificates
- `Assets/Files/`: résumé PDF and the FoundIt APK

## Adding a project
1. Put a screenshot in `Assets/Images/`.
2. Add an entry to the `PROJECTS` object in `Assets/Script.js`.
3. Add a matching `<article class="project-card" data-project="your-id" data-cat="web">` card in `Portfolio.html`.
