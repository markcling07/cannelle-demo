/**
 * Builds the JSON shape that Payload's Lexical rich-text field stores.
 * Used by the seed script so sample descriptions arrive as real formatted
 * text that the editor can then change in the admin panel.
 */

export type InlineImage = { uploadId: number; nodeId: string }

export type BodyItem = string | InlineImage

const isImage = (item: BodyItem): item is InlineImage =>
  typeof item === 'object' && 'uploadId' in item

let _nodeCounter = 0
const nextNodeId = () => `seed-upload-${++_nodeCounter}`

export const makeInlineImage = (uploadId: number): InlineImage => ({
  uploadId,
  nodeId: nextNodeId(),
})

export const richText = (items: string[]) => richTextMixed(items)

export const richTextMixed = (items: BodyItem[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: items.map((item) => {
      if (isImage(item)) {
        return {
          type: 'upload',
          version: 3,
          format: '' as const,
          id: item.nodeId,
          relationTo: 'media',
          value: item.uploadId,
          fields: null,
        }
      }
      return {
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        textStyle: '',
        children: [
          {
            type: 'text',
            text: item,
            format: 0,
            style: '',
            mode: 'normal' as const,
            detail: 0,
            version: 1,
          },
        ],
      }
    }),
  },
})
