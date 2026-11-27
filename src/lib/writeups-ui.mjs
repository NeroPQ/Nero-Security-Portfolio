export const platformName = platform => ({ HTB: 'Hack The Box Academy', THM: 'TryHackMe', PSA: 'PortSwigger Academy' })[platform] ?? platform;

export const evidenceLabel = status => ({ pending: 'Evidence Pending', verified: 'Evidence verified', 'not-required': 'Evidence not required' })[status];

export const unitLabel = report => report.unitType === 'path-overview' ? 'Learning path overview'
  : report.unitType === 'topic' ? 'Topic'
  : report.unitType === 'room' ? 'Room' : /^\d+$/.test(report.unitId) ? `Module ${report.unitId}` : 'Module';
