<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import HostLobby from '../components/lobby/HostLobby.vue'
import PlayerLobby from '../components/lobby/PlayerLobby.vue'
import { getLobby, assignRole, kickPlayer, startGame } from '../services/gameApi'
import { connectToGameHub, disconnectGameHub } from '../services/signalRService'

const props = defineProps({
  mode: String
})

const route = useRoute()
const lobby = ref(null)
const message = ref('')
let intervalId = null

async function loadLobby() {
  try {
    lobby.value = await getLobby(route.params.code)
  } catch (error) {
    message.value = error.message
  }
}

onMounted(async () => {
  await loadLobby()

  await connectToGameHub(route.params.code, async () => {
    await loadLobby()
  })
})

onUnmounted(async () => {
  await disconnectGameHub()
})

async function handleAssign(player, role, character) {
  try {
    console.log('Saving:', player.id, role, character)

    const updatedPlayer = await assignRole(
      route.params.code,
      player.id,
      role,
      character
    )

    console.log('Backend returned:', updatedPlayer)

    await loadLobby()
  } catch (error) {
    console.error('Save failed:', error)
    message.value = error.message
  }
}

async function handleKick(player) {
  try {
    console.log('Kicking:', player.id, player.name)

    await kickPlayer(route.params.code, player.id)

    await loadLobby()
  } catch (error) {
    console.error('Kick failed:', error)
    message.value = error.message
  }
}

async function handleStartGame() {
  try {
    const result = await startGame(route.params.code)
    console.log('Game started:', result)

    await loadLobby()
  } catch (error) {
    message.value = error.message
  }
}

</script>

<template>
  <main class="page">
    <AppHeader />

    <p v-if="message" class="message">{{ message }}</p>

    <section v-if="!lobby" class="card">
      Loading lobby...
    </section>

    <section v-else-if="lobby.status === 'Starting'" class="card countdown">
      <h1>Night Starting...</h1>
      <p class="code">12 AM</p>
      <p>Good luck...</p>
    </section>

    <HostLobby
      v-else-if="props.mode === 'host'"
      :lobby="lobby"
      @assign="handleAssign"
      @kick="handleKick"
      @start="handleStartGame"
    />

    <PlayerLobby
      v-else
      :lobby="lobby"
    />
  </main>
</template>