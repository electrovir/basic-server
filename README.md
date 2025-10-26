# basic-server

A super basic server that responds to all get paths.

## Install

```sh
npm i @electrovir/basic-server
```

A global install might also be useful if you want to start the server from anywhere via the CLI:

```sh

npm i -g @electrovir/basic-server
```

## CLI Usage

-   Start the server:
    ```sh
    npx basic-server
    ```
-   If installed globally:
    ```sh
    basic-server
    ```
-   Configure starting port (if the given port is in use, another will be used):
    ```sh
    npx basic-server 4000
    ```

## API Usage

-   Start the server:
    <!-- example-link: src/readme-examples/start-server.example.ts -->

    ```TypeScript
    import {startBasicServer} from '@electrovir/basic-server';

    await startBasicServer();
    ```

-   Send a request to the server:
    <!-- example-link: src/readme-examples/send-request.example.ts -->

    ```TypeScript
    import {assert} from '@augment-vir/assert';
    import {generateBasicServiceApi} from '@electrovir/basic-server';

    const api = await generateBasicServiceApi({devPortScan: true});

    const {ok, data} = await api.endpoints['/*'].fetch({
        wildcard: 'f',
    });

    assert.isTrue(ok);
    ```
