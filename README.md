# Fix the Web — KIUT Digital Club Competition

Welcome to **Fix the Web**. This competition is a practical website-debugging challenge organised by the KIUT Digital Club.

You will receive a ready-made campus updates website containing a set of guided issues. Your task is to inspect the project, identify the problems, apply appropriate fixes, and demonstrate that your changes work.

## What you will do

1. **Fork** this repository to your GitHub account.
2. **Clone** your fork to your computer.
3. **Inspect** the HTML, CSS and JavaScript files to understand how the website is organised.
4. **Investigate and fix** the five challenge areas listed in [BUGS.md](BUGS.md).
5. **Document** the problems you found, the changes you made and how you verified them.
6. **Test** your changes on desktop and mobile-sized screens where relevant.
7. **Commit and push** your work to your GitHub fork.
8. **Deploy** your corrected website using GitHub Pages.
9. **Submit** the URL of your public GitHub repository using the competition submission instructions.

## Required README Documentation

After completing your work, update this README to document your implementation.
Your documentation must include:

1. **Project overview**  Briefly explain what the website does.
2. **Problems identified**  Describe the issues you discovered.
3. **Causes**  Explain why the problems existed.
4. **Solutions implemented**  Explain how you corrected them.
5. **Improvements made**  Summarize the resulting improvements.
6. **Technologies used**  List the technologies used.
7. **Deployment link**  Provide the URL of your live website.

Your explanations should demonstrate technical understanding. Avoid simply listing the changes you made.

## Competition challenges

Read [BUGS.md](BUGS.md) for the challenge descriptions and investigation clues. The aim is to understand and fix the underlying problems, not simply to change appearances until they look different.

## Important: demonstration website limitations

This project is a competition exercise, not a complete production website. Some features are intentionally demonstrations or are not connected to a real service.

For example:

- The announcement form displays a simulated submission confirmation. It does not upload files to a server or publish new announcements.
- Homepage posts are demonstration records defined in the JavaScript media array. Form submissions do not add posts to that array.
- The time-period filters work with the `uploadAt` values in those predefined records; they do not fetch live updates.
- There is no backend, database, authentication or account-management system.

**Do not spend time building these missing systems or completing unrelated functionality.** Leave these limitations as they are and concentrate on the five guided challenges in `BUGS.md`. You are not expected to turn this demonstration into a production platform.

## Project structure

```text
fix-the-web/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── form/
│   └── upload/
│       ├── announce.html
│       ├── css/
│       │   └── announce.css
│       └── js/
│           └── announce.js
└── images/
```

The project uses plain HTML, CSS and JavaScript. No framework or build process is required.

## What to submit

Submit the **public GitHub repository URL** for your completed fork, following the official competition submission instructions. Make sure your work is committed and pushed, and that your GitHub Pages deployment is accessible.

Your repository should make it easy to review:
- The fixes you implemented.
- Your explanation of each identified issue.
- The checks you performed to verify your fixes.
- Your source code and README are complete.
- Your website is successfully deployed in Github pages.

Good luck, and focus on understanding the code before changing it.
