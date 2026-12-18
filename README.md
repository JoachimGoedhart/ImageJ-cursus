# ImageJ-cursus
Cursus beeldbewerking in ImageJ/FIJI

Preview this project with `quarto preview` from this folder.

## Lectures and quizzes

The lectures are in `deel-1.qmd`, `deel-2.qmd`, and `deel-3.qmd`. Each `kennistest-deel-N.qmd` page includes the generated quiz for that part (`_kennistest-N.qmd`).

From the parent course folder, run `python3 scripts/build_course_pages.py` to regenerate all three quiz includes from `quiz/review-updated.md`. Include all three generated files when publishing the Quarto site.

## Practical exercises

The instructions and expandable answers are in `_praktijk-1.qmd`, `_praktijk-2.qmd`, and `_praktijk-3.qmd`. To add a real example, replace the PNG referenced by the answer in `images/antwoorden/` and keep its filename. Captions are in the Quarto includes.

From the parent course folder, run `python3 scripts/build_exercise_review.py` to regenerate the standalone Markdown review document. Add `--mock-images` to create any missing mock PNGs (requires Pillow). Existing PNGs are left in place, so this will not replace an actual result.

The three ZIPs in `downloads/` contain the original exercise images, with filenames and metadata intact. To rebuild them after changing the images or file selection, run `python3 scripts/package_exercise_images.py` from the parent course folder. You can also specify the parts to rebuild, for example `python3 scripts/package_exercise_images.py 2 3`. Include all three ZIPs when publishing the site.
