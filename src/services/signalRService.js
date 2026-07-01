import * as signalR from '@microsoft/signalr'

let connection = null

export async function connectToGameHub(gameCode, onLobbyUpdated) {
  connection = new signalR.HubConnectionBuilder()
    .withUrl('http://localhost:5281/gamehub')
    .withAutomaticReconnect()
    .build()

  connection.on('LobbyUpdated', () => {
    onLobbyUpdated()
  })

  await connection.start()
  await connection.invoke('JoinGameGroup', gameCode)
}

export async function disconnectGameHub() {
  if (connection) {
    await connection.stop()
    connection = null
  }
}