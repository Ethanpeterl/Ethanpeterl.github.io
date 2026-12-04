# Ethan Lefkowitz | Product Data Science

This is the static source for [ethanlefkowitz.com](https://ethanlefkowitz.com/). The existing GitHub Pages configuration publishes the root of `main`. The `CNAME` records the custom domain.

Open `index.html` in a browser for an offline preview, or serve the repository root:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

- `projects/` holds the two case studies.
- `demos/` holds standalone demos with frozen aggregate results.
- `resume.html` and `RESUME-LEFKOWITZ-2027.pdf` are the public résumé formats.
- `assets/portfolio.css` and `assets/theme.js` provide layout and theme preferences.

The original template was [Astral by HTML5 UP](https://html5up.net/astral). Its source files and applicable [license](LICENSE.txt) are kept in the repository.

Portfolio references included [Alex Deng](https://alexdeng.github.io/) for clear navigation, [Amelia Taylor](https://ameliajtaylor.github.io/) for links to inspectable work, and [Ron Kohavi](https://ai.stanford.edu/~ronnyk/) for accessible quantitative evidence. The public PDF is generated from the résumé page and excludes the source résumé’s phone number.
