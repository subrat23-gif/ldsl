# Learning and Decision Sciences Lab, IISER Bhopal

Open index.html in a browser. All pages, images, fonts and scripts are included. Enable JavaScript. No build step, tokens or account required.

## Updating content

Open content.js in a text editor. Save it in UTF-8 and refresh the page. Keep the double quotes, commas and brackets. For a double quote inside a string use \\". Use the optional command `node --check content.js` to check syntax.

- People. Edit each student row in students. For example, set photo to "assets/ananya.jpg" and url to a complete https address. Empty strings show a silhouette and hide the link. Add or delete rows to change the student count.
- Publications. Replace the sample entries and dates, then set placeholder to false. Add links in url and code as needed. Years and types populate the filters automatically. Remove unused samples.
- Events and news. Add past events to events with the most recent first. The news field sets the homepage headline. Leave it empty to show a listing on Events only.
- Teaching. Replace courses and projects with actual details, add any links, and change placeholder to false. The Teaching page links to projects.html.
- Research and openings. Update research and openings in content.js. The section templates, site navigation, address and footer links are in site.js. Styling is in style.css. The Lorenz attractor animation is in assets/lorenz.mp4. Playback is managed by flow.js. The homepage research links use the same data as the Research page. The research illustrations are in research.js and follow the five entries in content.js in order.

## Hosting

Upload the extracted files with index.html and the assets folder together at the root of your static host. For GitHub Pages, in repository Settings > Pages, choose Deploy from a branch, select main and / (root), and save. Avoid publishing the ZIP itself or placing index.html one directory too deep. Review sample data and institute branding before making the site public.

## Sources and assets

The IISER Bhopal emblem and favicon come from https://www.iiserb.ac.in/ . The PI portrait and professional details are from https://vivekdeulkar.github.io/ . The homepage shows a numerical simulation of the Lorenz equations. The wind farm image is AI-generated. The animation and research illustrations explain concepts and do not represent measurements. The Jost and Work Sans font licenses are in assets.
Event sources:
- https://dse.iiserb.ac.in/file/Symposium_AI_in_Energy_Workshop_WriteUp.pdf
- https://www.cse.iith.ac.in/talks/2025-12-30-Systems%28IV%29.html

The layout takes inspiration from MIT LIDS and ETH Zurich ODI. The site uses its own code and design.
