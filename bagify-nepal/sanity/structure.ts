import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Bagify Nepal')
    .items([
      S.documentTypeListItem('product').title('Products'),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('heroBanner').title('Hero Banner'),
      S.documentTypeListItem('testimonial').title('Testimonials'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          !['product', 'category', 'heroBanner', 'testimonial'].includes(item.getId()!),
      ),
    ])
