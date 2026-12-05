const probeNames = { ct: '电信', cu: '联通', cm: '移动', bd: 'BGP', node_1: '节点 1', node_2: '节点 2', node_3: '节点 3', node_4: '节点 4' };
const probes = Object.keys(probeNames);
const allowedHours = [1, 6, 12, 24, 48, 96, 168];
const servers = new Map();
const historyCache = new Map();
let configRequest;
let config;
let settings = {};
let turnstileVerified = '';

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function request(path, headers = {}) {
  const response = await fetch(path, {
    credentials: 'same-origin',
    headers: { Accept: 'application/json', ...(turnstileVerified && { 'X-Turnstile-Verified': turnstileVerified }), ...headers },
  });
  if (!response.ok) throw new ApiError(response.status, `CF 探针请求失败 (${response.status})`);
  return response.json();
}

function verifyTurnstile(sitekey) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const page = document.createElement('main');
    page.className = 'grid min-h-svh place-items-center p-6 text-sm';
    const panel = document.createElement('section');
    const message = document.createElement('p');
    message.textContent = '请完成人机验证以查看探针数据。';
    const target = document.createElement('div');
    target.className = 'mt-4';
    panel.append(message, target);
    page.append(panel);
    document.body.append(page);
    const fail = () => {
      page.remove();
      script.remove();
      reject(new Error('人机验证加载失败，请刷新后重试。'));
    };
    const render = () => {
      window.turnstile.render(target, {
        sitekey,
        callback(token) {
          page.remove();
          resolve(token);
        },
        'error-callback': fail,
      });
    };
    if (window.turnstile) return render();
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => window.turnstile?.ready(render);
    script.onerror = fail;
    document.head.append(script);
  });
}

function getConfig() {
  if (configRequest) return configRequest;
  configRequest = (async () => {
    const current = await request('/api/config');
    if ((current.is_public !== false || current.authorization) && current.turnstile_enabled && !current.verified) {
      const token = await verifyTurnstile(current.turnstile_site_key);
      const verified = await request('/api/config', { 'X-Turnstile-Token': token });
      if (!verified.verified) throw new Error('人机验证失败，请重试。');
      turnstileVerified = verified.turnstile_verified || '';
      return config = verified;
    }
    return config = current;
  })().catch(error => {
    configRequest = null;
    throw error;
  });
  return configRequest;
}

const n = (value) => Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0;
const sampleNumber = (value) => value === '' || value == null || typeof value === 'boolean' || !Number.isFinite(Number(value)) ? null : Number(value);
const seconds = (value) => {
  if (value == null || value === '') return 0;
  const numeric = Number(value);
  const stamp = Number.isFinite(numeric) ? numeric : Date.parse(value) || 0;
  return stamp >= 10_000_000_000 ? stamp / 1000 : Math.max(0, stamp);
};
const mib = (value) => n(value) * 1024 ** 2;
const capacity = (value) => {
  const match = String(value ?? '').trim().match(/^(\d+(?:\.\d+)?)\s*([KMGTPE]?)(?:i?B)?$/i);
  if (!match) return 0;
  const unit = match[2].toUpperCase();
  return Number(match[1]) * 1024 ** (unit ? 'BKMGTPE'.indexOf(unit) : /B$/i.test(String(value)) ? 0 : 3);
};

function metrics(server) {
  const now = Date.now() / 1000;
  const boot = seconds(server.boot_time);
  const load = String(server.load_avg ?? '').trim().split(/\s+/);
  return {
    uptime: boot ? Math.max(0, now - boot) : 0, cpu: n(server.cpu),
    mem_total: mib(server.ram_total), mem_used: mib(server.ram_used),
    swap_total: mib(server.swap_total), swap_used: mib(server.swap_used),
    disk_total: mib(server.disk_total), disk_used: mib(server.disk_used),
    net_rx: n(server.net_in_speed), net_tx: n(server.net_out_speed),
    total_rx: n(server.net_rx), total_tx: n(server.net_tx),
    month_rx: n(server.net_rx_monthly), month_tx: n(server.net_tx_monthly),
    tcp: n(server.tcp_conn), udp: n(server.udp_conn), procs: n(server.processes),
    load: [0, 1, 2].map(index => n(load[index])),
  };
}

