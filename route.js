
      (function(l) {
        if (/^\?\/(?![\/\\])/.test(l.search)) {
          var decoded = l.search.slice(1).split('&').map(function(s) {
            return s.replace(/~and~/g, '&');
          });
          window.history.replaceState(null, null,
            decoded[0] + (decoded.slice(1).length > 0 ? '?' + decoded.slice(1).join('&') : '') + l.hash
          );
        }
      }(window.location));
    
if (['/', '/contact'].includes(location.pathname)) {const link=document.createElement('link');link.rel='preload';link.as='fetch';link.crossOrigin='anonymous';link.href='/models/nexbot.splinecode';document.head.append(link)}if (['/', '/contact'].includes(location.pathname)) {const wasm=document.createElement('link');wasm.rel='preload';wasm.as='fetch';wasm.crossOrigin='anonymous';wasm.href='/models/process.wasm';document.head.append(wasm)}
