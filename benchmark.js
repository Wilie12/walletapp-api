import http from 'k6/http';
import { check } from 'k6';

export const options = {
    vus: Number(__ENV.VUS || 20),
    duration: __ENV.DURATION || '30s',
    summaryTrendStats: ['avg', 'min', 'med', 'p(90)', 'p(95)', 'p(99)', 'max'],
};

export default function () {
    const headers = __ENV.TOKEN ? { Authorization: `Bearer ${__ENV.TOKEN}` } : {};
    const res = http.get(__ENV.TARGET_URL, { headers });
    check(res, { 'status is 200': (r) => r.status === 200 });
}