function toNode(server) {
  const statusTime = seconds(server.report_timestamp ?? server.last_updated);
  const online = statusTime ? Date.now() / 1000 - statusTime < 300 : server.is_online === true;
  const values = metrics(server);
  const profile = config?.theme_options?.serverCardProfiles?.[server.id];
  const trafficMode = { upload: 'up', download: 'down', up: 'up', down: 'down', ul: 'up', dl: 'down', max: 'max' }[server.traffic_calc_type] ?? 'sum';
  const date = seconds(server.expire_date);
  const trafficVisible = settings.show_tf ?? Boolean(config?.authorization);
  const currency = { '¥': 'CNY', '￥': 'CNY', '$': 'USD', '€': 'EUR', '£': 'GBP' }[server.currency] ?? server.currency;
  const cycle = { month: 'monthly', quarter: 'quarterly', year: 'yearly', half_year: 'semiannual', week: 'weekly' }[server.billing_cycle] ?? server.billing_cycle;
  return {
    id: String(server.id), name: server.name || String(server.id), group: server.server_group || '',
    country: /^[a-z]{2}$/i.test(server.region ?? '') ? server.region : '', os: server.os, arch: server.arch, kernel: server.kernel_version,
    cpu_name: server.cpu_info, cpu_cores: n(server.cpu_cores), agent_version: server.agent_version,
    online, last_seen: statusTime, sort: n(server.sort_order),
    metrics: statusTime || online ? values : null,
    mem_total: values.mem_total, swap_total: values.swap_total, disk_total: values.disk_total,
    total_rx: trafficVisible ? values.total_rx : null, total_tx: trafficVisible ? values.total_tx : null,
    month_rx: trafficVisible ? values.month_rx : null, month_tx: trafficVisible ? values.month_tx : null,
    day_rx: trafficVisible ? values.month_rx : null, day_tx: trafficVisible ? values.month_tx : null,
    traffic_limit: trafficVisible ? capacity(server.traffic_limit) : null,
    traffic_reset_day: n(server.reset_day), traffic_mode: trafficMode, currency, billing_cycle: cycle,
    price: (settings.show_price || config?.authorization) ? n(server.price) : null,
    expires_at: date && (settings.show_expire ?? config?.authorization) ? new Date(date * 1000).toISOString().slice(0, 10) : null,
    public_remark: typeof profile?.note === 'string' ? profile.note : '',
  };
}

