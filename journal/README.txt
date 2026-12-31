A new week = one new text file in journal/posts, named 2027-01-03-short-name.txt :

title: The title
lang: nl            (only if it is not in English)
home1: a line / next line with one *red* word      (part after Story on the homepage)
home2: a line / last line with one *red* word      (part before Connect)
                    (without home1 and home2: the first two and last two lines)

First line of the poem
second line

New verse
---
The journey behind it (leave out the --- and this part if there is none).

Then run:  node journal/build.mjs && node i18n/build.mjs
