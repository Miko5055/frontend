<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import { createLobby, joinLobby } from '../services/gameApi'

const router = useRouter()

const gameCode = ref('')
const playerName = ref('')
const message = ref('')

async function handleCreateLobby() {
  try {
    message.value = 'Creating lobby...'

    const result = await createLobby()

    sessionStorage.setItem('playerId', result.player.id)
    sessionStorage.setItem('gameCode', result.lobby.code)

    router.push(`/lobby/host/${result.lobby.code}`)
  } catch (error) {
    message.value = error.message
  }
}

async function handleJoinLobby() {
  try {
    message.value = 'Joining lobby...'

    const player = await joinLobby(gameCode.value.toUpperCase(), playerName.value)

    sessionStorage.setItem('playerId', player.id)
    sessionStorage.setItem('gameCode', gameCode.value.toUpperCase())

    router.push(`/lobby/player/${gameCode.value.toUpperCase()}`)
  } catch (error) {
    message.value = error.message
  }
}
</script>

<template>
  <main class="page">
    <AppHeader />

    <section class="card">
      <h2>Create Lobby</h2>
      <button @click="handleCreateLobby">Create Lobby</button>
    </section>

    <section class="card">
      <h2>Join Lobby</h2>

      <input v-model="gameCode" placeholder="Lobby code" />
      <input v-model="playerName" placeholder="Your name" />

      <button @click="handleJoinLobby">Join Lobby</button>
    </section>

    <p class="message">{{ message }}</p>
  </main>
</template>