export function routeNodeId() {
  const match = location.hash.match(/^#\/node\/([^/?]+)$/);
  if (!match) return null;
  try { return decodeURIComponent(match[1]); } catch { return null; }
}

export function themeRoute(id, params = new URLSearchParams(location.search)) {
  const preview = new URLSearchParams(location.search).get('theme_url');
  if (preview) params.set('theme_url', preview);
  const query = params.toString();
  return `/${query ? `?${query}` : ''}${id === null ? '' : `#/node/${encodeURIComponent(id)}`}`;
}

export function backToOverview() {
  const params = new URLSearchParams(location.search);
  params.delete('tab');
  history.pushState({}, '', themeRoute(null, params));
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

const getNodes = (id) => (id === null ? [...servers.values()] : [servers.get(id)].filter(Boolean)).map(toNode);
const absorb = (server) => servers.set(String(server.id), { ...servers.get(String(server.id)), ...server });

function mergeUpdates(updates) {
  for (const update of updates ?? []) {
    const id = String(update.serverId);
    if (!servers.has(id)) continue;
    for (const sample of update.samples ?? []) {
      const data = sample.data ?? sample.payload ?? sample.metrics;
      if (!data) continue;
      const previous = servers.get(id);
      const timestamp = seconds(sample.ts ?? update.reportTs);
      if (timestamp && timestamp < seconds(previous.report_timestamp ?? previous.last_updated)) continue;
      absorb({ ...data, id, ...(timestamp && { report_timestamp: timestamp }) });
    }
  }
}

export function watchNodes(onData, onError) {
  let socket, timeout, heartbeat, retry;
  let generation = 0;
  let activeId = null;
  let lastRoute;
  let pending = false;
  let attempts = 0;
  const clearSocket = () => {
    clearTimeout(timeout);
    clearTimeout(retry);
    clearInterval(heartbeat);
    if (socket) {
      socket.onclose = null;
      socket.close();
      socket = null;
    }
  };
  const publish = () => onData(getNodes(activeId));
  const open = (current, id) => {
    if (current !== generation || document.hidden) return;
    const url = new URL('/api/ws', location.origin);
    url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    url.searchParams.set('subscribe', id ?? 'all');
    if (id === null && servers.size === 0) return;
    socket = new WebSocket(url);
    const connection = socket;
    connection.onopen = () => {
      attempts = 0;
      if (id === null) connection.send(JSON.stringify({ type: 'subscribe', scope: 'all', ids: [...servers.keys()] }));
      heartbeat = setInterval(() => {
        if (connection.readyState === WebSocket.OPEN) connection.send(JSON.stringify({ type: 'ping' }));
      }, 30_000);
    };
    connection.onmessage = event => {
      if (current !== generation) return;
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (message.type !== 'batchUpdate') return;
      mergeUpdates(message.updates);
      publish();
    };
    connection.onclose = () => {
      clearInterval(heartbeat);
      clearTimeout(timeout);
      if (current === generation && !document.hidden) {
        retry = setTimeout(() => open(current, id), Math.min(60_000, 2_000 * 2 ** attempts++));
      }
    };
    const minutes = Number(config?.frontend_ws_timeout_minutes) || 0;
    if (minutes > 0) timeout = setTimeout(clearSocket, minutes * 60_000);
  };
  const refresh = async (changedRoute = false) => {
    const id = routeNodeId();
    if (changedRoute && lastRoute === id) return;
    lastRoute = id;
    activeId = id;
    const current = ++generation;
    pending = true;
    clearSocket();
    if (document.hidden) return;
    try {
      const currentConfig = await getConfig();
      if (current !== generation) return;
      if (currentConfig.is_public === false && !currentConfig.authorization) return;
      const data = await request(id === null ? '/api/servers' : `/api/server?id=${encodeURIComponent(id)}`);
      if (current !== generation) return;
      settings = { ...settings, ...data.sysConfig };
      if (id === null) {
        servers.clear();
        for (const server of data.servers ?? []) absorb(server);
      } else {
        absorb({ ...data, id });
      }
      mergeUpdates(data.latestReportUpdates);
      publish();
      open(current, id);
    } catch (error) {
      if (current !== generation) return;
      if (error.status === 404 && id !== null) onData([]);
      else onError(error);
    } finally {
      if (current === generation) pending = false;
    }
  };
  const onRoute = () => refresh(true);
  const onVisibility = () => {
    if (document.hidden) {
      ++generation;
      pending = false;
      clearSocket();
    } else refresh();
  };
  const tick = setInterval(() => { if (!pending && !document.hidden && servers.size) publish(); }, 30_000);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('popstate', onRoute);
  window.addEventListener('cfsm:navigate', onRoute);
  refresh();
  return () => {
    ++generation;
    clearInterval(tick);
    clearSocket();
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('popstate', onRoute);
    window.removeEventListener('cfsm:navigate', onRoute);
  };
}

function probeLabel(key) {
  return settings[`custom_${key}_name`] || config?.[`custom_${key}_name`] || config?.[`${key}_name`] || probeNames[key];
}

function pingResult(points, lossPoints, server) {
  const byTime = new Map(lossPoints.map(point => [seconds(point.ts), point]));
  const labels = {};
  const losses = {};
  const ping = [];
  probes.forEach((key, index) => {
    const id = index + 1;
    const loss = sampleNumber(server?.[`loss_${key}`]);
    if (loss !== null) losses[id] = loss;
    for (const point of points) {
      const pingValue = sampleNumber(point[key]);
      if (pingValue === null && point[key] !== null) continue;
      const ts = seconds(point.ts);
      if (!ts) continue;
      labels[id] = probeLabel(key);
      ping.push({ task_id: id, ts, latency: pingValue, loss: sampleNumber(byTime.get(ts)?.[key]) });
    }
  });
  return { probes: labels, ping, loss: losses };
}

function formatHistory(rows, server) {
  const metrics = rows.map(row => ({
    ts: seconds(row.timestamp ?? row.ts),
    cpu: sampleNumber(row.cpu),
    mem_used: row.ram_used == null ? null : mib(row.ram_used),
    mem_total: row.ram_total == null ? undefined : mib(row.ram_total),
    swap_used: row.swap_used == null ? null : mib(row.swap_used),
    swap_total: row.swap_total == null ? undefined : mib(row.swap_total),
    disk_used: row.disk_used == null ? null : mib(row.disk_used),
    disk_total: row.disk_total == null ? undefined : mib(row.disk_total),
    net_tx: sampleNumber(row.net_out_speed), net_rx: sampleNumber(row.net_in_speed),
    tcp: sampleNumber(row.tcp_conn), udp: sampleNumber(row.udp_conn), procs: sampleNumber(row.processes),
  }));
  const probePoints = prefix => rows.map(row => ({
    ts: row.timestamp ?? row.ts,
    ...Object.fromEntries(probes.map(key => [key, row[`${prefix}_${key}`]])),
  }));
  return { metrics, ...pingResult(probePoints('ping'), probePoints('loss'), server) };
}

async function historyData(id, requestedHours, series) {
  const server = servers.get(id);
  if (routeNodeId() !== id) {
    if (series === 'ping' && settings.show_three_net_details === true) {
      return { metrics: [], ...pingResult(server?.ping ?? [], server?.loss ?? [], server) };
    }
    return { metrics: [], ping: [], probes: {}, loss: {} };
  }
  const cap = config?.authorization ? 168 : 24;
  const hours = allowedHours.find(hour => hour >= Math.min(cap, requestedHours || 1)) ?? cap;
  const cacheKey = `${id}:${hours}`;
  const cached = historyCache.get(cacheKey);
  if (cached && Date.now() - cached.at < 60_000) return cached.promise;
  if (historyCache.size >= 24) historyCache.delete(historyCache.keys().next().value);
  const promise = request(`/api/history/all?id=${encodeURIComponent(id)}&hours=${hours}`)
    .then(rows => formatHistory(Array.isArray(rows) ? rows : [], server))
    .catch(error => {
      historyCache.delete(cacheKey);
      throw error;
    });
  historyCache.set(cacheKey, { at: Date.now(), promise });
  return promise;
}

export async function themeApi(path) {
  const site = await getConfig();
  if (path === '/me') {
    return { site_name: site.site_title || 'CF Server Monitor', public_page: site.is_public !== false, authed: Boolean(site.authorization), history_days: site.authorization ? 7 : 1 };
  }
  if (path === '/themes/jikasei/config') {
    const preferences = { ...(site.theme_options?.mrGu ?? {}) };
    return { ...preferences, ...(site.preferred_theme && site.preferred_theme !== 'auto' && { themeMode: preferences.themeMode ?? site.preferred_theme }) };
  }
  const url = new URL(path, location.origin);
  const match = url.pathname.match(/^\/nodes\/([^/]+)\/metrics$/);
  if (match) return historyData(decodeURIComponent(match[1]), Number(url.searchParams.get('hours')), url.searchParams.get('series'));
  throw new ApiError(404, '此接口在 CF 探针主题中不可用。');
}
