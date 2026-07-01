<script setup>
import PlayerCard from './PlayerCard.vue'

defineProps({
  title: String,
  players: {
    type: Array,
    default: () => []
  },
  editable: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['assign', 'kick'])

function forwardAssign(player, role, character) {
  emit('assign', player, role, character)
}

function forwardKick(player) {
  emit('kick', player)
}
</script>

<template>
  <section class="card" v-if="players.length">
    <h2>{{ title }}</h2>

    <PlayerCard
      v-for="player in players"
      :key="player.id"
      :player="player"
      :editable="editable"
      @assign="forwardAssign"
      @kick="forwardKick"
    />
  </section>
</template>