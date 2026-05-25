module.exports = {
  apps: [
    {
      name: 'life-os',
      cwd: '/Users/cozykace/Desktop/life-os',
      script: '/usr/local/bin/npm',
      args: 'start',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      min_uptime: '10s',
      max_restarts: 10,
      restart_delay: 5000,
      exp_backoff_restart_delay: 2000,
      kill_timeout: 5000,
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        // Bind beyond localhost so Life OS remains demo-able from the Mac's
        // network/Tailscale address, not just from this machine.
        HOSTNAME: '0.0.0.0',
        PATH: '/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin'
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
        HOSTNAME: '0.0.0.0',
        PATH: '/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin'
      }
    }
  ]
};
