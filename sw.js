// Modo sem internet: guarda o jogo no aparelho na primeira visita.
// Ao mudar arquivos do jogo, aumente a VERSAO para os aparelhos baixarem a versão nova.
var VERSAO = 'maj-v16';
var BASE = ['./', 'index.html', 'style.css', 'ui-v2.css', 'frases.js', 'tts.js', 'music.js', 'phases.js',
            'interactions.js', 'game.js', 'ambiente.js', 'minijogos.js', 'jornada.js', 'brincadeiras.js', 'perfis.js', 'ui-v2.js', 'manifest.webmanifest', 'assets/audio/mapa.json',
            'assets/personagens/jesus-guia.svg'];

self.addEventListener('install', function(e) {
    e.waitUntil(caches.open(VERSAO).then(function(c) {
        return Promise.all(BASE.map(function(u) { return c.add(u).catch(function() {}); }));
    }).then(function() { return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e) {
    e.waitUntil(caches.keys().then(function(ks) {
        return Promise.all(ks.filter(function(k) { return k !== VERSAO; }).map(function(k) { return caches.delete(k); }));
    }).then(function() { return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e) {
    var req = e.request;
    if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
    var ehCodigo = /\.(html|js|css|json|webmanifest)$|\/$/.test(new URL(req.url).pathname);
    if (ehCodigo) {
        // código: tenta a internet primeiro (pega atualizações); sem internet, usa a cópia guardada
        e.respondWith(fetch(req).then(function(r) {
            if (r.ok) { var cp = r.clone(); caches.open(VERSAO).then(function(c) { c.put(req, cp); }); }
            return r;
        }).catch(function() {
            return caches.match(req, { ignoreSearch: true }).then(function(r) { return r || caches.match('index.html'); });
        }));
    } else {
        // imagens e vozes: usa a cópia guardada; se não tiver, baixa e guarda
        e.respondWith(caches.match(req).then(function(r) {
            return r || fetch(req).then(function(resp) {
                if (resp.ok) { var cp = resp.clone(); caches.open(VERSAO).then(function(c) { c.put(req, cp); }); }
                return resp;
            });
        }));
    }
});
