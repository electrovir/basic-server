#!/usr/bin/env node

import {parseArgs} from 'cli-vir';
import {startBasicServer} from './api.js';

const {port} = parseArgs(
    process.argv,
    {
        port: {
            position: 0,
            type: 'number',
        },
    },
    {
        binName: 'basic-server',
        importMeta: import.meta,
    },
);

await startBasicServer(port);
