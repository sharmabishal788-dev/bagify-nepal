import {type SchemaTypeDefinition} from 'sanity'

import {categoryType} from './categoryType'
import {heroBannerType} from './heroBannerType'
import {productType} from './productType'
import {testimonialType} from './testimonialType'

export const schema: {types: SchemaTypeDefinition[]} = {
  types: [productType, categoryType, heroBannerType, testimonialType],
}
