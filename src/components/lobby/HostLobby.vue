<script setup>
import { computed } from 'vue'
import PlayerSection from './PlayerSection.vue'

const props = defineProps({
  lobby: Object
})

const emit = defineEmits(['assign', 'kick', 'start'])

function forwardAssign(player, role, character) {
  emit('assign', player, role, character)
}

function forwardKick(player) {
  emit('kick', player)
}

const hosts = computed(() => props.lobby.players.filter(p => p.role === 'Host'))
const unassigned = computed(() => props.lobby.players.filter(p => p.role === 'Unassigned'))
const guards = computed(() => props.lobby.players.filter(p => p.role === 'Guard'))
const animatronics = computed(() => props.lobby.players.filter(p => p.role === 'Animatronic'))
</script>

<template>
  <div>
    <section class="card">
      <h2>Host Lobby</h2>
      <p class="code">{{ lobby.code }}</p>
    </section>

    <PlayerSection title="👑 Host" :players="hosts" />

    <PlayerSection
        title="👥 Unassigned"
        :players="unassigned"
        editable
        @assign="forwardAssign"
        @kick="forwardKick"
    />

    <PlayerSection 
        title="🛡 Guards" 
        :players="guards"
        editable
        @assign="forwardAssign"
        @kick="forwardKick"
    />
    
    <PlayerSection
        title="🤖 Animatronics"
        :players="animatronics"
        editable
        @assign="forwardAssign"
        @kick="forwardKick"
    />

    <button @click="emit('start')">Start Night</button>
  </div>
</template>