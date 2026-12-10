// Servidor experimental de salas V8. Não é infraestrutura pronta para produção.
// Requer Node.js LTS: npm install && npm start
const http = require('node:http');
const { WebSocketServer } = require('ws');
const PORT = Number(process.env.PORT || 8080);
const MAX_PLAYERS_PER_ROOM = 32;
const MAX_ROOMS = 100;
const WORLD_LIMIT = 70;
const MOVE_MIN_INTERVAL_MS = 80;
const MOVE_SPEED_LIMIT = 12; // unidades/segundo, com pequena tolerância de rede
const rooms = new Map();

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, {'content-type':'application/json; charset=utf-8', 'cache-control':'no-store'});
    res.end(JSON.stringify({ok:true,rooms:rooms.size,service:'vira-lata-room-server',version:12}));
    return;
  }
  res.writeHead(200, {'content-type':'text/plain; charset=utf-8', 'cache-control':'no-store'});
  res.end('Vira-Lata V12 · servidor experimental de salas');
});
const wss = new WebSocketServer({ server, maxPayload: 2048 });
function send(ws, obj) { if (ws.readyState === 1) ws.send(JSON.stringify(obj)); }
function broadcast(room, obj, except) { for (const client of room.clients) if (client !== except) send(client, obj); }
function safeText(value, fallback, max) {
  return String(value ?? fallback).replace(/[<>\u0000-\u001f]/g, '').trim().slice(0,max) || fallback;
}
function boundedNumber(value, min, max) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(min, Math.min(max,n)) : null;
}
function roomFor(name) {
  if (!rooms.has(name)) rooms.set(name, {clients:new Set(),players:new Map()});
  return rooms.get(name);
}
function leaveRoom(ws) {
  if (!ws.roomName) return;
  const name=ws.roomName, room=rooms.get(name);
  ws.roomName=null;
  if (!room) return;
  room.clients.delete(ws); room.players.delete(ws.playerId);
  broadcast(room,{type:'left',id:ws.playerId});
  if (room.clients.size===0) rooms.delete(name);
}
wss.on('connection', ws => {
  ws.playerId = require('node:crypto').randomUUID();
  ws.roomName = null;
  ws.lastMoveAt = 0;
  ws.lastAcceptedAt = 0;
  ws.on('message', raw => {
    let msg;
    try { msg = JSON.parse(raw.toString()); }
    catch { send(ws,{type:'error',message:'JSON inválido'}); return; }
    if (!msg || typeof msg.type !== 'string') return;
    if (msg.type === 'join') {
      if (ws.roomName) { send(ws,{type:'error',message:'Você já entrou em uma sala nesta conexão'}); return; }
      const roomName=safeText(msg.room,'praca-central',24).replace(/[^a-z0-9_-]/gi,'') || 'praca-central';
      const name=safeText(msg.name,'Cão viajante',18);
      let room=rooms.get(roomName);
      if (!room && rooms.size>=MAX_ROOMS) { send(ws,{type:'error',message:'Limite temporário de salas atingido'}); return; }
      room=room||roomFor(roomName);
      if (room.clients.size>=MAX_PLAYERS_PER_ROOM) { send(ws,{type:'error',message:'Sala cheia'}); return; }
      const spawnX=boundedNumber(msg.x,-WORLD_LIMIT,WORLD_LIMIT) ?? 0;
      const spawnZ=boundedNumber(msg.z,-WORLD_LIMIT,WORLD_LIMIT) ?? 0;
      const spawnBreed=boundedNumber(msg.breed,0,7) ?? 0;
      ws.roomName=roomName; ws.playerName=name; room.clients.add(ws);
      const player={id:ws.playerId,name,x:spawnX,z:spawnZ,breed:Math.trunc(spawnBreed)};
      room.players.set(ws.playerId,player);
      ws.lastAcceptedX=spawnX; ws.lastAcceptedZ=spawnZ; ws.lastAcceptedAt=Date.now();
      send(ws,{type:'welcome',id:ws.playerId,room:roomName,players:[...room.players.values()]});
      broadcast(room,{type:'joined',player},ws);
      return;
    }
    if (!ws.roomName) { send(ws,{type:'error',message:'Entre em uma sala primeiro'}); return; }
    const room=rooms.get(ws.roomName); if (!room) return;
    if (msg.type==='move') {
      const now=Date.now();
      if (now-ws.lastMoveAt<MOVE_MIN_INTERVAL_MS) return;
      ws.lastMoveAt=now;
      const x=boundedNumber(msg.x,-WORLD_LIMIT,WORLD_LIMIT),z=boundedNumber(msg.z,-WORLD_LIMIT,WORLD_LIMIT);
      if (x===null||z===null) return;
      const player=room.players.get(ws.playerId); if (!player) return;
      const elapsed=Math.max(.08,(now-ws.lastAcceptedAt)/1000);
      const distance=Math.hypot(x-ws.lastAcceptedX,z-ws.lastAcceptedZ);
      // Limite cinemático simples contra teleportes; não substitui anti-cheat autoritativo.
      if (distance>MOVE_SPEED_LIMIT*elapsed+1.25) return;
      player.x=x; player.z=z;
      ws.lastAcceptedX=x;ws.lastAcceptedZ=z;ws.lastAcceptedAt=now;
      broadcast(room,{type:'moved',player},ws);
    }
  });
  ws.on('close',()=>leaveRoom(ws));
  ws.on('error',()=>leaveRoom(ws));
});
server.listen(PORT,()=>console.log(`Vira-Lata V8 experimental ouvindo na porta ${PORT}`));
