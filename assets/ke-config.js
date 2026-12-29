(function () {
  var host = location.hostname;
  var isLocal = host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '';
  window.KE_CONFIG = isLocal
    ? { apiUrl: 'http://127.0.0.1:4174/api', anonKey: 'local-dev-anon-key', turnstileSiteKey: '' }
    : {
        apiUrl: 'https://cijmaecisurjbplwakdd.supabase.co/functions/v1/api',
        anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpam1hZWNpc3VyamJwbHdha2RkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyNDM2MzksImV4cCI6MjExMzgxOTYzOX0.vayOqnslHe8wFcUJZ_HvmQrraVDw2xIEigthKLXj2nM',
        turnstileSiteKey: ''
      };
})();