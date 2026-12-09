# Ebin S — BCA Portfolio

## Folder structure
- `index.html` — website content and sections
- `css/style.css` — layout, colors, responsive design and animations
- `js/script.js` — menu, theme, typing effect, reveal, modal and form validation
- `assets/profile.jpg` — your uploaded profile photo

## Run the website
1. Extract the folder.
2. Open `index.html` in Chrome, Edge, Firefox, or another modern browser.
3. No framework, package installation, or build step is required.

## Personalise it
- **Name, college, intro, email:** edit the text in `index.html`.
- **Profile photo:** replace `assets/profile.jpg` with another photo, keeping the same filename.
- **GitHub and LinkedIn:** search `YOUR-USERNAME` and `YOUR-LINKEDIN` in `index.html`, then replace them with your real profile paths.
- **Skills:** edit or remove the skill tags in the Skills section so they reflect what you have actually learned.
- **Achievements:** replace the six sample prompts with genuine titles, descriptions, dates and proof links/images. Do not leave sample prompts as if they were earned awards.
- **Projects:** the cards are beginner project ideas, not claims of completed work. Update their descriptions, status labels, repository URLs and demo URLs after you build each project.
- **Certificates and activities:** replace provider/date prompts with real details and link to genuine certificates.
- **Education:** add your expected graduation year and previous qualification.
- **Colors:** edit the CSS variables at the top of `css/style.css`.

The contact form currently validates fields in the browser only. It does not send or store messages because no backend service is connected.

## Git terminal commands
Run these commands from inside the `ebin-bca-portfolio` folder. Replace the remote URL with your own GitHub repository URL.

```bash
git init
git add .
git commit -m "Add personal portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```
