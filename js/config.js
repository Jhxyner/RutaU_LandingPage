/* Configuración del Landing. Cambia APP_URL cuando la Web App esté desplegada. */
window.RUTAU_CONFIG = {
    APP_URL: (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? 'http://localhost:4200'
    : 'https://rutau-web.netlify.app',
  DEFAULT_LANG: 'es_419',
  STORAGE_KEY: 'rutau.lang'
};
