/* eslint-disable */
window.initEuryLogoScene = function (stage, options) {
  options = options || {};
  if (options.transparentBg) stage.classList.add("embed");
  var logoOnly = options.logoOnly === true;
  var hideBlobs = options.hideBlobs === true;
  var dispose = function () { };
  var setRunning = function () { };
  (function () {

    "use strict";

    var LOGO_SRC =
      "data:image/webp;base64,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";
    // Traced from the supplied logo's alpha channel, in source pixels (64 x 66, origin top-left):
    // the hexagon silhouette, the E-shaped channel cut through it (holes) and the solid pieces inside the channel.
    var SHAPES = [
      {
        outer: [
          [18.031, 7.281],
          [16.906, 8.094],
          [16.219, 8.781],
          [15.719, 9.781],
          [15.281, 10.281],
          [14.781, 11.406],
          [14.156, 12.219],
          [13.844, 13.031],
          [13.219, 13.844],
          [12.719, 14.969],
          [12.281, 15.469],
          [11.781, 16.594],
          [11.281, 17.219],
          [10.781, 18.344],
          [10.156, 19.156],
          [9.844, 19.969],
          [9.219, 20.781],
          [8.781, 21.781],
          [8.281, 22.406],
          [7.781, 23.531],
          [7.219, 24.219],
          [6.844, 25.156],
          [6.219, 25.969],
          [5.906, 26.781],
          [5.281, 27.594],
          [4.781, 28.719],
          [4.281, 29.344],
          [3.969, 30.281],
          [3.906, 31.156],
          [3.844, 31.219],
          [3.844, 31.781],
          [3.906, 31.844],
          [3.969, 32.719],
          [4.281, 33.656],
          [4.781, 34.281],
          [5.281, 35.406],
          [5.906, 36.219],
          [6.219, 37.031],
          [6.844, 37.844],
          [7.344, 38.969],
          [7.781, 39.469],
          [8.281, 40.594],
          [8.781, 41.219],
          [9.219, 42.219],
          [9.844, 43.031],
          [10.156, 43.844],
          [10.781, 44.656],
          [11.281, 45.781],
          [11.781, 46.406],
          [12.281, 47.531],
          [12.844, 48.219],
          [13.219, 49.156],
          [13.844, 49.969],
          [14.156, 50.781],
          [14.781, 51.594],
          [15.281, 52.719],
          [15.719, 53.219],
          [16.031, 53.906],
          [16.281, 54.281],
          [16.844, 54.844],
          [18.031, 55.719],
          [18.531, 55.906],
          [19.344, 55.969],
          [19.406, 56.031],
          [43.531, 56.031],
          [43.594, 55.969],
          [44.406, 55.906],
          [44.906, 55.719],
          [46.094, 54.844],
          [46.906, 53.906],
          [47.281, 53.094],
          [47.719, 52.594],
          [48.219, 51.469],
          [48.719, 50.844],
          [49.156, 49.844],
          [49.781, 49.031],
          [50.156, 48.094],
          [50.719, 47.406],
          [51.219, 46.281],
          [51.719, 45.656],
          [52.219, 44.531],
          [52.781, 43.844],
          [53.156, 42.906],
          [53.781, 42.094],
          [54.219, 41.094],
          [54.719, 40.469],
          [55.219, 39.344],
          [55.656, 38.844],
          [56.219, 37.594],
          [56.781, 36.906],
          [57.156, 35.969],
          [57.719, 35.281],
          [58.219, 34.156],
          [58.656, 33.594],
          [58.969, 32.781],
          [59.031, 31.906],
          [59.094, 31.844],
          [59.094, 31.156],
          [59.031, 31.094],
          [58.969, 30.219],
          [58.656, 29.406],
          [58.281, 28.969],
          [57.719, 27.719],
          [57.094, 26.906],
          [56.781, 26.094],
          [56.156, 25.281],
          [55.656, 24.156],
          [55.219, 23.656],
          [54.719, 22.531],
          [54.219, 21.906],
          [53.781, 20.906],
          [53.156, 20.094],
          [52.781, 19.156],
          [52.219, 18.469],
          [51.719, 17.344],
          [51.219, 16.719],
          [50.719, 15.594],
          [50.156, 14.906],
          [49.781, 13.969],
          [49.156, 13.156],
          [48.719, 12.156],
          [48.219, 11.531],
          [47.719, 10.406],
          [47.219, 9.781],
          [46.906, 9.094],
          [46.594, 8.656],
          [46.094, 8.156],
          [45.594, 7.844],
          [44.906, 7.281],
          [44.406, 7.094],
          [43.594, 7.031],
          [43.531, 6.969],
          [19.406, 6.969],
          [19.344, 7.031],
          [18.531, 7.094],
        ],
        holes: [
          [
            [19.844, 18.219],
            [20.094, 18.031],
            [20.531, 17.906],
            [21.281, 17.906],
            [21.344, 17.969],
            [41.781, 17.969],
            [41.844, 17.906],
            [42.656, 17.906],
            [42.719, 17.969],
            [43.344, 18.031],
            [43.719, 18.281],
            [43.906, 18.656],
            [43.906, 19.094],
            [43.969, 19.156],
            [43.969, 20.156],
            [43.906, 20.219],
            [43.906, 21.219],
            [43.969, 21.281],
            [43.906, 23.469],
            [43.969, 23.531],
            [43.969, 24.406],
            [43.844, 24.844],
            [43.344, 25.344],
            [42.781, 25.531],
            [42.344, 25.531],
            [42.281, 25.594],
            [42.219, 25.531],
            [41.344, 25.531],
            [41.281, 25.469],
            [41.094, 25.531],
            [30.219, 25.531],
            [30.156, 25.469],
            [29.469, 25.469],
            [28.844, 25.781],
            [28.469, 26.156],
            [28.344, 26.406],
            [28.344, 27.156],
            [28.406, 27.344],
            [28.781, 27.781],
            [29.219, 27.969],
            [29.906, 28.031],
            [29.969, 27.969],
            [34.969, 27.969],
            [35.031, 27.906],
            [35.344, 27.906],
            [36.031, 28.094],
            [36.469, 28.531],
            [36.594, 28.906],
            [36.594, 29.281],
            [36.656, 29.344],
            [36.656, 30.156],
            [36.594, 30.219],
            [36.594, 32.781],
            [36.656, 32.844],
            [36.656, 33.719],
            [36.594, 33.781],
            [36.594, 34.156],
            [36.469, 34.469],
            [36.094, 34.844],
            [35.656, 35.031],
            [30.031, 35.031],
            [29.969, 34.969],
            [29.469, 34.969],
            [29.406, 35.031],
            [28.906, 35.031],
            [28.406, 35.219],
            [28.219, 35.469],
            [28.219, 35.656],
            [28.156, 35.719],
            [28.156, 36.219],
            [28.281, 36.594],
            [28.594, 36.844],
            [29.156, 36.906],
            [29.219, 36.969],
            [30.531, 36.969],
            [30.594, 36.906],
            [31.031, 36.906],
            [31.094, 36.969],
            [35.719, 36.969],
            [35.781, 36.906],
            [40.906, 36.906],
            [40.969, 36.969],
            [41.469, 36.969],
            [41.531, 36.906],
            [42.656, 36.906],
            [43.281, 37.156],
            [43.594, 37.469],
            [43.719, 37.719],
            [43.719, 38.156],
            [43.781, 38.219],
            [43.781, 39.031],
            [43.719, 39.094],
            [43.719, 42.656],
            [43.781, 42.719],
            [43.781, 43.344],
            [43.594, 43.844],
            [43.219, 44.219],
            [42.469, 44.594],
            [41.906, 44.594],
            [41.844, 44.531],
            [21.094, 44.531],
            [21.031, 44.594],
            [20.531, 44.594],
            [19.906, 44.344],
            [19.344, 43.844],
            [19.156, 43.281],
            [19.156, 42.969],
            [19.219, 42.906],
            [19.219, 34.219],
            [19.156, 34.156],
            [19.156, 33.969],
            [19.219, 33.906],
            [19.281, 33.406],
            [19.594, 33.094],
            [20.281, 32.844],
            [25.531, 32.844],
            [25.844, 32.719],
            [26.031, 32.531],
            [26.219, 32.156],
            [26.281, 31.656],
            [26.344, 31.594],
            [26.344, 30.656],
            [26.156, 30.219],
            [25.844, 29.906],
            [25.469, 29.719],
            [21.469, 29.719],
            [21.406, 29.781],
            [20.469, 29.781],
            [20.219, 29.656],
            [19.844, 29.281],
            [19.656, 28.969],
            [19.469, 28.344],
            [19.469, 27.844],
            [19.531, 27.781],
            [19.531, 20.094],
            [19.469, 20.031],
            [19.469, 19.281],
            [19.531, 19.219],
            [19.594, 18.594],
          ],
        ],
      },
      {
        outer: [
          [21.406, 35.594],
          [21.406, 35.781],
          [21.344, 35.844],
          [21.344, 41.406],
          [21.594, 41.906],
          [22.031, 42.219],
          [22.531, 42.406],
          [23.156, 42.406],
          [23.219, 42.344],
          [39.844, 42.344],
          [39.906, 42.406],
          [40.406, 42.406],
          [40.469, 42.344],
          [40.656, 42.344],
          [41.281, 41.969],
          [41.531, 41.656],
          [41.594, 41.469],
          [41.656, 40.656],
          [41.594, 40.594],
          [41.531, 39.781],
          [41.344, 39.406],
          [40.844, 39.094],
          [40.656, 39.094],
          [40.594, 39.031],
          [39.719, 39.031],
          [39.656, 39.094],
          [29.031, 39.094],
          [28.969, 39.031],
          [27.156, 39.094],
          [27.094, 39.031],
          [26.719, 39.031],
          [26.406, 38.906],
          [26.156, 38.656],
          [26.031, 38.344],
          [26.031, 35.781],
          [25.906, 35.344],
          [25.656, 35.094],
          [25.344, 34.969],
          [24.656, 34.969],
          [24.594, 34.906],
          [24.281, 34.906],
          [24.219, 34.969],
          [23.031, 34.969],
          [22.969, 34.906],
          [22.719, 34.906],
          [22.656, 34.969],
          [22.219, 34.969],
          [21.781, 35.156],
        ],
        holes: [],
      },
      {
        outer: [
          [28.469, 31.094],
          [28.469, 31.906],
          [28.531, 31.969],
          [28.531, 32.156],
          [28.719, 32.531],
          [28.906, 32.719],
          [29.344, 32.906],
          [33.656, 32.906],
          [33.969, 32.781],
          [34.281, 32.469],
          [34.469, 31.906],
          [34.469, 31.094],
          [34.281, 30.531],
          [34.031, 30.281],
          [33.594, 30.094],
          [29.344, 30.094],
          [28.906, 30.281],
          [28.719, 30.469],
        ],
        holes: [],
      },
      {
        outer: [
          [21.656, 26.469],
          [21.906, 27.094],
          [22.156, 27.406],
          [22.469, 27.594],
          [25.406, 27.594],
          [25.594, 27.531],
          [25.906, 27.219],
          [26.156, 26.719],
          [26.156, 26.469],
          [26.219, 26.406],
          [26.156, 24.594],
          [26.281, 24.156],
          [26.906, 23.531],
          [27.656, 23.281],
          [28.469, 23.344],
          [28.531, 23.406],
          [38.781, 23.406],
          [38.844, 23.344],
          [40.656, 23.406],
          [40.719, 23.344],
          [40.906, 23.344],
          [41.344, 23.156],
          [41.719, 22.781],
          [41.844, 22.344],
          [41.781, 20.781],
          [41.656, 20.469],
          [41.469, 20.281],
          [41.219, 20.156],
          [40.656, 20.094],
          [40.594, 20.031],
          [39.844, 20.031],
          [39.781, 20.094],
          [23.344, 20.094],
          [23.281, 20.031],
          [22.594, 20.031],
          [22.531, 20.094],
          [22.156, 20.156],
          [21.844, 20.469],
          [21.656, 21.156],
        ],
        holes: [],
      },
    ];
    var IMG_W = 64,
      IMG_H = 66;


    var hero = stage;
    var canvas = stage.querySelector("canvas");
    var btn = stage.querySelector(".motion");
    var fallback = stage.querySelector(".fallback");
    if (!btn || !fallback || !canvas) {
      console.error("eury-logo-scene: missing stage children");
      return;
    }
    fallback.src = LOGO_SRC;

    var reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    var userPaused = reduceMq.matches;

    function setBtn() {
      btn.textContent = userPaused ? "Play motion" : "Pause motion";
      btn.setAttribute("aria-pressed", userPaused ? "true" : "false");
    }
    function togglePause() {
      userPaused = !userPaused;
      setBtn();
    }
    setBtn();
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      togglePause();
    });
    btn.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
    });
    stage.togglePause = togglePause;

    function fail() {
      stage.classList.add("nogl");
      btn.hidden = true;
    }
    if (!window.THREE) {
      fail();
      return;
    }
    var THREE = window.THREE;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (e) {
      fail();
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.NoToneMapping;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    var FOV_T = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));

    /* ---------- Reflection environment: dark navy room with a few soft boxes ---------- */
    var pmrem = new THREE.PMREMGenerator(renderer);
    var envScene = new THREE.Scene();
    envScene.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(60, 32, 16),
        new THREE.MeshBasicMaterial({ color: 0x050b22, side: THREE.BackSide })
      )
    );
    function softbox(w, h, x, y, z, color, power) {
      var m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide })
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    }
    softbox(34, 9, -12, 26, 20, 0xffffff, 9); // key light, upper left
    softbox(5, 44, 32, 4, 12, 0x9db8ff, 3.2); // cool strip, right
    softbox(14, 14, -32, -6, 6, 0x3d63ff, 1.6); // blue fill, left
    softbox(46, 6, 0, -22, 22, 0x2d4690, 1.1); // floor bounce
    softbox(20, 6, 6, 8, -34, 0x6f8fe8, 2.0); // back kicker
    var envMap = pmrem.fromScene(envScene, 0.02).texture;
    pmrem.dispose();

    /* ---------- Logo: extruded from the logo's own alpha outline, original pixels on the faces ---------- */
    var logoPivot = new THREE.Group();
    scene.add(logoPivot);
    var logoGeo, logoMat;

    function smoothSideNormals(geo, cosT) {
      var pos = geo.attributes.position,
        nor = geo.attributes.normal,
        n = pos.count;
      var map = Object.create(null),
        keys = new Array(n),
        i,
        j;
      for (i = 0; i < n; i++) {
        var k =
          Math.round(pos.getX(i) * 400) + "," + Math.round(pos.getY(i) * 400) + "," + Math.round(pos.getZ(i) * 400);
        keys[i] = k;
        (map[k] || (map[k] = [])).push(i);
      }
      var out = new Float32Array(n * 3);
      for (i = 0; i < n; i++) {
        var nx = nor.getX(i),
          ny = nor.getY(i),
          nz = nor.getZ(i);
        if (Math.abs(nz) > 0.9999) {
          out[i * 3] = nx;
          out[i * 3 + 1] = ny;
          out[i * 3 + 2] = nz;
          continue;
        } // keep flat faces flat
        var sx = 0,
          sy = 0,
          sz = 0,
          list = map[keys[i]];
        for (j = 0; j < list.length; j++) {
          var m = list[j],
            mx = nor.getX(m),
            my = nor.getY(m),
            mz = nor.getZ(m);
          if (Math.abs(mz) > 0.9999) continue;
          if (nx * mx + ny * my + nz * mz > cosT) {
            sx += mx;
            sy += my;
            sz += mz;
          }
        }
        var l = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1;
        out[i * 3] = sx / l;
        out[i * 3 + 1] = sy / l;
        out[i * 3 + 2] = sz / l;
      }
      geo.setAttribute("normal", new THREE.BufferAttribute(out, 3));
    }

    function baseColor(img) {
      // The logo's own green: average of its fully opaque pixels.
      var c = document.createElement("canvas");
      c.width = IMG_W;
      c.height = IMG_H;
      var g = c.getContext("2d");
      g.drawImage(img, 0, 0);
      var d = g.getImageData(0, 0, IMG_W, IMG_H).data,
        r = 0,
        gr = 0,
        b = 0,
        n = 0;
      for (var i = 0; i < d.length; i += 4)
        if (d[i + 3] === 255) {
          r += d[i];
          gr += d[i + 1];
          b += d[i + 2];
          n++;
        }
      return new THREE.Color(r / n / 255, gr / n / 255, b / n / 255).convertSRGBToLinear();
    }

    function buildLogo(img) {
      var minX = 1e9,
        maxX = -1e9,
        minY = 1e9,
        maxY = -1e9;
      var shapes = SHAPES.map(function (s) {
        var sh = new THREE.Shape();
        s.outer.forEach(function (p, i) {
          var x = p[0],
            y = IMG_H - p[1];
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
          if (i) sh.lineTo(x, y);
          else sh.moveTo(x, y);
        });
        sh.closePath();
        s.holes.forEach(function (h) {
          var path = new THREE.Path();
          h.forEach(function (p, i) {
            var x = p[0],
              y = IMG_H - p[1];
            if (i) path.lineTo(x, y);
            else path.moveTo(x, y);
          });
          path.closePath();
          sh.holes.push(path);
        });
        return sh;
      });

      // bevelOffset = -bevelSize keeps the silhouette seen from the front identical to the artwork:
      // the bevel starts inside the outline and its walls land exactly on it.
      logoGeo = new THREE.ExtrudeGeometry(shapes, {
        depth: 8,
        bevelEnabled: true,
        bevelThickness: 1.2,
        bevelSize: 0.5,
        bevelOffset: -0.5,
        bevelSegments: 4,
        curveSegments: 1,
      });
      smoothSideNormals(logoGeo, 0.62);
      logoGeo.translate(-(minX + maxX) / 2, -(minY + maxY) / 2, -4);

      logoMat = new THREE.MeshPhysicalMaterial({
        color: baseColor(img),
        roughness: 0.3,
        metalness: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.09,
        envMap: envMap,
        envMapIntensity: 0.62,
      });

      var mesh = new THREE.Mesh(logoGeo, logoMat);
      var logoWidth = options.transparentBg ? 2.48 : 2.3;
      mesh.scale.setScalar(logoWidth / (maxX - minX));
      logoPivot.add(mesh);
      resize();
      start();
      if (options.onReady) options.onReady();
    }

    /* ---------- Lighting ---------- */
    scene.add(new THREE.AmbientLight(0xa9bcff, 0.32));
    var key = new THREE.DirectionalLight(0xffffff, 0.45);
    key.position.set(-3, 4.5, 4);
    scene.add(key);
    var rim = new THREE.DirectionalLight(0x4f7dff, 1.3);
    rim.position.set(-4, -1.5, -3);
    scene.add(rim);
    var rim2 = new THREE.DirectionalLight(0x8fb2ff, 0.8);
    rim2.position.set(4, 1, -3);
    scene.add(rim2);
    // The travelling highlight: a close point light gliding in front of the logo.
    var sweep = new THREE.PointLight(0xdbe8ff, 2.6, 0, 1.2);
    scene.add(sweep);

    /* ---------- Wireframe enclosure + glass blobs (optional) ---------- */
    var frame = null;
    var blobGeo = null;
    var blobMat = null;
    var blobA = null;
    var blobB = null;
    var baseA = new THREE.Vector3();
    var baseB = new THREE.Vector3();

    if (!logoOnly) {
      var BOX = 3.4; // inscribed radius 1.7 > logo's furthest reach (~1.25 incl. bob), so it never clips at any rotation
      frame = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(BOX, BOX, BOX)),
        new THREE.LineBasicMaterial({ color: 0x93a5d1, transparent: true, opacity: 0.36 })
      );
      frame.renderOrder = 2;
      scene.add(frame);
    }

    if (!logoOnly && !hideBlobs) {
    blobGeo = new THREE.SphereGeometry(1, 72, 54);
    (function () {
      function disp(u, out) {
        var d =
          1 +
          0.07 * Math.sin(2.6 * u.x + 1.3) * Math.sin(2.2 * u.y + 0.7) +
          0.05 * Math.sin(3.1 * u.z + 2.1) +
          0.035 * Math.sin(4.2 * u.x - 3.0 * u.y);
        return out.copy(u).multiplyScalar(d);
      }
      var p = blobGeo.attributes.position,
        nr = blobGeo.attributes.normal;
      var u = new THREE.Vector3(),
        t1 = new THREE.Vector3(),
        t2 = new THREE.Vector3(),
        a = new THREE.Vector3(),
        b = new THREE.Vector3(),
        c = new THREE.Vector3(),
        q = new THREE.Vector3();
      var e = 0.01;
      for (var i = 0; i < p.count; i++) {
        u.fromBufferAttribute(p, i).normalize();
        t1.set(0, 1, 0).cross(u);
        if (t1.lengthSq() < 1e-4) t1.set(1, 0, 0).cross(u);
        t1.normalize();
        t2.crossVectors(u, t1);
        disp(u, a);
        disp(q.copy(u).addScaledVector(t1, e).normalize(), b);
        disp(q.copy(u).addScaledVector(t2, e).normalize(), c);
        b.sub(a);
        c.sub(a);
        q.crossVectors(b, c).normalize();
        if (q.dot(u) < 0) q.negate();
        p.setXYZ(i, a.x, a.y, a.z);
        nr.setXYZ(i, q.x, q.y, q.z);
      }
    })();
    blobMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",
      fragmentShader:
        "varying vec3 vN; varying vec3 vV; void main(){ vec3 n = normalize(vN); vec3 v = normalize(vV);" +
        " float f = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.4);" +
        " float tl = clamp(dot(n, normalize(vec3(-0.55, 0.75, 0.35))), 0.0, 1.0);" +
        " vec3 col = vec3(0.07, 0.11, 0.26) + vec3(0.55, 0.68, 0.98) * f * 0.85 + vec3(0.35, 0.45, 0.75) * pow(tl, 2.0) * 0.35;" +
        " float a = clamp(0.15 + 0.55 * f + 0.16 * pow(tl, 2.0), 0.0, 0.85);" +
        " gl_FragColor = vec4(col, a);\n" +
        "#include <encodings_fragment>\n}",
    });
    blobA = new THREE.Mesh(blobGeo, blobMat); // lower left
    blobB = new THREE.Mesh(blobGeo, blobMat); // upper right
    blobA.renderOrder = 1;
    blobB.renderOrder = 1;
    scene.add(blobA, blobB);
    }

    function visH(z) {
      return 2 * FOV_T * (camera.position.z - z);
    }

    /* ---------- Sizing and composition ---------- */
    var aspect = 1.3;
    function resize() {
      var w = stage.clientWidth || 1,
        h = stage.clientHeight || 1;
      aspect = w / h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      // Reference framing, widened on tall screens so the enclosure never leaves the frame sideways.
      camera.position.z = Math.max(7.0, 2.35 / (FOV_T * aspect)) * (aspect > 1.2 ? 1.5 : aspect > 0.7 ? 1.3 : 1.12); // desktop: logo about a third of the hero height, as in the reference
      camera.updateProjectionMatrix();
      var ae = Math.min(aspect, 0.85); // lay out as the video's scene region (taller than wide), centred
      if (blobA && blobB) {
        var zA = -1.0,
          zB = -1.6;
        var hA = visH(zA),
          hB = visH(zB);
        var rA = Math.min(0.082 * hA, 0.17 * hA * aspect),
          rB = Math.min(0.04 * hB, 0.09 * hB * aspect);
        blobA.scale.setScalar(rA);
        blobB.scale.setScalar(rB);
        baseA.set((-0.5 * hA * ae) / 2, (-0.4 * hA) / 2, zA);
        baseB.set((0.74 * hB * ae) / 2, (0.42 * hB) / 2, zB);
        // keep both fully on screen
        baseA.x = Math.max(baseA.x, -((hA * aspect) / 2 - rA * 1.05));
        baseB.x = Math.min(baseB.x, (hB * aspect) / 2 - rB * 1.4);
        baseB.y = Math.min(baseB.y, hB / 2 - rB * 1.3);
      }
    }
    if (window.ResizeObserver) {
      new ResizeObserver(resize).observe(stage);
    } else {
      window.addEventListener("resize", resize);
    }

    /* ---------- Pointer interaction: makes the scene feel alive ---------- */
    var ptr = { tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, active: false };
    var spin = { x: 0, y: 0, vx: 0, vy: 0 }; // springy wobble added on top of the idle rotation
    var bump = { p: 0, v: 0 }; // click pulse (scale / depth)
    var hover = 0,
      follow = 0,
      amp = 1;
    var cursorLight = new THREE.Vector3();

    function setPointerFromClient(clientX, clientY) {
      var r = stage.getBoundingClientRect();
      var w = r.width || 1;
      var h = r.height || 1;
      var nx = Math.max(-1.3, Math.min(1.3, ((clientX - r.left) / w) * 2 - 1));
      var ny = Math.max(-1.2, Math.min(1.2, -(((clientY - r.top) / h) * 2 - 1)));
      if (ptr.active) {
        ptr.vx += nx - ptr.tx;
        ptr.vy += ny - ptr.ty;
      } else {
        ptr.x = nx;
        ptr.y = ny;
      }
      ptr.tx = nx;
      ptr.ty = ny;
      ptr.active = true;
    }
    function setPointer(e) {
      setPointerFromClient(e.clientX, e.clientY);
    }
    function leave() {
      ptr.active = false;
      ptr.tx = 0;
      ptr.ty = 0;
      ptr.vx = ptr.vy = 0;
    }

    var pointerRoot = options.pointerRoot || null;
    var onWidePointerMove = null;
    var onWidePointerDown = null;

    if (pointerRoot && pointerRoot !== stage) {
      onWidePointerMove = function (e) {
        var pr = pointerRoot.getBoundingClientRect();
        var inside =
          e.clientX >= pr.left &&
          e.clientX <= pr.right &&
          e.clientY >= pr.top &&
          e.clientY <= pr.bottom;
        if (!inside) {
          leave();
          return;
        }
        setPointerFromClient(e.clientX, e.clientY);
      };
      onWidePointerDown = function (e) {
        if (e.target.closest && e.target.closest("button.motion")) return;
        var pr = pointerRoot.getBoundingClientRect();
        var inRoot =
          e.clientX >= pr.left &&
          e.clientX <= pr.right &&
          e.clientY >= pr.top &&
          e.clientY <= pr.bottom;
        if (!inRoot) return;
        setPointer(e);
        var r = stage.getBoundingClientRect();
        var inside =
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom;
        if (!inside || (e.target.closest && e.target.closest("a,button"))) return;
        bump.v += 1.4;
        spin.vy += (ptr.tx >= 0 ? -1 : 1) * 7;
        spin.vx += ptr.ty * -3;
      };
      window.addEventListener("pointermove", onWidePointerMove, { passive: true });
      pointerRoot.addEventListener("pointerdown", onWidePointerDown);
    } else {
      hero.addEventListener("pointermove", setPointer);
      hero.addEventListener("pointerdown", function (e) {
        if (e.target.closest && e.target.closest("button.motion")) return;
        setPointer(e);
        var r = stage.getBoundingClientRect();
        var inside =
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom;
        if (!inside || (e.target.closest && e.target.closest("a,button"))) return;
        bump.v += 1.4;
        spin.vy += (ptr.tx >= 0 ? -1 : 1) * 7;
        spin.vx += ptr.ty * -3;
      });
      hero.addEventListener("pointerleave", leave);
      hero.addEventListener("pointercancel", leave);
    }

    function interact(dt) {
      amp = reduceMq.matches ? 0.35 : 1;
      var k = 1 - Math.exp(-dt * 6);
      ptr.x += (ptr.tx - ptr.x) * k;
      ptr.y += (ptr.ty - ptr.y) * k;

      // Is the cursor over the logo? (distance from centre, measured in screen height units)
      var near = ptr.active && Math.hypot(ptr.tx * aspect, ptr.ty) < 0.42 ? 1 : 0;
      hover += (near - hover) * (1 - Math.exp(-dt * 5));
      follow += ((ptr.active ? 1 : 0) - follow) * (1 - Math.exp(-dt * 4));

      // Mouse speed becomes a push on the spring, so quick moves make the logo wobble and settle.
      spin.vy += Math.max(-1.2, Math.min(1.2, ptr.vx)) * 9 * amp;
      spin.vx += Math.max(-1.2, Math.min(1.2, ptr.vy)) * -6 * amp;
      ptr.vx = ptr.vy = 0;
      var steps = Math.max(1, Math.ceil(dt / 0.008)),
        h = dt / steps;
      for (var i = 0; i < steps; i++) {
        spin.vx += (-34 * spin.x - 5.2 * spin.vx) * h;
        spin.x += spin.vx * h;
        spin.vy += (-34 * spin.y - 5.2 * spin.vy) * h;
        spin.y += spin.vy * h;
        bump.v += (-60 * bump.p - 7 * bump.v) * h;
        bump.p += bump.v * h;
      }
      spin.x = Math.max(-0.9, Math.min(0.9, spin.x));
      spin.y = Math.max(-1.2, Math.min(1.2, spin.y));
      bump.p = Math.max(-0.05, Math.min(0.06, bump.p));
    }

    /* ---------- Animation ---------- */
    var clock = new THREE.Clock();
    var t = 2.2,
      speed = userPaused ? 0 : 1,
      raf = 0,
      visible = true,
      running = false;

    function update(t) {
      var idle = 1 - 0.72 * Math.max(hover, follow * 0.85); // idle sway eases off while the pointer is in the scene, so the logo keeps facing you
      var T = t * 1.8; // tempo: the reference tumbles noticeably faster than a slow turntable
      logoPivot.rotation.set(
        (-0.22 + 0.36 * Math.sin(T * 0.23 + 1.0) + 0.1 * Math.sin(T * 0.51)) * idle -
        ptr.y * 0.45 * amp * follow +
        spin.x,
        (0.3 + 0.98 * Math.sin(T * 0.29) + 0.18 * Math.sin(T * 0.63 + 0.7)) * idle +
        ptr.x * 0.62 * amp * follow +
        spin.y,
        0.1 * Math.sin(T * 0.19 + 2.0) - ptr.x * 0.08 * amp * follow,
        "YXZ"
      );
      logoPivot.position.set(
        ptr.x * 0.1 * amp * follow,
        0.05 * Math.sin(t * 0.5) + ptr.y * 0.07 * amp * follow,
        0.18 * hover + bump.p * 2.0
      );
      logoPivot.scale.setScalar(1 + 0.07 * hover + bump.p);

      if (frame) {
        frame.rotation.set(
          0.42 + 0.3 * Math.sin(T * 0.12) - ptr.y * 0.14 * amp * follow,
          0.5 + T * 0.07 + ptr.x * 0.2 * amp * follow,
          -0.1 + 0.16 * Math.sin(T * 0.09 + 1.0)
        );
      }

      sweep.position.set(2.7 * Math.sin(T * 0.5), 1.9 * Math.cos(T * 0.37) + 0.9, 2.6 + 0.5 * Math.sin(T * 0.23));
      cursorLight.set(ptr.x * 3.1, ptr.y * 2.3 + 0.2, 2.2);
      sweep.position.lerp(cursorLight, 0.92 * follow);
      sweep.intensity = 2.5 + 1.0 * follow;
      key.position.set(-3 + 0.8 * Math.sin(t * 0.19), 4.5, 4);

      if (blobA && blobB) {
        blobA.position.set(
          baseA.x + 0.2 * Math.sin(t * 0.13 + 0.5) + ptr.x * 0.4 * amp * follow,
          baseA.y + 0.15 * Math.cos(t * 0.1) + ptr.y * 0.28 * amp * follow,
          baseA.z + 0.35 * Math.sin(t * 0.08)
        );
        blobA.rotation.set(t * 0.03, t * 0.04, 0);
        blobB.position.set(
          baseB.x + 0.12 * Math.cos(t * 0.12 + 1.0) - ptr.x * 0.22 * amp * follow,
          baseB.y + 0.1 * Math.sin(t * 0.11 + 2.0) - ptr.y * 0.16 * amp * follow,
          baseB.z + 0.3 * Math.sin(t * 0.07 + 1.0)
        );
        blobB.rotation.set(t * 0.035, -t * 0.03, 0);
      }

      camera.position.x = 0.14 * Math.sin(t * 0.13) + ptr.x * 0.4 * amp * follow;
      camera.position.y = 0.09 * Math.sin(t * 0.11 + 1.0) + ptr.y * 0.25 * amp * follow;
      camera.lookAt(0, 0, 0);
    }

    function frameLoop() {
      raf = requestAnimationFrame(frameLoop);
      var dt = Math.min(clock.getDelta(), 0.05);
      interact(dt);
      var goal = userPaused ? 0 : reduceMq.matches ? 0.15 : 1;
      speed += (goal - speed) * Math.min(1, dt * 3);
      if (Math.abs(goal - speed) < 0.0005) speed = goal;
      t += dt * speed;
      update(t);
      renderer.render(scene, camera);
    }
    function start() {
      if (!running && visible && !document.hidden) {
        running = true;
        clock.getDelta();
        raf = requestAnimationFrame(frameLoop);
      }
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : logoPivot.children.length && start();
    });
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        visible ? logoPivot.children.length && start() : stop();
      }).observe(stage);
    }
    canvas.addEventListener("webglcontextlost", function (e) {
      e.preventDefault();
      stop();
      fail();
    });

    dispose = function () {
      stop();
      if (onWidePointerMove) {
        window.removeEventListener("pointermove", onWidePointerMove);
      }
      if (onWidePointerDown && pointerRoot) {
        pointerRoot.removeEventListener("pointerdown", onWidePointerDown);
      }
      [logoGeo, blobGeo].forEach(function (x) {
        x && x.dispose();
      });
      [logoMat, blobMat, envMap].forEach(function (x) {
        x && x.dispose();
      });
      if (frame) {
        frame.geometry.dispose();
        frame.material.dispose();
      }
      renderer.dispose();
    };
    window.addEventListener("pagehide", dispose);

    resize();
    var img = new Image();
    img.onload = function () {
      try {
        buildLogo(img);
      } catch (e) {
        console.error(e);
        fail();
      }
    };
    img.onerror = fail;
    img.src = LOGO_SRC;

    setRunning = function (run) {
      if (run) {
        if (visible && logoPivot.children.length) start();
      } else {
        stop();
      }
    };
  })();
  return {
    dispose: dispose,
    setRunning: setRunning,
    togglePause: function () {
      if (stage.togglePause) stage.togglePause();
    },
  };
};
