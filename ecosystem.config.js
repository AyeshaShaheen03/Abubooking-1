module.exports = {
  apps: [{
    name: "abubooking",
    script: "./server.js",
    cwd: "C:/Users/Pc1/Desktop/abubooking",
    watch: true,
    autorestart: true,
    // max_restarts: 10,
    max_memory_restart: '500M',
    interpreter: 'C:\\Program Files\\nodejs\\node.exe',
    env: {
      PORT: 3002,
      NODE_ENV: "production",
    }
  }]
};



