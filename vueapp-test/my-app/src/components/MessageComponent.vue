<template>
  <div>
    <p>{{ msg }}</p>
  </div>
</template>

<script>
export default {
  name: 'MessageComponent',
  props: {
    msg: String
  }
}
</script>