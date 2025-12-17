import http from 'k6/http';
import { check } from 'k6';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';

export const options = {
  scenarios: {
    spike_sale: {
      executor: 'ramping-arrival-rate',
      startRate: 0,
      timeUnit: '1s',
      preAllocatedVUs: 1000,
      maxVUs: 10000,

      stages: [
        { target: 100, duration: '10s' },
        { target: 10000, duration: '10s' },
        { target: 10000, duration: '20s' },
        { target: 0, duration: '10s' },
      ],
    },
  },

  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<2000'],
  },
};

export default function () {
  const baseUrl = __ENV.API_URL || 'http://localhost:8080';
  const url = `${baseUrl}/tickets/buy`;

  const payload = JSON.stringify({
    seatId: 10,
    userId: `user_${randomString(8)}`
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(url, payload, params);
  check(res, {
    '202 status': (r) => r.status === 202,
  });
}
