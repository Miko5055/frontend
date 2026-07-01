const API_URL = 'http://localhost:5281/api/game'

export async function createLobby() {
  const response = await fetch(`${API_URL}/create`, {
    method: 'POST'
  })

  if (!response.ok) {
    throw new Error(await response.text())
  }

  return await response.json()
}

export async function joinLobby(code, name) {
  const response = await fetch(`${API_URL}/join`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      code,
      name
    })
  })

  if (!response.ok) {
    throw new Error(await response.text())
  }

  return await response.json()
}

export async function getLobby(code) {
  const response = await fetch(`${API_URL}/${code}`)

  if (!response.ok) {
    throw new Error(await response.text())
  }

  return await response.json()
}

export async function assignRole(code, playerId, role, character) {
  const response = await fetch(`${API_URL}/${code}/assign-role`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      playerId,
      role,
      character
    })
  })

  if (!response.ok) {
    throw new Error(await response.text())
  }

  return await response.json()
}

export async function kickPlayer(code, playerId) {
  const response = await fetch(`${API_URL}/${code}/player/${playerId}`, {
    method: 'DELETE'
  })

  if (!response.ok) {
    throw new Error(await response.text())
  }

  return await response.text()
}

export async function startGame(code) {
  const response = await fetch(`${API_URL}/${code}/start`, {
    method: 'POST'
  })

  if (!response.ok) {
    throw new Error(await response.text())
  }

  return await response.json()
}
