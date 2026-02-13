import { Injectable } from '@angular/core';

export interface AvatarOptions {
  name?: string;
  size?: number;
  background?: string;
  color?: string;
  fontSize?: number;
  length?: number;
  uppercase?: boolean;
  bold?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AvatarService {

  buildAvatarUrl(opts: AvatarOptions = {}): string {
    const defaults = {
      name: 'John Doe',
      size: 64,
      fontSize: 0.5,
      length: 2,
      uppercase: true,
      bold: false
    };

    const cfg = { ...defaults, ...opts };

    const name = (cfg['name'] ?? '')
      .trim()
      .replace(/\s+/g, '+') || defaults.name.replace(/\s+/g, '+');

    const params: Record<string, string> = { name };

    if (cfg['size']) {
      params['size'] = String(Math.min(512, Math.max(16, cfg['size'])));
    }

    if (cfg['fontSize'] !== undefined) {
      const fs = Math.max(0.1, Math.min(1, cfg['fontSize']));
      params['font-size'] = String(fs);
    }

    if (cfg['length']) {
      params['length'] = String(cfg['length']);
    }

    if (cfg['background']) {
      params['background'] = cfg['background'];
    }

    if (cfg['color']) {
      params['color'] = cfg['color'];
    }

    if (cfg['uppercase']) {
      params['uppercase'] = 'true';
    }

    if (cfg['bold']) {
      params['bold'] = 'true';
    }

    const qs = Object.entries(params)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join('&');

    return `https://ui-avatars.com/api/?${qs}`;
  }
}
