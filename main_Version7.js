{
  "name": "schul-helfer-1c",
  "version": "1.0.0",
  "private": true,
  "main": "main_Version7.js",
  "scripts": {
    "start": "electron .",
    "build:portable": "electron-builder --win portable"
  },
  "devDependencies": {
    "electron": "35.7.5",
    "electron-builder": "26.0.12"
  },
  "build": {
    "appId": "de.schulhelfer.app",
    "productName": "Schul-Helfer 1C",
    "files": [
      "main_Version7.js",
      "Schul-Helfer_Version7.html",
      "package.json"
    ],
    "win": {
      "target": [
        {
          "target": "portable",
          "arch": ["x64"]
        }
      ]
    }
  }
}
