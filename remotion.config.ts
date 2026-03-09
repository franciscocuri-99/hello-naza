/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import { enableTailwind } from '@remotion/tailwind-v4';

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

Config.overrideWebpackConfig((currentConfig) => {
    const config = enableTailwind(currentConfig);
    return {
        ...config,
        optimization: {
            ...config.optimization,
            realContentHash: false,
        },
        output: {
            ...config.output,
            hashFunction: "xxhash64",
            hashDigestLength: 16,
        },
        snapshot: {
            ...(config as any).snapshot,
            managedPaths: [],
            immutablePaths: [],
        },
    };
});
