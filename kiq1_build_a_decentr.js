// Configuration File for Decentralized Web App Monitor

// Project Meta
const projectName = 'DecentR';
const projectDesc = 'A decentralized web app monitor';

// Node Setup
const nodeName = 'DecentR Node';
const nodePort = 3000;

// Decentralized Network Config
const networkName = 'DecentR Network';
const networkPort = 4000;
const networkPeers = [
  'https://node1.decentr.network:4000',
  'https://node2.decentr.network:4000',
  'https://node3.decentr.network:4000'
];

// Web App Monitoring Config
const monitoredApps = [
  {
    name: 'App 1',
    url: 'https://app1.com',
    interval: 5000 // 5 seconds
  },
  {
    name: 'App 2',
    url: 'https://app2.com',
    interval: 10000 // 10 seconds
  }
];

// Data Storage Config
const storageType = 'ipfs'; // or 'file' or 'db'
const ipfsConfig = {
  host: 'https://ipfs.infura.io',
  port: 5001,
  apiToken: 'YOUR_IPFS_API_TOKEN'
};

// Notification Config
const notificationType = 'discord'; // or 'email' or 'sms'
const discordConfig = {
  webhookUrl: 'YOUR_DISCORD_WEBHOOK_URL',
  channelName: 'decentr-notifications'
};

module.exports = {
  projectName,
  projectDesc,
  nodeName,
  nodePort,
  networkName,
  networkPort,
  networkPeers,
  monitoredApps,
  storageType,
  ipfsConfig,
  notificationType,
  discordConfig
};