<script setup>
import { computed } from 'vue'
import PlayerSection from './PlayerSection.vue'

const props = defineProps({
  lobby: Object
})

const hosts = computed(() => props.lobby.players.filter(p => p.role === 'Host'))
const unassigned = computed(() => props.lobby.players.filter(p => p.role === 'Unassigned'))
const guards = computed(() => props.lobby.players.filter(p => p.role === 'Guard'))
const animatronics = computed(() => props.lobby.players.filter(p => p.role === 'Animatronic'))
</script>

<template>
  <section class="card">
    <h2>Game Joined</h2>
    <p class="subtitle">Waiting for host...</p>
    <p class="code">{{ lobby.code }}</p>
  </section>

  <PlayerSection title="👑 Host" :players="hosts" />
  <PlayerSection title="👥 Unassigned" :players="unassigned" />
  <PlayerSection title="🛡 Guards" :players="guards" />
  <PlayerSection title="🤖 Animatronics" :players="animatronics" />
</template>