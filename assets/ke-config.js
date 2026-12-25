(function () {
  var host = location.hostname;
  var isLocal = host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '';
  window.KE_CONFIG = isLocal
    ? { apiUrl: 'http://127.0.0.1:4174/api', anonKey: 'local-dev-anon-key' }
    : {
        apiUrl: 'https://YOUR-PROJECT-REF.supabase.co/functions/v1/api',
        anonKey: 'YOUR-SUPABASE-ANON-KEY'
      };
})();
