# ImageJ-cursus
Cursus beeldbewerking in ImageJ/FIJI

Preview this project with `quarto preview` from this folder.

## Practical exercises

The instructions and expandable answers are in `_praktijk-1.qmd` and `_praktijk-2.qmd`. To add a real example, replace the matching PNG in `images/antwoorden/` and keep its filename. The captions are in the two Quarto includes.

From the parent course folder, run `python3 scripts/build_exercise_review.py` to regenerate the standalone Markdown review document. Add `--mock-images` to create any missing mock PNGs (requires Pillow). Existing PNGs are left in place, so this will not replace an actual result.

The two ZIPs in `downloads/` contain the original exercise images, with filenames and metadata intact. To rebuild them after changing the images or file selection, run `python3 scripts/package_exercise_images.py` from the parent course folder. Include both ZIPs when publishing the site.
