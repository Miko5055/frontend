<script setup>
import { ref, watch } from 'vue'
import { roles } from '../../data/roles'
import { characters } from '../../data/characters'

const props = defineProps({
  player: Object,
  editable: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['assign', 'kick'])

const selectedRole = ref(props.player.role)
const selectedCharacter = ref(props.player.character)

let syncingFromBackend = false

watch(
  () => props.player,
  () => {
    syncingFromBackend = true
    selectedRole.value = props.player.role
    selectedCharacter.value = props.player.character
    syncingFromBackend = false
  },
  { deep: true }
)

watch(selectedRole, (newRole) => {
  if (syncingFromBackend) return

  const validCharacters = characters[newRole] ?? ['']

  if (!validCharacters.includes(selectedCharacter.value)) {
    selectedCharacter.value = validCharacters[0]
  }

  saveChanges()
})

watch(selectedCharacter, () => {
  if (syncingFromBackend) return

  saveChanges()
})

function saveChanges() {
  emit('assign', props.player, selectedRole.value, selectedCharacter.value)
}
</script>

<template>
  <div class="player-card">
    <strong>{{ player.name }}</strong>

    <div v-if="!editable">
      <p>{{ player.role }}</p>
      <p>{{ player.character || 'No character' }}</p>
    </div>

    <div v-else class="edit-area">
      <select v-model="selectedRole">
        <option
          v-for="role in roles"
          :key="role"
          :value="role"
        >
          {{ role }}
        </option>
      </select>

      <select v-model="selectedCharacter">
        <option
          v-for="character in characters[selectedRole]"
          :key="character"
          :value="character"
        >
          {{ character || 'No character' }}
        </option>
      </select>

      <button
        v-if="player.role !== 'Host'"
        class="danger"
        @click="emit('kick', player)"
      >
        Kick
      </button>
    </div>
  </div>
</template>