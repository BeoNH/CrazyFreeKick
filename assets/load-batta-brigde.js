(function () {
    try {
        var origins = (location.ancestorOrigins && Array.prototype.slice.call(location.ancestorOrigins)) || [];
        var inMiniApp = origins.indexOf('https://localhost') >= 0;
        console.log('[batta bridge] inMiniApp', inMiniApp, origins);
        if (window.parent !== window && inMiniApp) {
            // Plugin của Cocos được nạp bất đồng bộ nên không dùng được document.write.
            // Tải bridge bằng XHR đồng bộ rồi chạy ngay, để bridge sẵn sàng trước khi game gọi API.
            var x = new XMLHttpRequest();
            x.open('GET', 'https://cdn.gamebatta.com/unitel-batta-bridge/batta-bridge.js', false);
            x.send();
            if (x.status === 200) {
                (0, eval)(x.responseText);
                console.log('[batta bridge] loaded', typeof window.BattaNative);
            } else {
                console.log('[batta bridge] tải lỗi HTTP', x.status);
            }
        }
    } catch (e) { console.log('[batta bridge] lỗi', e); }
})();
