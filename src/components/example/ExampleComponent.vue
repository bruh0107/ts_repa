<script setup lang="ts">
import { exampleComponentStyles } from './styles'

interface Props {
  size: 'sm' | 'md' | 'lg'
}

const props = defineProps<Props>()

const { base, header } = exampleComponentStyles(props)
</script>

<template>
  <div :class="base()">
    <div :class="header()"></div>
  </div>
</template>

<style scoped></style>
