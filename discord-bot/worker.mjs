// CryptoDickbot — only !size. All Discord tokens are Worker secrets.
const API = 'https://discord.com/api/v10';
const DEFAULT_GATEWAY = 'wss://gateway.discord.gg';
const INTENTS = (1 << 0) | (1 << 9) | (1 << 15); // Guilds, Guild Messages, Message Content.
const STOP_CODES = new Set([4004, 4010, 4011, 4012, 4013, 4014]);
const RESET_CODES = new Set([4007, 4009]);
const MAX_PENDING = 20;
const RECONNECT_MIN = 5500;
const now = () => Date.now();

export function size(random = Math.random) {
  const n = Math.floor(random() * 14) + 1;
  return n + (n === 1 ? ' inch' : ' inches');
}

export function accepts(m, guild, channel = '') {
  return !!guild && m.guild_id === guild && (!channel || m.channel_id === channel)
    && !m.author?.bot && !m.webhook_id && typeof m.content === 'string'
    && m.content.trim().toLowerCase() === '!size'
    && /^\d{17,20}$/.test(m.channel_id || '') && /^\d{17,20}$/.test(m.id || '');
}

export function gatewayURL(raw = DEFAULT_GATEWAY) {
  const url = new URL(raw);
  // Only Discord's Gateway hosts may receive the bot's Identify/Resume token.
  if (url.protocol !== 'wss:' || (url.hostname !== 'gateway.discord.gg' && !url.hostname.endsWith('.discord.gg'))) {
    throw new Error('Unexpected Gateway host');
  }
  url.search = '?v=10&encoding=json';
  return url.toString();
}

