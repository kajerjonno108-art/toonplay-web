function getStreams(tmdbId, mediaType, season, episode) {
    var PROVIDER = "Castle";
    var BASE_URL = "https://api.hlowb.com";
    var TMDB_API = "https://api.themoviedb.org/3";
    var TMDB_KEY = (typeof TMDB_API_KEY !== "undefined" && TMDB_API_KEY) || "307b7b8ef035c6aa336900aef4e203bd";
    var USER_AGENT = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36";
    var IS_TV = typeof setTimeout === "undefined" && typeof TextEncoder === "undefined" && typeof crypto === "undefined";
    var IS_SMART = String(fetch).indexOf("__nuvioNativeFetch") !== -1;
    var BLOCKING = IS_TV && !IS_SMART;
    var PACKAGE_NAME = "com.external.castle";
    var CHANNEL = "2";
    var CLIENT = "1";
    var LANG = "en-US";
    var API_HEADERS = {
        "User-Agent": "okhttp/4.11.0",
        "Accept": "application/json",
        "Accept-Language": "en-US,en;q=0.9",
        "Referer": BASE_URL
    };
    var STREAM_HEADERS = {
        "User-Agent": USER_AGENT,
        "Accept": "video/webm,video/ogg,video/*;q=0.9,application/ogg;q=0.7,audio/*;q=0.6,*/*;q=0.5",
        "Accept-Language": "en-US,en;q=0.9",
        "Sec-Fetch-Dest": "video",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-origin"
    };
    var RESOLUTIONS = [3, 2];
    var QUALITY_MAP = { "3": "1080p", "2": "720p", "1": "480p" };
    var SUFFIX = "T!BgJB";
    var LANGUAGES = ["english", "hindi", "bangla", "bengali"];
    var SBOX = new Uint8Array([
        0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76, 0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
        0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15, 0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
        0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84, 0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
        0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8, 0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
        0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73, 0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
        0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79, 0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
        0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a, 0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
        0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf, 0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
    ]);

    mediaType = String(mediaType || "").toLowerCase().trim();
    if (mediaType === "series" || mediaType === "show" || mediaType === "other") mediaType = "tv";

    function runAll(list, fn) {
        var results = new Array(list.length);
        var next = 0;
        var workers = [];
        var width = BLOCKING ? 1 : IS_SMART ? 4 : list.length;

        function worker() {
            var i = next;
            if (i >= list.length) return Promise.resolve();
            next += 1;
            return Promise.resolve()
                .then(function () { return fn(list[i]); })
                .then(function (r) { results[i] = r; }, function () { results[i] = null; })
                .then(worker);
        }

        while (workers.length < width && workers.length < list.length) workers.push(worker());
        return Promise.all(workers).then(function () { return results; });
    }

    function buildQuery() {
        var isTv = mediaType === "tv";
        if (!/^\d+$/.test(String(tmdbId))) return null;
        if (!isTv && mediaType !== "movie") return null;
        if (isTv && (season == null || episode == null)) return null;
        return {
            type: mediaType,
            id: String(tmdbId),
            isTv: isTv,
            season: isTv ? Number(season) : null,
            episode: isTv ? Number(episode) : null
        };
    }

    function decodeBase64(encoded) {
        var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        var text = String(encoded || "").replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
        if (text.length % 4 === 0) text = text.replace(/==?$/, "");
        if (text.length % 4 === 1) throw new Error("base64");
        var out = [];
        var buffer = 0;
        var bits = 0;
        for (var i = 0; i < text.length; i++) {
            var value = chars.indexOf(text.charAt(i));
            if (value < 0) throw new Error("base64");
            buffer = (buffer << 6) | value;
            bits += 6;
            if (bits >= 8) {
                bits -= 8;
                out.push((buffer >> bits) & 255);
                buffer &= (1 << bits) - 1;
            }
        }
        return new Uint8Array(out);
    }

    function bytesToText(bytes) {
        var parts = [];
        for (var i = 0; i < bytes.length; i++) {
            parts.push("%" + (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16));
        }
        return decodeURIComponent(parts.join(""));
    }

    function formEncode(value) {
        return encodeURIComponent(value).replace(/%20/g, "+").replace(/[!'()~]/g, function (c) {
            return "%" + c.charCodeAt(0).toString(16).toUpperCase();
        });
    }

    function toQueryString(params) {
        var keys = Object.keys(params);
        var pairs = [];
        for (var i = 0; i < keys.length; i++) {
            pairs.push(formEncode(keys[i]) + "=" + formEncode(params[keys[i]]));
        }
        return pairs.join("&");
    }

    function xtime(value) {
        return ((value << 1) ^ (value & 0x80 ? 0x1b : 0)) & 0xff;
    }

    function multiply(a, b) {
        var product = 0;
        for (var i = 0; i < 8; i++) {
            if (b & 1) product ^= a;
            a = xtime(a);
            b >>= 1;
        }
        return product;
    }

    function expandKey(key) {
        var total = 44;
        var words = new Uint8Array(total * 4);
        var rcon = 1;
        var i;
        var t0;
        var t1;
        var t2;
        var t3;
        var swap;
        for (i = 0; i < 16; i++) words[i] = key[i];
        for (i = 4; i < total; i++) {
            t0 = words[i * 4 - 4];
            t1 = words[i * 4 - 3];
            t2 = words[i * 4 - 2];
            t3 = words[i * 4 - 1];
            if (i % 4 === 0) {
                swap = t0;
                t0 = SBOX[t1] ^ rcon;
                t1 = SBOX[t2];
                t2 = SBOX[t3];
                t3 = SBOX[swap];
                rcon = ((rcon << 1) ^ (rcon & 0x80 ? 0x11b : 0)) & 0xff;
            }
            words[i * 4] = words[(i - 4) * 4] ^ t0;
            words[i * 4 + 1] = words[(i - 4) * 4 + 1] ^ t1;
            words[i * 4 + 2] = words[(i - 4) * 4 + 2] ^ t2;
            words[i * 4 + 3] = words[(i - 4) * 4 + 3] ^ t3;
        }
        return words;
    }

    function addRoundKey(state, keys, round) {
        for (var i = 0; i < 16; i++) state[i] ^= keys[round * 16 + i];
    }

    function aesTables() {
        if (tables) return tables;
        tables = { inverse: new Uint8Array(256), m9: new Uint8Array(256), m11: new Uint8Array(256), m13: new Uint8Array(256), m14: new Uint8Array(256) };
        for (var i = 0; i < 256; i++) {
            tables.inverse[SBOX[i]] = i;
            tables.m9[i] = multiply(i, 9);
            tables.m11[i] = multiply(i, 11);
            tables.m13[i] = multiply(i, 13);
            tables.m14[i] = multiply(i, 14);
        }
        return tables;
    }

    function invShiftSub(state, inverse, next) {
        for (var column = 0; column < 4; column++) {
            for (var row = 0; row < 4; row++) {
                next[((column + row) & 3) * 4 + row] = inverse[state[column * 4 + row]];
            }
        }
        for (var i = 0; i < 16; i++) state[i] = next[i];
    }

    function invMixColumns(state, t) {
        for (var c = 0; c < 16; c += 4) {
            var a = state[c];
            var b = state[c + 1];
            var d = state[c + 2];
            var e = state[c + 3];
            state[c] = t.m14[a] ^ t.m11[b] ^ t.m13[d] ^ t.m9[e];
            state[c + 1] = t.m9[a] ^ t.m14[b] ^ t.m11[d] ^ t.m13[e];
            state[c + 2] = t.m13[a] ^ t.m9[b] ^ t.m14[d] ^ t.m11[e];
            state[c + 3] = t.m11[a] ^ t.m13[b] ^ t.m9[d] ^ t.m14[e];
        }
    }

    function decryptAesCbc(cipher, key) {
        if (!cipher.length || cipher.length % 16 !== 0) throw new Error("bad length");
        var keys = expandKey(key);
        var t = aesTables();
        var i;
        var state = new Uint8Array(16);
        var scratch = new Uint8Array(16);
        var plain = new Uint8Array(cipher.length);
        for (var offset = 0; offset < cipher.length; offset += 16) {
            for (i = 0; i < 16; i++) state[i] = cipher[offset + i];
            addRoundKey(state, keys, 10);
            for (var round = 9; round >= 1; round--) {
                invShiftSub(state, t.inverse, scratch);
                addRoundKey(state, keys, round);
                invMixColumns(state, t);
            }
            invShiftSub(state, t.inverse, scratch);
            addRoundKey(state, keys, 0);
            for (i = 0; i < 16; i++) {
                plain[offset + i] = state[i] ^ (offset === 0 ? key[i] : cipher[offset - 16 + i]);
            }
        }
        var pad = plain[plain.length - 1];
        if (pad < 1 || pad > 16) throw new Error("bad padding");
        var out = new Uint8Array(plain.length - pad);
        for (i = 0; i < out.length; i++) out[i] = plain[i];
        return out;
    }

    function decryptKarnis(encryptedB64, securityKeyB64) {
        var material = decodeBase64(securityKeyB64);
        var key = new Uint8Array(16);
        var i;
        for (i = 0; i < 16; i++) {
            if (i < material.length) key[i] = material[i];
            else if (i - material.length < SUFFIX.length) key[i] = SUFFIX.charCodeAt(i - material.length);
        }
        var result = bytesToText(decryptAesCbc(decodeBase64(encryptedB64), key));
        if (!result) throw new Error("Decryption failed");
        return result;
    }

    function mergeHeaders(base, extra) {
        var merged = {};
        var keys = Object.keys(base);
        var i;
        for (i = 0; i < keys.length; i++) merged[keys[i]] = base[keys[i]];
        keys = Object.keys(extra || {});
        for (i = 0; i < keys.length; i++) merged[keys[i]] = extra[keys[i]];
        return merged;
    }

    function apiFetch(url, options) {
        try {
            return fetch(url, {
                method: options.method || "GET",
                headers: mergeHeaders(API_HEADERS, options.headers),
                body: options.body
            }).then(function (res) {
                return res.ok ? res : null;
            }, function () {
                return null;
            });
        } catch (e) {
            return Promise.resolve(null);
        }
    }

    function fetchJson(url, headers) {
        return Promise.resolve().then(function () {
            return fetch(url, { headers: headers });
        }).then(function (res) {
            return res.ok ? res.json() : null;
        }).then(null, function () {
            return null;
        });
    }

    function karnisRequest(url, securityKey, options) {
        return apiFetch(url, options).then(function (res) {
            if (!res) return null;
            return res.text().then(function (raw) {
                var text = raw.trim();
                if (!text) return null;
                var cipher = text;
                try {
                    var json = JSON.parse(text);
                    if (json && json.data && typeof json.data === "string") cipher = json.data.trim();
                } catch (e) {
                    cipher = text;
                }
                return JSON.parse(decryptKarnis(cipher, securityKey));
            });
        }).then(null, function () {
            return null;
        });
    }

    function extractData(obj) {
        return (obj && obj.data && typeof obj.data === "object") ? obj.data : (obj || {});
    }

    function qualityValue(quality) {
        if (!quality) return 0;
        var clean = quality.toString().toLowerCase()
            .replace(/^(sd|hd|fhd|uhd|4k)\s*/i, "")
            .replace(/p$/, "")
            .trim();
        return parseInt(clean, 10) || (/4k|uhd/i.test(quality) ? 2160 : 0);
    }

    function formatSize(value) {
        if (typeof value !== "number" || value <= 0) return undefined;
        return value > 1e9 ? (value / 1e9).toFixed(2) + " GB" : (value / 1e6).toFixed(0) + " MB";
    }

    function buildSortTag(rank) {
        var bits = Math.max(0, 11099 - rank).toString(2);
        while (bits.length < 20) bits = "0" + bits;
        return bits.split("").map(function (bit) {
            return bit === "1" ? "\uFEFF" : "\u200B";
        }).join("");
    }

    function isAllowedLanguage(name) {
        if (!name) return false;
        var lower = name.toLowerCase();
        for (var i = 0; i < LANGUAGES.length; i++) {
            if (lower.indexOf(LANGUAGES[i]) !== -1) return true;
        }
        return false;
    }

    function fetchTmdbInfo(id, type) {
        var isTv = type === "tv";
        return fetchJson(TMDB_API + "/" + type + "/" + id + "?api_key=" + TMDB_KEY, { "User-Agent": USER_AGENT, "Accept": "application/json" }).then(function (data) {
            if (!data) return null;
            var title = isTv ? data.name : data.title;
            var date = isTv ? data.first_air_date : data.release_date;
            if (typeof title !== "string") return null;
            return { titles: [title], year: date ? parseInt(date, 10) : null };
        });
    }

    function fetchSecurityKey() {
        var url = BASE_URL + "/v0.1/system/getSecurityKey/1?channel=" + CHANNEL + "&clientType=" + CLIENT + "&lang=" + LANG;
        return apiFetch(url, {}).then(function (res) {
            if (!res) return null;
            return res.json().then(function (data) {
                if (data.code !== 200 || !data.data) return null;
                return data.data;
            });
        }).then(null, function () {
            return null;
        });
    }

    function searchKarnis(securityKey, keyword) {
        var params = toQueryString({
            channel: CHANNEL,
            clientType: CLIENT,
            keyword: keyword,
            lang: LANG,
            mode: "1",
            packageName: PACKAGE_NAME,
            page: "1",
            size: "30"
        });
        return karnisRequest(BASE_URL + "/film-api/v2.1.2/movie/searchByKeyword?" + params, securityKey, {});
    }

    function getDetails(securityKey, movieId) {
        var url = BASE_URL + "/film-api/v2.1.2/movie?channel=" + CHANNEL + "&clientType=" + CLIENT + "&lang=" + LANG + "&movieId=" + movieId + "&packageName=" + PACKAGE_NAME;
        return karnisRequest(url, securityKey, {});
    }

    function getVideo(securityKey, movieId, episodeId, resolution, languageId) {
        var body = {
            mode: "1",
            appMarket: "IndiaAGuanWang",
            clientType: CLIENT,
            woolUser: "false",
            apkSignKey: "ED0955EB04E67A1D9F3305B95454FED485261475",
            androidVersion: "13",
            isNewUser: "true",
            packageName: PACKAGE_NAME,
            movieId: String(movieId),
            episodeId: String(episodeId),
            resolution: String(resolution)
        };
        if (languageId != null) body.languageId = String(languageId);
        var url = BASE_URL + "/film-api/v2.0.7/movie/getVideo2?clientType=" + CLIENT + "&packageName=" + PACKAGE_NAME + "&channel=" + CHANNEL + "&lang=" + LANG;
        return karnisRequest(url, securityKey, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });
    }

    function normalizeTitle(value) {
        return String(value || "")
            .toLowerCase()
            .replace(/[\s!-\/:-@\[-`{-~\u2010-\u2027]+/g, " ")
            .trim();
    }

    function pickRow(rows, title) {
        var expected = normalizeTitle(title);
        if (!expected) return null;
        for (var i = 0; i < rows.length; i++) {
            var name = normalizeTitle(rows[i] && (rows[i].title || rows[i].name));
            if (name && (name.indexOf(expected) !== -1 || expected.indexOf(name) !== -1)) return rows[i];
        }
        return null;
    }

    function seasonMovieId(data, seasonValue, movieId) {
        var seasons = data.seasons || [];
        if (seasons.length <= 1) return movieId;
        for (var i = 0; i < seasons.length; i++) {
            if (seasons[i].number !== seasonValue) continue;
            if (seasons[i].movieId && String(seasons[i].movieId) !== movieId) return String(seasons[i].movieId);
            return movieId;
        }
        return movieId;
    }

    function pickEpisode(data, query) {
        var episodes = data.episodes || [];
        if (!query.isTv) return episodes[0] || null;
        for (var i = 0; i < episodes.length; i++) {
            if (episodes[i].number === query.episode) return episodes[i];
        }
        return null;
    }

    function processVideo(videoData, label, qualityFallback) {
        var data = extractData(videoData);
        if (!data.videoUrl) return [];
        var subtitles = [];
        var raw = data.subtitles || [];
        var i;
        for (i = 0; i < raw.length; i++) {
            if (!raw[i].url) continue;
            subtitles.push({
                url: raw[i].url,
                language: raw[i].abbreviate || "Unknown",
                name: raw[i].title || raw[i].abbreviate || "Unknown",
                headers: STREAM_HEADERS
            });
        }
        var streams = [];
        var stream;
        var sizes = {};
        var listed = data.videos || [];
        for (i = 0; i < listed.length; i++) {
            sizes[qualityValue(listed[i].resolutionDescription || listed[i].resolution)] = listed[i].size;
        }
        if (data.videos && data.videos.length) {
            for (i = 0; i < data.videos.length; i++) {
                var video = data.videos[i];
                stream = toStream({
                    url: video.url || data.videoUrl,
                    quality: video.resolutionDescription || video.resolution,
                    fallback: qualityFallback,
                    size: video.size,
                    sizes: sizes,
                    label: label,
                    subtitles: subtitles
                });
                if (stream) streams.push(stream);
            }
            return streams;
        }
        stream = toStream({ url: data.videoUrl, quality: qualityFallback, size: data.size, label: label, subtitles: subtitles });
        return stream ? [stream] : [];
    }

    function fetchStreams(securityKey, movieId, episodeId, resolution, languageId, label) {
        return getVideo(securityKey, movieId, episodeId, resolution, languageId).then(function (videoData) {
            if (!videoData) return [];
            try {
                return processVideo(videoData, label, QUALITY_MAP[String(resolution)]);
            } catch (e) {
                return [];
            }
        });
    }

    function firstResolution(securityKey, movieId, episodeId) {
        var found = false;
        return runAll(RESOLUTIONS, function (resolution) {
            if (BLOCKING && found) return [];
            return fetchStreams(securityKey, movieId, episodeId, resolution, null, null).then(function (streams) {
                if (streams.length) found = true;
                return streams;
            });
        }).then(function (groups) {
            for (var j = 0; j < groups.length; j++) {
                if (groups[j] && groups[j].length) return groups[j];
            }
            return [];
        });
    }

    function loadStreams(securityKey, movieId, episodeObj) {
        var episodeId = String(episodeObj.id);
        var tracks = [];
        var hasIndividual = false;
        var list = episodeObj.tracks || [];
        var i;
        for (i = 0; i < list.length; i++) {
            if (isAllowedLanguage(list[i].languageName || list[i].abbreviate)) tracks.push(list[i]);
        }
        for (i = 0; i < tracks.length; i++) {
            if (tracks[i].existIndividualVideo === true) hasIndividual = true;
        }
        if (!hasIndividual) return firstResolution(securityKey, movieId, episodeId);
        var jobs = [];
        for (i = 0; i < tracks.length; i++) {
            if (tracks[i].languageId == null) continue;
            var label = tracks[i].languageName || tracks[i].abbreviate || "Unknown";
            for (var j = 0; j < RESOLUTIONS.length; j++) {
                jobs.push({ languageId: tracks[i].languageId, label: label, resolution: RESOLUTIONS[j] });
            }
        }
        return runAll(jobs, function (job) {
            return fetchStreams(securityKey, movieId, episodeId, job.resolution, job.languageId, job.label);
        }).then(function (groups) {
            var all = [];
            for (var g = 0; g < groups.length; g++) {
                if (groups[g]) all = all.concat(groups[g]);
            }
            if (all.length) return all;
            return firstResolution(securityKey, movieId, episodeId);
        });
    }

    function rank(allStreams) {
        var decorated = [];
        var i;
        for (i = 0; i < allStreams.length; i++) {
            decorated.push({ stream: allStreams[i], index: i, value: qualityValue(allStreams[i].quality) });
        }
        decorated.sort(function (a, b) {
            return (b.value - a.value) || (a.index - b.index);
        });
        var seen = Object.create(null);
        var streams = [];
        for (i = 0; i < decorated.length; i++) {
            var url = decorated[i].stream.url;
            if (!url || seen[url]) continue;
            seen[url] = true;
            streams.push(decorated[i].stream);
        }
        return streams;
    }

    function finish(securityKey, query, movieId, details) {
        var episodeObj = pickEpisode(extractData(details), query);
        if (!episodeObj || !episodeObj.id) return Promise.resolve([]);
        return loadStreams(securityKey, movieId, episodeObj).then(rank);
    }

    function resolveEpisode(securityKey, query, movieId, details) {
        if (query.isTv) {
            var seasonId = seasonMovieId(extractData(details), query.season, movieId);
            if (seasonId !== movieId) {
                return getDetails(securityKey, seasonId).then(function (seasonDetails) {
                    if (!seasonDetails) return [];
                    return finish(securityKey, query, seasonId, seasonDetails);
                });
            }
        }
        return finish(securityKey, query, movieId, details);
    }

    function toStream(row) {
        var quality = (row.quality || row.fallback || "").replace(/^(SD|HD|FHD)\s+/i, "");
        var value = qualityValue(quality);
        if (value < 720) return null;
        if (/preview/i.test(row.url)) return null;
        var size = row.size;
        var linked = /\/(480|720|1080|2160)\/[^\/]*$/.exec(String(row.url).split("?")[0]);
        if (linked && Number(linked[1]) !== value) {
            value = Number(linked[1]);
            size = row.sizes ? row.sizes[value] : undefined;
        }
        var tag = IS_SMART || (IS_TV && mediaType === "tv") ? "" : buildSortTag(value);
        var streamName = PROVIDER + (row.label ? " \u2022 " + row.label : "");
        var sizeText = formatSize(size);
        var stream = {
            name: tag + streamName,
            title: tag + streamName,
            url: row.url,
            quality: value + "p",
            headers: STREAM_HEADERS
        };
        if (sizeText) stream.size = sizeText;
        if (row.subtitles.length) stream.subtitles = row.subtitles;
        return stream;
    }

    try {
        var tables = null;
        var query = buildQuery();
        if (!query) return Promise.resolve([]);

        return runAll(["info", "key"], function (task) {
            return task === "info" ? fetchTmdbInfo(query.id, query.type) : fetchSecurityKey();
        }).then(function (ready) {
            var info = ready[0];
            var securityKey = ready[1];
            if (!info || !securityKey) return [];
            var term = info.year ? info.titles[0] + " " + info.year : info.titles[0];
            return searchKarnis(securityKey, term).then(function (result) {
                if (!result) return [];
                var rows = extractData(result).rows || [];
                if (!rows.length) return [];
                var match = pickRow(rows, info.titles[0]);
                if (!match) return [];
                var movieId = String(match.id || match.redirectId || match.redirectIdStr || "");
                if (!movieId) return [];
                return getDetails(securityKey, movieId).then(function (details) {
                    if (!details) return [];
                    return resolveEpisode(securityKey, query, movieId, details);
                });
            });
        }).then(null, function () {
            return [];
        });
    } catch (e) {
        return Promise.resolve([]);
    }
}

module.exports = { getStreams: getStreams };