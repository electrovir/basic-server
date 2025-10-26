import {assert, assertWrap} from '@augment-vir/assert';
import {describe, it} from '@augment-vir/test';
import {generateBasicServiceApi, startBasicServer} from './index.js';

describe('basic-server CLI', () => {
    it('runs a server', async () => {
        const server = await startBasicServer();

        try {
            const api = await generateBasicServiceApi({devPortScan: true});

            const {ok, data} = await api.endpoints['/*'].fetch({
                wildcard: 'f',
            });

            assert.isTrue(ok);

            assert.strictEquals(data, 'hi');
        } finally {
            assertWrap.isDefined(server.server).server.close();
        }
    });
});
