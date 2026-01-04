
export interface Threat {
  id: string;
  source: string;
  target: string;
  type: 'DDoS' | 'Malware' | 'Phishing' | 'SQLi';
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
}

export interface ScanResult {
  vulnerabilities: Array<{
    title: string;
    description: string;
    riskScore: number;
    remediation: string;
  }>;
  summary: string;
  overallHealth: number;
}

export enum SecurityModality {
  ADVISOR = 'advisor',
  SCANNER = 'scanner',
  MAP = 'map'
}
