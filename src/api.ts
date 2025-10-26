import {
    AnyOrigin,
    defineService,
    generateApi,
    HttpMethod,
    HttpStatus,
    mapServiceDevPort,
} from '@rest-vir/define-service';
import {exactShape} from 'object-shape-tester';

/**
 * The basic server service definition.
 *
 * @category Internal
 */
export const basicServerDefinition = defineService({
    requiredClientOrigin: AnyOrigin,
    serviceName: 'basic server',
    serviceOrigin: 'http://localhost:3000',
    endpoints: {
        '/*': {
            methods: {
                [HttpMethod.Get]: true,
            },
            requestDataShape: undefined,
            responseDataShape: exactShape('hi'),
        },
    },
});

/**
 * The basic server service definition.
 *
 * @category Internal
 */
export type BasicServer = typeof basicServerDefinition;

/**
 * Create an api for the basic service for sending fetch requests.
 *
 * @category Main
 */
export async function generateBasicServiceApi({
    devPortScan,
}: {
    /**
     * Set to `true` to try to automatically find the port that the sever is running on through a
     * port scan.
     */
    devPortScan: boolean;
}) {
    const service = devPortScan
        ? await mapServiceDevPort(basicServerDefinition)
        : basicServerDefinition;

    return generateApi(service);
}

/**
 * Starts a basic server that responses to all endpoints (paths).
 *
 * @category Main
 */
export async function startBasicServer(port?: number | undefined) {
    const {startService} = await import('@rest-vir/run-service');
    const {implementService} = await import('@rest-vir/implement-service');

    return await startService(
        implementService({
            service: basicServerDefinition,
        })({
            endpoints: {
                '/*'() {
                    return {
                        statusCode: HttpStatus.Ok,
                        responseData: 'hi',
                    };
                },
            },
        }),
        {
            workerCount: 1,
            port,
        },
    );
}
