const crypto = require('crypto');
const UAParser = require('ua-parser-js');

function generateDeviceFingerprint(req) {
  const ua = new UAParser(req.headers['user-agent']);
  const browser = ua.getBrowser();
  const os = ua.getOS();
  const device = ua.getDevice();
  
  const fingerprint = {
    browser: `${browser.name || 'unknown'}_${browser.version || 'unknown'}`,
    os: `${os.name || 'unknown'}_${os.version || 'unknown'}`,
    device: device.type || 'desktop',
    acceptLanguage: req.headers['accept-language'] || '',
    acceptEncoding: req.headers['accept-encoding'] || ''
  };
  
  const fingerprintString = JSON.stringify(fingerprint);
  return crypto.createHash('sha256').update(fingerprintString).digest('hex');
}

function getClientIP(req) {
  return req.headers['x-forwarded-for'] || 
         req.headers['x-real-ip'] || 
         req.connection.remoteAddress || 
         req.socket.remoteAddress ||
         (req.connection.socket ? req.connection.socket.remoteAddress : null) ||
         '127.0.0.1';
}

module.exports = { generateDeviceFingerprint, getClientIP };