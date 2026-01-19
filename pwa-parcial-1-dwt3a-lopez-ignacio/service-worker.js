const CACHE_NOMBRE = 'pre-cache-v1';
const CACHE_DINAMICO_NOMBRE = 'recursos-dinamicos-v1';


const PRE_CACHE_URLS = [
    './',
    'index.html',
    'css/estilo.css',
    'js/app.js',
    'manifest.json',
    'img/icons/icon-48x48.png',
    'img/icons/icon-72x72.png',
    'img/icons/icon-152x152.png',
    'img/icons/icon-512x512.png',
];


self.addEventListener('install', (evento) => {
    console.log('El service worker se instalo', evento);


    evento.waitUntil(
        caches.open(CACHE_NOMBRE)
            .then((cache) => {
                return cache.addAll(PRE_CACHE_URLS);
            })
    );
});


self.addEventListener('fetch', (eventoSolicitud) => {
    console.log('Fetch solicitado a:', eventoSolicitud.request.url);

    eventoSolicitud.respondWith(caches.match(eventoSolicitud.request).then((recurso) => {
        if (recurso !== undefined) {
            console.log('se encuentra en cache');
            return recurso;
        } else {
            console.log('no se encuentra');
            return fetch(eventoSolicitud.request).then((respuestaRed) => {
                if (!respuestaRed.ok) {

                    return respuestaRed;
                } else {
                    
                    return caches.open(CACHE_DINAMICO_NOMBRE).then((cacheDinamico) => {

                        const respuestaClonada = respuestaRed.clone();
                        cacheDinamico.put(eventoSolicitud.request, respuestaClonada);

                        return respuestaRed;
                    })
                };
            });
        };
    }));
})