export class SizeGateway {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.socket = null;
    this.connecting = false;
    this.ready = false;
    this.seq = null;
    this.session = null;
    this.resumeURL = null;
    this.heartbeat = null;
    this.helloTimer = null;
    this.readyTimer = null;
    this.ack = true;
    this.retryAt = 0;
    this.retryDelay = RECONNECT_MIN;
    this.blocked = false;
    this.pending = 0;
    this.recent = new Map();
    this.rateUntil = 0;
  }

  async fetch(request) {
    // Only the internal cron obtains this namespace; no public Worker route.
    if (new URL(request.url).pathname !== '/watchdog') return new Response('Not found', {status: 404});
    if (!this.env.DISCORD_BOT_TOKEN || !/^\d{17,20}$/.test(this.env.DISCORD_GUILD_ID || '')) {
      return Response.json({status: 'waiting_for_configuration'}, {status: 503});
    }
    if (this.blocked) return Response.json({status:'blocked_check_bot_token_or_intents'}, {status:503});
    if ((!this.socket || this.socket.readyState !== 1) && !this.connecting && now() >= this.retryAt) {
      await this.connect();
    }
    return Response.json({status: this.ready ? 'connected' : 'connecting'});
  }

  async connect() {
    if (this.connecting || this.blocked || this.socket?.readyState === 1) return;
    this.connecting = true;
    try {
      const url = gatewayURL(this.resumeURL || DEFAULT_GATEWAY).replace(/^wss:/, 'https:');
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      let res;
      try {res = await fetch(url, {headers:{Upgrade:'websocket'}, signal:controller.signal});}
      finally {clearTimeout(timer);}
      const ws = res.webSocket;
      if (!ws) {
        console.warn('Gateway upgrade failed', res.status);
        this.retry();
        return;
      }
      this.socket = ws;
      this.ready = false;
      this.ack = true;
      ws.addEventListener('message', ev => {
        if (ws !== this.socket || typeof ev.data !== 'string') return;
        let packet;
        try {packet = JSON.parse(ev.data);} catch {return;}
        try {this.packet(ws, packet);} catch {this.disconnect(ws, 'protocol');}
      });
      ws.addEventListener('close', ev => {
        if (ws !== this.socket) return;
        this.clearTimers();
        this.socket = null;
        this.ready = false;
        if (STOP_CODES.has(ev.code)) {
          this.blocked = true;
          console.error('Gateway requires configuration correction', ev.code);
          return;
        }
        if (RESET_CODES.has(ev.code)) this.clearSession();
        console.warn('Gateway closed', ev.code);
        this.retry();
      });
      ws.addEventListener('error', () => this.disconnect(ws, 'socket'));
      ws.accept();
      this.helloTimer = setTimeout(() => this.disconnect(ws, 'hello timeout'), 15000);
    } catch {
      console.warn('Gateway connection failed; will retry');
      this.retry();
    } finally {
      this.connecting = false;
    }
  }

  send(ws, op, d) {
    if (ws === this.socket && ws.readyState === 1) ws.send(JSON.stringify({op, d}));
  }
  clearTimers() {
    clearTimeout(this.heartbeat); clearTimeout(this.helloTimer); clearTimeout(this.readyTimer);
    this.heartbeat = this.helloTimer = this.readyTimer = null;
  }
  clearSession() { this.session = null; this.resumeURL = null; this.seq = null; }
  retry() {
    this.retryAt = now() + this.retryDelay + Math.floor(Math.random()*2000);
    this.retryDelay = Math.min(this.retryDelay*2, 300000);
  }
  disconnect(ws, reason, invalidSession = false) {
    if (ws !== this.socket) return;
    this.clearTimers(); this.socket = null; this.ready = false;
    if (invalidSession) this.clearSession();
    try {ws.close(4000, 'Reconnect');} catch {}
    console.warn('Gateway reconnect scheduled:', reason);
    this.retry();
  }

  heartbeatTick(ws, interval) {
    if (ws !== this.socket) return;
    if (!this.ack) return this.disconnect(ws, 'heartbeat timeout');
    this.ack = false;
    try {this.send(ws, 1, this.seq);}
    catch {return this.disconnect(ws, 'heartbeat failure');}
    this.heartbeat = setTimeout(() => this.heartbeatTick(ws, interval), interval);
  }

  packet(ws, p) {
    if (typeof p.s === 'number') this.seq = p.s;
    switch (p.op) {
      case 10: {
        clearTimeout(this.helloTimer);
        clearTimeout(this.readyTimer);
        clearTimeout(this.heartbeat);
        const interval = Number(p.d?.heartbeat_interval);
        if (!Number.isFinite(interval) || interval < 1000) return this.disconnect(ws, 'bad heartbeat interval');
        this.heartbeat = setTimeout(() => this.heartbeatTick(ws, interval), Math.random()*interval);
        if (this.session && this.seq !== null) {
          this.send(ws, 6, {token:this.env.DISCORD_BOT_TOKEN,session_id:this.session,seq:this.seq});
        } else {
          this.send(ws, 2, {token:this.env.DISCORD_BOT_TOKEN,intents:INTENTS,properties:{os:'linux',browser:'cryptodickbot',device:'cryptodickbot'}});
        }
        this.readyTimer = setTimeout(() => this.disconnect(ws, 'ready timeout'), 30000);
        break;
      }
      case 11: this.ack = true; break;
      case 1: this.ack = false; this.send(ws, 1, this.seq); break;
      case 7: this.disconnect(ws, 'server reconnect'); break;
      case 9: this.disconnect(ws, 'invalid session', p.d !== true); break;
      case 0: {
        if (p.t === 'READY') {
          this.session = p.d?.session_id || null;
          try {this.resumeURL = gatewayURL(p.d?.resume_gateway_url || DEFAULT_GATEWAY);}
          catch {this.resumeURL = DEFAULT_GATEWAY;}
          this.markReady();
        } else if (p.t === 'RESUMED') this.markReady();
        else if (p.t === 'MESSAGE_CREATE' && this.ready && accepts(p.d || {}, this.env.DISCORD_GUILD_ID, this.env.DISCORD_CHANNEL_ID)) {
          this.reply(p.d).catch(() => console.warn('Size reply failed'));
        }
        break;
      }
    }
  }

  markReady() {
    clearTimeout(this.readyTimer);
    this.ready = true;
    this.retryDelay = RECONNECT_MIN;
    console.log('CryptoDickbot connected');
  }

  async reply(m) {
    // Do not store/log message contents, users, or server chat history. IDs for
    // transient dedup only. Enforced Discord nonce handles reconnect duplicates.
    if (this.pending >= MAX_PENDING || now() < this.rateUntil || this.recent.has(m.id)) return;
    this.recent.set(m.id, now());
    while (this.recent.size > 250) this.recent.delete(this.recent.keys().next().value);
    this.pending++;
    try {
      const response = await fetch(API + '/channels/' + m.channel_id + '/messages', {
        method: 'POST',
        headers: {Authorization: 'Bot ' + this.env.DISCORD_BOT_TOKEN, 'Content-Type': 'application/json'},
        body: JSON.stringify({content:size(),nonce:m.id,enforce_nonce:true,allowed_mentions:{parse:[]}}),
        signal:AbortSignal.timeout(10000)
      });
      if (response.status === 429) {
        const seconds = Number(response.headers.get('retry-after') || 5);
        this.rateUntil = now() + (Number.isFinite(seconds) ? Math.max(1,seconds) : 5)*1000;
        console.warn('Discord rate limit; pausing replies');
      } else if (!response.ok) console.warn('Discord message failed', response.status);
      // Consume/discard response bodies; never log Discord API responses.
      await response.body?.cancel();
    } finally {this.pending--;}
  }
}

export default {
  fetch() { return new Response('Not found', {status:404}); },
  async scheduled(_event, env, ctx) {
    // One connected gateway per app. Minute watchdog also handles runtime
    // restarts, deployment or unexpected socket loss.
    ctx.waitUntil((async () => {
      const stub = env.GATEWAY.get(env.GATEWAY.idFromName('singleton'));
      const response = await stub.fetch('https://internal/watchdog');
      if (!response.ok) console.warn('Size bot watchdog:', response.status);
      await response.body?.cancel();
    })());
  }
};
