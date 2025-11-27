import { tv } from 'tailwind-variants'

export const exampleComponentStyles = tv({
  slots: {
    base: 'px-0 border border-amber-50',
    header: 'px-1 py-2 font-bold',
  },
  variants: {
    size: {
      sm: {
        base: 'border-amber-50',
        header: 'bg-amber-400'
      }
    }
  }
})
