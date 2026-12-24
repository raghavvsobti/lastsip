// Where the download buttons go. This is the only file to edit when a download address changes.
// Until LastSip has a public release, nothing matches and the page says the app is not open yet.
// Publishing a v* release turns the buttons on by itself. Test builds never do.
//   tag + file  the newest GitHub release whose tag and file name match (looked up on every visit)
//   url         a fixed address, no lookup. Set it to pin a build or to move to a store.
window.APP_DOWNLOADS = {
  repo: 'raghavvsobti/lastsip',
  links: {
    android: { tag: /^v\d/, file: /\.apk$/ },
  },
};

(function () {
  var c = window.APP_DOWNLOADS;
  function each(key, fn) { document.querySelectorAll('[data-download="' + key + '"]').forEach(fn); }
  function set(key, url) {
    each(key, function (a) { a.href = url; });
    document.dispatchEvent(new CustomEvent('app-download', { detail: { key: key, url: url } }));
  }
  var lookup = Object.keys(c.links).filter(function (key) {
    if (c.links[key].url) set(key, c.links[key].url);
    return !c.links[key].url;
  });
  if (!lookup.length) return;
  fetch('https://api.github.com/repos/' + c.repo + '/releases?per_page=30', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw new Error('GitHub ' + r.status); return r.json(); })
    .then(function (list) {
      list = list.filter(function (r) { return !r.draft; })
        .sort(function (a, b) { return Date.parse(b.published_at) - Date.parse(a.published_at); });
      lookup.forEach(function (key) {
        var want = c.links[key];
        for (var i = 0; i < list.length; i++) {
          var file = want.tag.test(list[i].tag_name) && list[i].assets.filter(function (x) { return want.file.test(x.name); })[0];
          if (!file) continue;
          var url = file.browser_download_url;
          if (url.indexOf('https://github.com/' + c.repo + '/') !== 0) return;
          set(key, url);
          return;
        }
      });
    })
    .catch(function () {}); // GitHub did not answer: every button keeps the address written in the page.
})();
