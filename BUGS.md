# Guided Bug Challenges

This file describes the areas you are expected to investigate in the KIUT Campus Updates website. The descriptions provide direction, but you are responsible for locating the relevant code, understanding the cause and deciding on an appropriate fix.

Work on these guided challenges only. The project also contains demonstration features and incomplete functionality that are outside the competition scope; see the **Important: demonstration website limitations** section in the README.

## 1. Theme behaviour between pages

The website has a homepage and a separate announcement page. Investigate how the theme controls behave on each page.

**Clue:** Compare how each page initializes, changes and remembers its selected theme. Consider whether the two pages should behave independently.

**Your task:** Identify and correct the theme behaviour issue while preserving a working theme toggle on both pages.

## 2. Image loading and optimization

Some of the supplied media files are unnecessarily heavy for their display size and purpose.

**Clue:** Inspect the image assets and consider their file sizes, dimensions, formats and how they are loaded by the browser.

**Your task:** Improve image delivery and loading efficiency without unnecessarily reducing visual quality or breaking the media layout.

## 3. Form input security

The announcement form accepts text from visitors. User-provided text must be handled as data, not automatically trusted as markup or executable content.

**Clue:** Follow what happens to form values after submission. Pay attention to any code that inserts or displays those values in the page.

**Your task:** Demonstrate the input-handling weakness safely, then correct it so ordinary text is displayed as text. Do not test against other websites, services or real users.

## 4. Responsive layout

The website should remain usable at different viewport sizes. Some parts of the layout do not adapt appropriately when the available screen width becomes smaller.

**Clue:** Resize the browser and inspect the homepage and announcement page at common desktop, tablet and phone widths. Look for overflow, cramped content and elements that no longer fit their containers.

**Your task:** Correct the responsive layout problems while retaining the intended visual structure.

## 5. CSS consistency

The pages do not maintain a fully consistent visual language. Some styling choices, including colours and navigation presentation, may differ where they should feel coordinated.

**Clue:** Compare the two pages and inspect their stylesheets. Look for repeated values, competing colour choices and differences in how similar interface elements are presented.

**Your task:** Improve consistency in the relevant CSS without redesigning the entire website or removing its existing page-specific structure.

## What your fix documentation should contain

For each challenge, briefly record:

1. **Issue found:** What was wrong?
2. **Cause:** What in the code or assets caused it?
3. **Fix applied:** What did you change?
4. **Verification:** How did you check that the fix worked?

Do not make unrelated changes. The goal is to resolve the guided issues and explain your work clearly.
