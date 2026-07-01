<script setup>
defineProps({
  players: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <section class="card">
    <h2>Players {{ players.length }}/10</h2>

    <div
      v-for="player in players"
      :key="player.id"
      class="player-row"
    >
      <strong>{{ player.name }}</strong>
      <span>{{ player.role }} - {{ player.character || 'No character' }}</span>
    </div>
  </section>
</template>