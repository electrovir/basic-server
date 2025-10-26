import {assert} from '@augment-vir/assert';
import {generateBasicServiceApi} from '../index.js';

const api = await generateBasicServiceApi({devPortScan: true});

const {ok, data} = await api.endpoints['/*'].fetch({
    wildcard: 'f',
});

assert.isTrue(ok);
