# NomadUY visual component contract

The public route templates (home, arrival, guides, moving guides, regions, explore,
community, resources, services, business, work, education, help, planner, country
comparison and the German/Chinese editorial routes) share app/styles/components.css.
The existing playful palette, logo, gallery and contextual photographs remain.

- Tokens: tokens.css owns component border, radius, padding, gap and shadow.
- Tables: DataTable owns the keyboard-focusable, labelled scroll region. All four
  price/health/country table implementations use it. Keep semantic headers,
  sortable country buttons and selected/base rows. Do not shrink text to fit phones.
- Illustrated cards: common radius, border, restrained shadow, photo ratio and body.
- Content cards: white surface, same padding/radius; emergency tint remains distinct.
- Directories: editorial rows rather than enclosing every provider in a large box.
- Accordions: common summary hit area, the same topic pastel in closed/open states, with a blue open indicator.
- Controls: consistent native fields, focus, pills and primary actions. Never apply
  text-field styles to range sliders, checkboxes or radio buttons.
- Guide photos: explicit slug-to-photo mapping, shared by covers and page headers.
  Reference photos are labelled as such; credits link to source and licence.
  Avoid repeated decorative photos between every paragraph.
- Mobile: one column for resource/guide cards, tables scroll inside their own region,
  shortcuts stack, small article photos stop floating. Preserve functionality.

Do not style white text globally inside light page headers. Preserve Camila,
WhatsApp, forms, saved items, filters, calculators and country sorting behavior.

## Directory regression, 17 December 2026

Directory cards have heterogeneous content (h3/h4, optional metadata, links only).
Removed numbered grid child placement from every viewport. Mobile previously
reset the wildcard selector but the paragraph :not() selector had higher specificity,
leaving an implicit second track. This compressed headings and links.
Directories now use normal single-column document flow at every size.
Run scripts/test-directory-layout.test.mjs to check all legacy/current style layers.
HTTP route health is a separate check and does not prove visual layout.

## Topic colour identity

Homepage entries and destination pages use lib/topic-theme.ts with CSS tokens in
tokens.css: arrival yellow, living mint, discovery peach, work/business blue,
community lilac, services pink and resources warm neutral. TopicTheme uses a
display:contents boundary; it must not introduce spacing or grid tracks.
The mapping strips locale prefixes so the five editions share topic identity.
