import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 300,
    duration: '90s',
    thresholds: {
        http_req_duration: ['p(95)<500'],
        http_req_failed: ['rate<0.01'],
        checks: ['rate==1']
    }
};

export default function () {
    const response = http.get('https://study-devops.onrender.com/');

    check(response, {
        'status is 200': (r) => r.status === 200
    });

    sleep(1)
}
